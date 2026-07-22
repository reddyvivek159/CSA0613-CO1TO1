const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow,
  TableCell, WidthType, ShadingType, BorderStyle, ImageRun, AlignmentType,
  PageBreak
} = require("docx");

const codeStyle = { font: "Consolas", size: 18 };

function codeBlock(lines) {
  return lines.map(line => new Paragraph({
    children: [new TextRun({ text: line || " ", ...codeStyle })],
    spacing: { after: 20 },
  }));
}

function h(text, level = HeadingLevel.HEADING_1) {
  return new Paragraph({ text, heading: level, spacing: { before: 240, after: 120 } });
}

function p(text, opts = {}) {
  return new Paragraph({ children: [new TextRun({ text, ...opts })], spacing: { after: 160 } });
}

function bullet(text) {
  return new Paragraph({ text, bullet: { level: 0 }, spacing: { after: 80 } });
}

function cell(text, opts = {}) {
  return new TableCell({
    width: { size: opts.width || 2500, type: WidthType.DXA },
    shading: opts.header ? { type: ShadingType.CLEAR, fill: "D9E2F3" } : undefined,
    children: [new Paragraph({
      children: [new TextRun({ text, bold: !!opts.header, size: 20 })],
    })],
  });
}

const sourceCode = fs.readFileSync(
  "/home/claude/CO1_AT1/Question_3/Source_Code/ecommerce_recommendation.py", "utf8"
).split("\n");

const outputText = fs.readFileSync(
  "/home/claude/CO1_AT1/Question_3/Report/q3_output.txt", "utf8"
).split("\n");

const doc = new Document({
  sections: [{
    properties: {},
    children: [
      new Paragraph({
        children: [new TextRun({ text: "CO1_AT1 — Question 3", bold: true, size: 32 })],
        alignment: AlignmentType.CENTER, spacing: { after: 80 },
      }),
      new Paragraph({
        children: [new TextRun({
          text: "Application: E-Commerce Recommendation System",
          bold: true, size: 26,
        })],
        alignment: AlignmentType.CENTER, spacing: { after: 300 },
      }),

      h("1. Problem Statement"),
      p("An e-commerce system uses two algorithms with complexities O(n log n) and O(n\u00b2). " +
        "This report analyzes both using asymptotic notation, compares their performance for " +
        "large datasets, explains the growth-rate differences, justifies which is more " +
        "efficient, and concludes based on scalability."),

      h("2. Objective"),
      p("To design, implement, and empirically compare two product-ranking strategies used in " +
        "a recommendation engine for n candidate products: a sorting-based approach using " +
        "Merge Sort — O(n log n) — versus a brute-force pairwise similarity comparison — O(n\u00b2)."),

      h("3. Algorithms Implemented"),
      p("Algorithm A — Merge Sort Based Ranking  [O(n log n)]", { bold: true }),
      p("Each of the n products already has a pre-computed relevance score. Merge Sort " +
        "recursively divides the list of scores in half (log n levels of recursion), and " +
        "merges each pair of sorted halves in linear time, giving O(n log n) overall. The " +
        "Top-K products are simply read off the front of the sorted list."),
      p("Algorithm B — Naive Pairwise Similarity Recommendation  [O(n\u00b2)]", { bold: true }),
      p("This models a brute-force collaborative-filtering step: for every product, its " +
        "similarity to every OTHER product is computed and summed. Since each of the n " +
        "products is compared against all n products, this performs n \u00d7 n = O(n\u00b2) work " +
        "before the (already-combined) scores are sorted for the final recommendation."),

      h("4. Source Code"),
      p("(Screenshot placeholder — insert your IDE screenshot of the source file here for " +
        "final submission. Full source is also provided verbatim below and in Source_Code/ecommerce_recommendation.py.)",
        { italics: true }),
      ...codeBlock(sourceCode),

      new Paragraph({ children: [new PageBreak()] }),

      h("5. Program Output"),
      p("(Screenshot placeholder — insert your terminal/IDE output screenshot here for final " +
        "submission.) Actual captured output from executing the program:", { italics: true }),
      ...codeBlock(outputText),

      h("6. Empirical Growth Rate Chart"),
      p("The chart below plots the measured execution time of both algorithms as n increases, " +
        "generated directly from the timing benchmark in the source code."),
      new Paragraph({
        children: [new ImageRun({
          type: "png",
          data: fs.readFileSync("/home/claude/CO1_AT1/Question_3/Report/growth_chart_q3.png"),
          transformation: { width: 500, height: 357 },
        })],
        alignment: AlignmentType.CENTER,
      }),

      h("7. Asymptotic Analysis"),
      p("Merge Sort — O(n log n):", { bold: true }),
      bullet("Recurrence relation: T(n) = 2T(n/2) + O(n)"),
      bullet("By the Master Theorem (a=2, b=2, f(n)=O(n)): T(n) = \u0398(n log n)"),
      bullet("Best, average, and worst case are all O(n log n) — Merge Sort has no bad-input case."),
      p("Pairwise Similarity — O(n\u00b2):", { bold: true }),
      bullet("Outer loop runs n times; for each outer iteration the inner loop runs n times."),
      bullet("Total comparisons = n \u00d7 n = n\u00b2, so T(n) = \u0398(n\u00b2) in every case (no early exit is possible)."),

      new Table({
        width: { size: 9000, type: WidthType.DXA },
        rows: [
          new TableRow({ children: [
            cell("n (products)", { header: true, width: 2000 }),
            cell("Merge Sort O(n log n) — time (s)", { header: true, width: 3500 }),
            cell("Pairwise O(n\u00b2) — time (s)", { header: true, width: 3500 }),
          ]}),
          new TableRow({ children: [cell("500", { width: 2000 }), cell("0.000886", { width: 3500 }), cell("0.032780", { width: 3500 })] }),
          new TableRow({ children: [cell("1000", { width: 2000 }), cell("0.001916", { width: 3500 }), cell("0.118104", { width: 3500 })] }),
          new TableRow({ children: [cell("2000", { width: 2000 }), cell("0.004184", { width: 3500 }), cell("0.478461", { width: 3500 })] }),
          new TableRow({ children: [cell("4000", { width: 2000 }), cell("0.008909", { width: 3500 }), cell("2.049083", { width: 3500 })] }),
          new TableRow({ children: [cell("8000", { width: 2000 }), cell("0.020178", { width: 3500 }), cell("8.332068", { width: 3500 })] }),
        ],
      }),

      h("8. Comparison for Large Datasets"),
      p("Every time n doubles, Merge Sort's running time grows only slightly more than double " +
        "(it grows by a factor of about 2 + a small log-related overhead), whereas the pairwise " +
        "approach's time roughly quadruples. From n = 500 to n = 8000 (a 16\u00d7 increase in n), " +
        "Merge Sort's time grew about 23\u00d7, while the pairwise approach's time grew about 254\u00d7 " +
        "— closely matching the theoretical 16\u00b2 = 256\u00d7 prediction for an O(n\u00b2) algorithm."),

      h("9. Impact of Growth Rates"),
      p("The gap between n log n and n\u00b2 widens rapidly as n increases because n\u00b2 has a " +
        "higher polynomial degree: n log n grows almost linearly (the log n factor grows very " +
        "slowly), while n\u00b2 grows quadratically. For a large e-commerce catalog (e.g., " +
        "n = 1,000,000 products), n log n \u2248 20 million operations, while n\u00b2 = 1 trillion " +
        "operations — a difference of roughly five orders of magnitude. At that scale the " +
        "pairwise approach becomes computationally infeasible for real-time recommendations, " +
        "while the sort-based approach remains practical."),

      h("10. Justification of the More Efficient Algorithm"),
      p("Merge Sort based ranking [O(n log n)] is the more efficient and scalable algorithm. " +
        "It consistently outperforms the pairwise approach as n grows, both theoretically " +
        "(n log n < n\u00b2 for all n > 2) and empirically, as shown in the benchmark table and " +
        "chart above. The pairwise method's only advantage is that it can capture pairwise " +
        "product-to-product relationships directly, which is useful for certain " +
        "collaborative-filtering use cases on very small catalogs, but it does not scale."),

      h("11. Conclusion (Scalability)"),
      p("For an e-commerce platform that must rank a large and constantly growing catalog of " +
        "products in real time, the O(n log n) Merge Sort based recommendation strategy is the " +
        "clear choice for production use. The O(n\u00b2) pairwise strategy may still be useful " +
        "offline, on small subsets, or as a periodic batch job to precompute similarity data " +
        "that is later consumed by a fast O(n log n) ranking step — combining the strengths " +
        "of both approaches while keeping the system scalable."),
    ],
  }],
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync("/home/claude/CO1_AT1/Question_3/Report/Report_Q3.docx", buf);
  console.log("Report_Q3.docx written");
});
