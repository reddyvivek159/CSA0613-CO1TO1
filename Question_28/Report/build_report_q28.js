const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow,
  TableCell, WidthType, ShadingType, ImageRun, AlignmentType, PageBreak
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
  "/home/claude/CO1_AT1/Question_28/Source_Code/video_compression.py", "utf8"
).split("\n");

const outputText = fs.readFileSync(
  "/home/claude/CO1_AT1/Question_28/Report/q28_output.txt", "utf8"
).split("\n");

const doc = new Document({
  sections: [{
    properties: {},
    children: [
      new Paragraph({
        children: [new TextRun({ text: "CO1_AT1 — Question 28", bold: true, size: 32 })],
        alignment: AlignmentType.CENTER, spacing: { after: 80 },
      }),
      new Paragraph({
        children: [new TextRun({
          text: "Application: Video Compression System",
          bold: true, size: 26,
        })],
        alignment: AlignmentType.CENTER, spacing: { after: 300 },
      }),

      h("1. Problem Statement"),
      p("A video compression system compares three algorithms with complexities O(n\u00b9\u02d9\u2075), " +
        "O(n log n), and O(n\u00b2). This report analyzes all three using asymptotic notation, " +
        "compares their performance for high-resolution video data, explains the impact of " +
        "growth rates, and justifies the most efficient algorithm."),

      h("2. Objective"),
      p("Video compression relies on (a) entropy encoding, which needs pixel-intensity " +
        "frequencies sorted, and (b) motion estimation, which needs each block in the current " +
        "frame matched to its closest block in the reference (previous) frame. This report " +
        "implements and empirically compares three strategies for these tasks across the three " +
        "required complexity classes."),

      h("3. Algorithms Implemented"),
      p("Algorithm A — Merge Sort for Entropy-Coding Prep  [O(n log n)]", { bold: true }),
      p("Sorts the n pixel-intensity frequencies (divide-and-conquer, log n levels, O(n) merge " +
        "work per level) so the most frequent intensities can be assigned the shortest " +
        "Huffman-style codes."),
      p("Algorithm B — Grid-Limited (Windowed) Block Matching  [O(n\u00b9\u02d9\u2075)]", { bold: true }),
      p("For each of the n blocks in the current frame, only a local window of \u221an candidate " +
        "positions in the reference frame is searched (instead of the full frame), modelling a " +
        "practical, partially-optimized motion-estimation search. Total work = n \u00d7 \u221an = O(n\u00b9\u02d9\u2075)."),
      p("Algorithm C — Exhaustive (Brute-Force) Block Matching  [O(n\u00b2)]", { bold: true }),
      p("For each of the n blocks, ALL n candidate positions in the reference frame are " +
        "compared — the classical unoptimized full-search used as a baseline in video codecs. " +
        "Total work = n \u00d7 n = O(n\u00b2)."),

      h("4. Source Code"),
      p("(Screenshot placeholder — insert your IDE screenshot of the source file here for " +
        "final submission. Full source is also provided verbatim below and in Source_Code/video_compression.py.)",
        { italics: true }),
      ...codeBlock(sourceCode),

      new Paragraph({ children: [new PageBreak()] }),

      h("5. Program Output"),
      p("(Screenshot placeholder — insert your terminal/IDE output screenshot here for final " +
        "submission.) Actual captured output from executing the program:", { italics: true }),
      ...codeBlock(outputText),

      h("6. Empirical Growth Rate Chart"),
      p("The chart below plots the measured execution time of all three algorithms as n " +
        "(number of blocks) increases, generated directly from the timing benchmark in the " +
        "source code."),
      new Paragraph({
        children: [new ImageRun({
          type: "png",
          data: fs.readFileSync("/home/claude/CO1_AT1/Question_28/Report/growth_chart_q28.png"),
          transformation: { width: 500, height: 357 },
        })],
        alignment: AlignmentType.CENTER,
      }),

      h("7. Asymptotic Analysis"),
      p("Merge Sort — O(n log n):", { bold: true }),
      bullet("Recurrence: T(n) = 2T(n/2) + O(n)  \u21d2  by the Master Theorem, T(n) = \u0398(n log n)."),
      bullet("Best, average, and worst case are all \u0398(n log n)."),
      p("Windowed Block Matching — O(n\u00b9\u02d9\u2075):", { bold: true }),
      bullet("Outer loop over n blocks; inner loop bounded by a window of size \u221an."),
      bullet("Total work = n \u00d7 \u221an = n\u00b9\u02d9\u2075, so T(n) = \u0398(n\u00b9\u02d9\u2075), strictly between n log n and n\u00b2."),
      p("Exhaustive Block Matching — O(n\u00b2):", { bold: true }),
      bullet("Outer loop over n blocks; inner loop compares against all n positions."),
      bullet("Total work = n \u00d7 n = n\u00b2, so T(n) = \u0398(n\u00b2) with no early-exit possible."),

      new Table({
        width: { size: 9000, type: WidthType.DXA },
        rows: [
          new TableRow({ children: [
            cell("n (blocks)", { header: true, width: 1500 }),
            cell("Merge Sort\nO(n log n) (s)", { header: true, width: 2500 }),
            cell("Windowed\nO(n\u00b9\u02d9\u2075) (s)", { header: true, width: 2500 }),
            cell("Exhaustive\nO(n\u00b2) (s)", { header: true, width: 2500 }),
          ]}),
          new TableRow({ children: [cell("200", { width: 1500 }), cell("0.000279", { width: 2500 }), cell("0.000393", { width: 2500 }), cell("0.002651", { width: 2500 })] }),
          new TableRow({ children: [cell("400", { width: 1500 }), cell("0.000718", { width: 2500 }), cell("0.000865", { width: 2500 }), cell("0.011398", { width: 2500 })] }),
          new TableRow({ children: [cell("800", { width: 1500 }), cell("0.001393", { width: 2500 }), cell("0.004074", { width: 2500 }), cell("0.080166", { width: 2500 })] }),
          new TableRow({ children: [cell("1200", { width: 1500 }), cell("0.002129", { width: 2500 }), cell("0.004238", { width: 2500 }), cell("0.114958", { width: 2500 })] }),
          new TableRow({ children: [cell("1600", { width: 1500 }), cell("0.003002", { width: 2500 }), cell("0.006631", { width: 2500 }), cell("0.200070", { width: 2500 })] }),
        ],
      }),

      h("8. Comparison for High-Resolution Video Data"),
      p("High-resolution video (e.g., 4K frames) divides into a very large number of blocks n. " +
        "As n grows from 200 to 1600 (8\u00d7), Merge Sort's time grew about 11\u00d7 (close to the " +
        "expected n log n growth), the windowed search grew about 17\u00d7 (close to the expected " +
        "n\u00b9\u02d9\u2075 \u2248 8\u00b9\u02d9\u2075 \u2248 22.6\u00d7), while exhaustive search grew about 75\u00d7 — closely tracking the " +
        "theoretical n\u00b2 = 8\u00b2 = 64\u00d7 prediction. The exhaustive method's cost explodes far " +
        "faster than the other two as resolution increases."),

      h("9. Impact of Growth Rates"),
      p("For n = 1,000,000 blocks (typical of a high-resolution frame divided into small " +
        "macroblocks): n log n \u2248 20 million operations, n\u00b9\u02d9\u2075 = 1 billion operations, and " +
        "n\u00b2 = 1 trillion operations. The ordering n log n < n\u00b9\u02d9\u2075 < n\u00b2 holds for all n > 1, and " +
        "the gaps widen dramatically as n grows because n\u00b2 is a full polynomial degree higher " +
        "than n\u00b9\u02d9\u2075, which is itself higher-degree than the near-linear n log n. In real-time " +
        "video encoding (e.g., live streaming at 30+ frames per second), only algorithms close " +
        "to O(n log n) or O(n\u00b9\u02d9\u2075) remain practical; O(n\u00b2) exhaustive search quickly becomes " +
        "the bottleneck of the entire codec pipeline."),

      h("10. Justification of the Most Efficient Algorithm"),
      p("The Merge-Sort-based entropy-coding step [O(n log n)] is the most efficient of the " +
        "three and should be preferred wherever the task can be reduced to sorting/ranking. " +
        "For the motion-estimation task specifically, the Windowed Block Matching approach " +
        "[O(n\u00b9\u02d9\u2075)] is the best practical trade-off: it is dramatically faster than exhaustive " +
        "search at scale while still examining a meaningful neighbourhood of candidates, unlike " +
        "a pure sort which cannot perform spatial block matching at all. Exhaustive Block " +
        "Matching [O(n\u00b2)] gives the most thorough search and can find a marginally better match " +
        "on small frames, but its quadratic cost makes it unsuitable for high-resolution or " +
        "real-time video."),

      h("11. Conclusion"),
      p("For a video compression system targeting high-resolution content, algorithms should " +
        "be chosen by growth rate rather than by task tradition alone: O(n log n) work " +
        "(entropy/sorting stages) scales essentially linearly and should always be used where " +
        "applicable; O(n\u00b9\u02d9\u2075) windowed search offers a strong balance of match quality and " +
        "speed for motion estimation; and O(n\u00b2) exhaustive search, while conceptually simplest " +
        "and most accurate, does not scale and should be reserved for low-resolution frames or " +
        "as an offline quality baseline rather than production real-time encoding."),
    ],
  }],
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync("/home/claude/CO1_AT1/Question_28/Report/Report_Q28.docx", buf);
  console.log("Report_Q28.docx written");
});
