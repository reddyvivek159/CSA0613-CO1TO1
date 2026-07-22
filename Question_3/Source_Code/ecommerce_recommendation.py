"""
Q3. Application: E-Commerce Recommendation System
--------------------------------------------------
An e-commerce platform must rank/recommend the "Top-K" products for a user out
of n candidate products, each of which has a pre-computed relevance score
(based on purchase history, ratings, click-through rate, etc).

Two algorithmic strategies are compared:

    Algorithm A - MERGE SORT BASED RANKING            -> O(n log n)
        Sorts the n product scores using Merge Sort and simply reads off
        the top-K products from the sorted list. This models a "smart"
        recommendation pipeline where scores are pre-computed once and an
        efficient divide-and-conquer sort is used to rank them.

    Algorithm B - NAIVE PAIRWISE SIMILARITY RECOMMENDATION -> O(n^2)
        For every product, compares it against every OTHER product to
        build a similarity/co-occurrence relationship (a very common
        "brute-force" collaborative-filtering step), then selects the
        top-K using the resulting matrix. Because every product is
        compared with every other product, this is inherently O(n^2).

Both algorithms are timed empirically for increasing values of n so the
theoretical growth rates (n log n vs n^2) can be verified against measured
running time.
"""

import random
import time


# ---------------------------------------------------------------------------
# Algorithm A: Merge Sort based Top-K Recommendation  ->  O(n log n)
# ---------------------------------------------------------------------------
def merge_sort(scores):
    """Standard divide-and-conquer merge sort. Time Complexity: O(n log n)"""
    if len(scores) <= 1:
        return scores

    mid = len(scores) // 2
    left = merge_sort(scores[:mid])
    right = merge_sort(scores[mid:])

    return _merge(left, right)


def _merge(left, right):
    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        # Sort in descending order of score (highest relevance first)
        # Compare only the score (index 1), not the whole (id, score) tuple
        if left[i][1] >= right[j][1]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged


def recommend_mergesort(products, top_k=5):
    """products: list of (product_id, score) tuples"""
    sorted_products = merge_sort(products)
    return sorted_products[:top_k]


# ---------------------------------------------------------------------------
# Algorithm B: Naive Pairwise Similarity Recommendation -> O(n^2)
# ---------------------------------------------------------------------------
def recommend_pairwise(products, top_k=5):
    """
    For each product, sums a similarity score against every other product
    (O(n) work per product, done n times => O(n^2) total). This mirrors a
    brute-force collaborative-filtering / item-to-item similarity scan.
    """
    n = len(products)
    combined_scores = []

    for i in range(n):                      # outer loop: n
        total_similarity = 0.0
        pid_i, score_i = products[i]
        for j in range(n):                  # inner loop: n  => O(n^2)
            if i == j:
                continue
            pid_j, score_j = products[j]
            # toy similarity measure: closeness of scores
            similarity = 1.0 / (1.0 + abs(score_i - score_j))
            total_similarity += similarity
        combined_scores.append((pid_i, score_i + total_similarity))

    combined_scores.sort(key=lambda x: x[1], reverse=True)
    return combined_scores[:top_k]


# ---------------------------------------------------------------------------
# Empirical benchmark: measure real running time vs. n
# ---------------------------------------------------------------------------
def generate_products(n):
    random.seed(42)
    return [(f"P{i}", round(random.uniform(0, 100), 2)) for i in range(n)]


def benchmark():
    sizes = [500, 1000, 2000, 4000, 8000]
    print(f"{'n':>8} | {'MergeSort O(n log n) (s)':>26} | {'Pairwise O(n^2) (s)':>20}")
    print("-" * 62)

    results = []
    for n in sizes:
        products = generate_products(n)

        start = time.perf_counter()
        recommend_mergesort(products, top_k=5)
        t_mergesort = time.perf_counter() - start

        start = time.perf_counter()
        recommend_pairwise(products, top_k=5)
        t_pairwise = time.perf_counter() - start

        results.append((n, t_mergesort, t_pairwise))
        print(f"{n:>8} | {t_mergesort:>26.6f} | {t_pairwise:>20.6f}")

    return results


if __name__ == "__main__":
    print("E-Commerce Recommendation System: Algorithm Comparison")
    print("=" * 62)

    demo_products = generate_products(10)
    print("\nSample of 10 products (id, score):")
    print(demo_products)

    print("\nTop-5 via Merge Sort  [O(n log n)]:")
    print(recommend_mergesort(demo_products, top_k=5))

    print("\nTop-5 via Pairwise Similarity [O(n^2)]:")
    print(recommend_pairwise(demo_products, top_k=5))

    print("\nEmpirical timing benchmark (n vs. execution time):")
    benchmark()
