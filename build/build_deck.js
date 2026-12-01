// Session 2 deck: "Teach your way", built around the paper explorer. Matches the session-1 deck's look
// (teal 0F5A60, gold EDCA70, Century Schoolbook headings, Arial body).
const path = require("path");
const pptxgen = require("pptxgenjs");
const { applyTheme } = require("/Users/kendavidn/.claude/skills/synced/30b53718-4f60-4907-ad29-b3b07b0550f0_f7394c9c-083c-4689-a8a3-fe8f6a883315/pptx/scripts/apply_theme.js");

const A = (f) => path.join(__dirname, "deck_assets", f);
const OUT = path.join(__dirname, "..", "uzh_session2_slides.pptx");
const SITE = "kendavidn.github.io/uzh_webinar";

const THEME = {
  name: "GRAPH teal",
  headFontFace: "Century Schoolbook",
  bodyFontFace: "Arial",
  colors: {
    dk1: "16252B", lt1: "FFFFFF", dk2: "0A3F44", lt2: "F1F7F6",
    accent1: "0F5A60", accent2: "EDCA70", accent3: "D9644A", accent4: "1C6D74",
    accent5: "7FA9AC", accent6: "9A6B0E", hlink: "0F5A60", folHlink: "1C6D74",
  },
};
// hex copies, for options that only take hex
const H = { teal: "0F5A60", tealDk: "0A3F44", teal2: "1C6D74", tealLt: "DCEBEA", tealXlt: "F1F7F6",
  gold: "EDCA70", goldDk: "9A6B0E", goldLt: "FDF3DC", coral: "D9644A", coralLt: "FBE9E4",
  ink: "16252B", grey: "4B5B61", greyLt: "8696A0", line: "DDE4E6", white: "FFFFFF" };

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.title = "Generative AI for Research Communication: Session 2";
pres.author = "The GRAPH Courses";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;

/* ---------------- layouts ---------------- */
pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: H.white },
  objects: [
    { text: { text: "UZH webinar · Session 2", options: { x: 0.45, y: 5.28, w: 4, h: 0.25, fontSize: 8, color: H.greyLt, fontFace: "Arial" } } },
    { placeholder: { options: { name: "title", type: "title", x: 0.45, y: 0.28, w: 9.1, h: 0.62, fontFace: "Century Schoolbook", fontSize: 24, color: H.tealDk, bold: true, valign: "middle", align: "left", margin: 0 }, text: "" } },
  ],
  slideNumber: { x: 9.15, y: 5.28, w: 0.4, h: 0.25, fontSize: 8, color: H.greyLt, fontFace: "Arial", align: "right" },
});
pres.defineSlideMaster({
  title: "DIVIDER",
  background: { color: H.teal },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.7, y: 1.95, w: 8.2, h: 1.05, fontFace: "Century Schoolbook", fontSize: 34, color: H.white, bold: true, valign: "top", align: "left", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.7, y: 3.1, w: 7.5, h: 0.8, fontFace: "Arial", fontSize: 14, color: H.tealLt, valign: "top", align: "left", margin: 0 }, text: "" } },
  ],
});

/* ---------------- helpers ---------------- */
// declare each section just before its first slide
let CUR_SECTION = null;
const _addSlide = pres.addSlide.bind(pres);
pres.addSlide = (o = {}) => { if (o.sectionTitle && o.sectionTitle !== CUR_SECTION) { pres.addSection({ title: o.sectionTitle }); CUR_SECTION = o.sectionTitle; } return _addSlide(o); };
function content(title, section, notes) {
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: section });
  s.addText(title, { placeholder: "title" });
  if (notes) s.addNotes(notes);
  return s;
}
function divider(kicker, title, sub, section, notes) {
  const s = pres.addSlide({ masterName: "DIVIDER", sectionTitle: section });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.7, y: 1.42, w: kicker.length * 0.1 + 0.5, h: 0.34, fill: { color: H.teal2 }, line: { color: H.teal2 }, rectRadius: 0.17, objectName: "kicker pill" });
  s.addText(kicker, { x: 0.7, y: 1.42, w: kicker.length * 0.1 + 0.5, h: 0.34, fontSize: 9.5, bold: true, color: H.gold, align: "center", valign: "middle", charSpacing: 2, margin: 0, isTextBox: true });
  s.addText(title, { placeholder: "title" });
  if (sub) s.addText(sub, { placeholder: "body" });
  if (notes) s.addNotes(notes);
  return s;
}
function card(s, x, y, w, h, o = {}) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08,
    fill: { color: o.fill || H.white }, line: { color: o.line || H.line, width: 0.75 }, objectName: o.name || "card" });
}
function label(s, text, x, y, w, color) {
  s.addText(text.toUpperCase(), { x, y, w, h: 0.25, fontSize: 8.5, bold: true, color: color || H.goldDk, charSpacing: 1.5, margin: 0, isTextBox: true });
}
function para(s, text, x, y, w, h, o = {}) {
  s.addText(text, { x, y, w, h, fontSize: o.size || 12, color: o.color || H.ink, valign: o.valign || "top", margin: 0, paraSpaceAfter: 4, isTextBox: true, bold: o.bold, align: o.align, italic: o.italic, fontFace: o.font });
}
function bullets(s, items, x, y, w, h, o = {}) {
  s.addText(items.map((t, i) => ({ text: t, options: { bullet: { indent: 12 }, breakLine: i < items.length - 1 } })),
    { x, y, w, h, fontSize: o.size || 12, color: o.color || H.ink, valign: "top", margin: 0, paraSpaceAfter: o.gap ?? 6, isTextBox: true });
}
function circleNum(s, n, x, y, d, fill, color) {
  s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill || H.teal }, line: { color: fill || H.teal } });
  s.addText(String(n), { x, y, w: d, h: d, fontSize: d * 28, bold: true, color: color || H.white, align: "center", valign: "middle", margin: 0, fontFace: "Century Schoolbook", isTextBox: true });
}
function shot(s, file, x, y, w, ratio, alt) {
  card(s, x - 0.06, y - 0.06, w + 0.12, w / ratio + 0.12, { name: "image frame" });
  s.addImage({ path: A(file), x, y, w, h: w / ratio, altText: alt });
}
function source(s, text) {
  s.addText(text, { x: 0.45, y: 4.98, w: 8.6, h: 0.25, fontSize: 7.5, color: H.greyLt, margin: 0, isTextBox: true });
}

const PAGE = `${SITE}/paper_explorer.html`;
const EXER = `${SITE}/teach_your_way_exercise.html`;
const MENU = `${SITE}/element_menu.html`;
function codeBox(s, text, x, y, w, h, size) {
  s.addText(text, { x, y, w, h, fontFace: "Courier New", fontSize: size || 10, color: H.tealDk, valign: "middle", margin: 8, isTextBox: true,
    shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.06, fill: { color: H.tealXlt }, line: { color: H.tealLt } });
}
function issueSlide(n, title, what, example, fixes, notes) {
  const s = content(`Issue ${n}: ${title}`, "Issues", notes);
  label(s, "What goes wrong", 0.45, 1.05, 4, H.coral);
  bullets(s, what, 0.45, 1.35, 4.35, 1.75, { size: 12, gap: 6 });
  card(s, 0.45, 3.2, 4.35, 1.6, { fill: H.goldLt, line: H.gold });
  label(s, "From building today's sample", 0.62, 3.3, 4);
  para(s, example, 0.62, 3.58, 4.05, 1.15, { size: 11, color: H.tealDk });
  card(s, 5.1, 1.05, 4.45, 3.75, { fill: H.tealXlt, line: H.tealXlt });
  label(s, "Mitigations", 5.3, 1.18, 4, H.teal);
  bullets(s, fixes, 5.3, 1.5, 4.1, 3.2, { size: 12, gap: 8 });
  return s;
}

/* =============== TITLE =============== */
{
  const s = pres.addSlide({ sectionTitle: "Intro" });
  s.background = { color: H.teal };
  s.addText([
    { text: "Generative AI for", options: { breakLine: true } },
    { text: "Research", options: { color: H.gold, breakLine: true } },
    { text: "Communication", options: { color: H.gold } },
  ], { x: 0.6, y: 1.0, w: 4.4, h: 2.1, fontFace: "Century Schoolbook", fontSize: 32, bold: true, color: H.white, valign: "top", margin: 0, isTextBox: true });
  s.addText("Session 2 · Teach your way: turning a paper into an interactive explorer", { x: 0.6, y: 3.2, w: 4.3, h: 0.65, fontSize: 14, color: H.tealLt, margin: 0, isTextBox: true });
  s.addText("Kene David Nwosu · The GRAPH Courses · UNIGE", { x: 0.6, y: 4.0, w: 4.4, h: 0.3, fontSize: 10, color: H.tealLt, margin: 0, isTextBox: true });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 5.2, y: 1.0, w: 4.35, h: 3.15, fill: { color: H.white }, line: { color: H.white }, rectRadius: 0.1 });
  s.addImage({ path: A("px_abstract.png"), x: 5.33, y: 1.13, w: 4.09, h: 4.09 * 715 / 1271, altText: "Visual abstract of the Yaoundé antibody study, built as SVG by an AI model" });
  s.addText("Today's worked example: one paper, explored 12 ways", { x: 5.33, y: 3.5, w: 4.09, h: 0.5, fontSize: 9.5, italic: true, color: H.grey, margin: 0, valign: "middle", isTextBox: true });
  s.addNotes("Welcome back. Last week: AI for data analysis and graphics, reproducing one figure. Today: using AI to turn a paper into an interactive explorer for a lay audience, with charts, live code, quizzes, slides, audio and video.");
}

/* =============== SCHEDULE =============== */
{
  const s = content("Today's schedule (75 mins)", "Intro", "The breakout is the longest block, as the feedback asked for more hands-on time.");
  const rows = [
    ["Teach your way + demo", "25 mins", "Why web pages, how they work, and a paper explorer built and checked"],
    ["Breakout exercise", "35 mins", "Build an explorer for a paper you know"],
    ["Issues, mitigations & wrap-up", "15 mins", "Five things that go wrong, and what to do about them"],
  ];
  rows.forEach((r, i) => {
    const y = 1.3 + i * 1.1;
    card(s, 0.45, y, 9.1, 0.88, { fill: i === 1 ? H.goldLt : H.white, line: i === 1 ? H.gold : H.line });
    circleNum(s, i + 1, 0.7, y + 0.2, 0.48, i === 1 ? H.goldDk : H.teal);
    para(s, r[0], 1.4, y + 0.14, 5.2, 0.32, { size: 15, bold: true, color: H.tealDk });
    para(s, r[2], 1.4, y + 0.5, 6.4, 0.28, { size: 10.5, color: H.grey });
    s.addText(r[1], { x: 8.1, y: y + 0.27, w: 1.2, h: 0.34, fontSize: 10, bold: true, color: H.teal, align: "center", valign: "middle", margin: 0, isTextBox: true,
      shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.17, fill: { color: H.tealXlt }, line: { color: H.tealLt } });
  });
}

/* =============== TEACH YOUR WAY =============== */
divider("PART 01 · TEACH YOUR WAY", "Supercharged teaching", "From one figure last week to one paper, explored many ways", "Teach your way",
  "Bridge: last week one figure. This week one whole paper, explained to a lay audience in many formats.");
{
  const s = content("Inspiration 1: Google's “Learn Your Way”", "Teach your way",
    "Google Research experiment (Sept 2025). It takes a textbook chapter and generates several representations of it. In Google's own randomised study, students using it did better on learning tests than students using a standard digital reader. Our explorer borrows its layout: format tabs along the top, sections down the side.");
  bullets(s, [
    "A Google Research experiment (Sept 2025) that turns a textbook chapter into several formats",
    "Same content, different ways in: text, quizzes, slides with narration, audio, mind maps",
    "In Google's own randomised study, students learned more than with a standard digital reader",
    "Today: the same idea, built by you, for a paper you know",
  ], 0.45, 1.15, 4.3, 3.2, { size: 13, gap: 10 });
  card(s, 5.1, 2.35, 1.3, 0.9, { fill: H.teal, line: H.teal });
  para(s, "One chapter", 5.1, 2.35, 1.3, 0.9, { size: 13, bold: true, color: H.white, align: "center", valign: "middle", font: "Century Schoolbook" });
  const reps = ["Plain-language text", "Quiz", "Slides + narration", "Audio", "Mind map"];
  reps.forEach((r, i) => {
    const y = 1.15 + i * 0.66;
    const ty = y + 0.25, up = ty < 2.8;
    s.addShape(pres.shapes.LINE, { x: 6.4, y: up ? ty : 2.8, w: 0.9, h: Math.max(0.01, Math.abs(ty - 2.8)), line: { color: H.gold, width: 1.5 }, flipV: up });
    s.addText(r, { x: 7.3, y, w: 2.25, h: 0.5, fontSize: 11.5, bold: true, color: H.tealDk, align: "center", valign: "middle", margin: 0, isTextBox: true,
      shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.1, fill: { color: H.tealXlt }, line: { color: H.tealLt } });
  });
  source(s, "Source: Google Research blog, “Learn Your Way: Reimagining textbooks with generative AI” (2025); arXiv 2509.13348.");
}
{
  const s = content("Inspiration 2: NotebookLM, a different take", "Teach your way",
    "NotebookLM's Studio panel turns your uploaded sources into ready-made formats: audio and video overviews, mind maps, reports, flashcards, quizzes, infographics, slide decks. Great, fast, and grounded in your sources. The trade-off: you get the formats Google offers, inside Google's app. Today's approach: you choose the elements, you can add live code and simulations, and you own and host the file.");
  const cols = [
    ["NotebookLM", H.teal, H.tealXlt, ["Upload your sources; it generates ready-made formats", "Audio and video overviews, mind maps, flashcards, quizzes, infographics, slide decks", "Grounded in your sources; very fast", "Fixed menu of formats, inside Google's app"]],
    ["Your own explorer (today)", H.goldDk, H.goldLt, ["You describe the sections; the model writes the code", "Anything a browser can do: interactive charts, live R, simulations, quizzes that save progress", "Your style, your file, your web address", "You check and fix every element"]],
  ];
  cols.forEach((c, i) => {
    const x = 0.45 + i * 4.65;
    card(s, x, 1.1, 4.45, 3.3, { fill: c[2], line: c[2] });
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.1, w: 4.45, h: 0.07, fill: { color: c[1] }, line: { color: c[1] } });
    para(s, c[0], x + 0.22, 1.3, 4, 0.4, { size: 16, bold: true, color: c[1], font: "Century Schoolbook" });
    bullets(s, c[3], x + 0.22, 1.82, 4.0, 2.5, { size: 12, gap: 8 });
  });
  para(s, "They combine well: a NotebookLM audio or video overview can be linked from your explorer.", 0.45, 4.55, 9.1, 0.35, { size: 12, italic: true, color: H.tealDk });
}
{
  const s = content("Why HTML? “The unreasonable effectiveness of HTML”", "Teach your way",
    "Thariq Shihipar, an engineer on Anthropic's Claude Code team, argues for asking AI for HTML rather than Markdown or documents: it is more expressive, and people actually read it. Critics point out the costs: harder to review than plain text, and a page can carry code. Both points matter for us: HTML is why one file can hold all of today's elements, and the code inside is why we check.");
  const pts = [["The models know it best", "HTML is the language of the web, so models have seen more of it than any other format"],
               ["One file holds everything", "Text, diagrams, charts, simulations, live code, audio and video"],
               ["Anyone can open it", "Every computer and phone already has a browser; nothing to install"]];
  pts.forEach((p, i) => {
    const y = 1.12 + i * 1.05;
    circleNum(s, i + 1, 0.5, y + 0.1, 0.5);
    para(s, p[0], 1.2, y + 0.02, 4.3, 0.35, { size: 15, bold: true, color: H.tealDk, font: "Century Schoolbook" });
    para(s, p[1], 1.2, y + 0.42, 4.3, 0.5, { size: 11, color: H.grey });
  });
  card(s, 5.85, 1.1, 3.7, 3.1, { fill: H.goldLt, line: H.gold });
  label(s, "The other side", 6.05, 1.25, 3);
  bullets(s, ["Harder to review than plain text", "A page can contain code, so only open pages you made or trust", "More to check: every element can be wrong in its own way"], 6.05, 1.55, 3.35, 2.5, { size: 12, gap: 8 });
  source(s, "T. Shihipar, “Using Claude Code: The unreasonable effectiveness of HTML”, claude.dev blog (2026). Title echoes Wigner (1960), “The unreasonable effectiveness of mathematics”.");
}
{
  const s = content("Explain what you know, and (carefully) learn", "Teach your way",
    "The safest use: a paper you already know well, ideally your own, because you can spot the model's mistakes. You can also use this to learn a paper outside your field, but then you can't check the model against your own knowledge, so check every claim against the paper itself.");
  const cols = [
    ["A paper you know", H.teal, H.tealXlt, ["Ideally one of your own", "You can spot wrong numbers, overclaiming and bad quiz keys", "AI does the build; you do the expertise and the checking"]],
    ["A paper that's new to you", H.coral, H.coralLt, ["Useful for learning, but riskier", "You can't easily spot errors", "Tell the model to use only the paper; check every claim against it"]],
  ];
  cols.forEach((c, i) => {
    const x = 0.45 + i * 4.65;
    card(s, x, 1.1, 4.45, 3.15, { fill: c[2], line: c[2] });
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.1, w: 4.45, h: 0.07, fill: { color: c[1] }, line: { color: c[1] } });
    para(s, c[0], x + 0.22, 1.3, 4, 0.4, { size: 16, bold: true, color: c[1], font: "Century Schoolbook" });
    bullets(s, c[3], x + 0.22, 1.85, 4.0, 2.3, { size: 12.5, gap: 9 });
  });
  para(s, "Today's exercise: a paper you know well, ideally your own, for a lay audience.", 0.45, 4.45, 9.1, 0.4, { size: 12.5, bold: true, color: H.tealDk });
}
{
  const s = content("Not just for formal teaching", "Teach your way",
    "The same kind of explorer works anywhere you explain a study to someone. Ask the room for one more example.");
  const uses = [["Study participants", "Sharing results with the community that took part"], ["Paper companion", "An interactive version of your paper's findings"],
                ["Journal club", "A paper's key results, with a quiz for discussion"], ["Onboarding", "The key papers of a project, for new team members"],
                ["Policy makers", "The findings that matter for decisions, in plain language"], ["Collaborators", "Explaining your results to clinicians or partners"],
                ["Posters & talks", "A QR code that leads to the explorer"], ["Patients", "A plain-language summary, reviewed before use"]];
  uses.forEach((u, i) => {
    const col = i % 4, row = Math.floor(i / 4);
    const x = 0.45 + col * 2.3, y = 1.15 + row * 1.85;
    card(s, x, y, 2.15, 1.65, { fill: row === 0 ? H.tealXlt : H.white, line: row === 0 ? H.tealXlt : H.line });
    para(s, u[0], x + 0.15, y + 0.15, 1.9, 0.4, { size: 13.5, bold: true, color: H.tealDk, font: "Century Schoolbook" });
    para(s, u[1], x + 0.15, y + 0.6, 1.9, 0.95, { size: 11, color: H.grey });
  });
}

/* =============== HOW A PAGE WORKS =============== */
divider("PART 02 · UNDER THE HOOD", "How a web page works", "Three languages, plus libraries other people built", "Under the hood",
  "A quick recap of week 1 of the main course, plus one new idea: libraries and CDNs.");
{
  const s = content("The languages of the web (recap)", "Under the hood",
    "Same metaphor as week 1. Right-click any page and choose View page source to see all three. The new idea today is the fourth box: you rarely write the brain from scratch.");
  const langs = [["HTML", "The skeleton", "Headings, paragraphs, buttons, images: what is on the page", "E34F26"], ["CSS", "The skin", "Colours, fonts, spacing, layout: how it looks", "1572B6"], ["JavaScript", "The brain", "Sliders, quizzes, charts, calculations: what it does", "C9A400"]];
  langs.forEach((l, i) => {
    const x = 0.45 + i * 2.35;
    card(s, x, 1.15, 2.2, 3.2);
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.15, w: 2.2, h: 0.09, fill: { color: l[3] }, line: { color: l[3] } });
    para(s, l[0], x + 0.18, 1.4, 1.9, 0.45, { size: 20, bold: true, color: l[3] });
    para(s, l[1], x + 0.18, 1.9, 1.9, 0.35, { size: 13, bold: true, color: H.tealDk, font: "Century Schoolbook" });
    para(s, l[2], x + 0.18, 2.35, 1.85, 1.6, { size: 11, color: H.grey });
  });
  card(s, 7.55, 1.15, 2.0, 3.2, { fill: H.goldLt, line: H.gold });
  para(s, "+ Libraries", 7.72, 1.4, 1.75, 0.45, { size: 18, bold: true, color: H.goldDk });
  para(s, "Ready-made parts", 7.72, 1.9, 1.75, 0.35, { size: 13, bold: true, color: H.tealDk, font: "Century Schoolbook" });
  para(s, "Code other people wrote and share for free, so the model doesn't start from zero", 7.72, 2.35, 1.7, 1.6, { size: 11, color: H.grey });
}
{
  const s = content("Libraries and CDNs: borrowing other people's tools", "Under the hood",
    "A library is a package of code someone else wrote: ECharts for charts, Tabulator for tables, webR for R. A CDN (content delivery network) is the free service that hosts it, like cdnjs or jsDelivr. One line in the page loads it. This is how a model can give you interactive charts or live R in a single file: it doesn't write a charting engine, it borrows one. The left column is what our explorer uses.");
  para(s, "One line in your page loads a whole charting library from a CDN:", 0.45, 1.05, 9.1, 0.3, { size: 12, color: H.grey });
  codeBox(s, '<script src="https://cdnjs.cloudflare.com/ajax/libs/echarts/5.6.0/echarts.min.js"></script>', 0.45, 1.4, 9.1, 0.5, 11);
  const hdr = (t) => ({ text: t, options: { bold: true, color: H.white, fill: { color: H.teal }, fontSize: 10.5 } });
  const rows = [[hdr("In our explorer"), hdr("Adds"), hdr("Also handy"), hdr("Adds")],
    ["ECharts", "Interactive charts", "Leaflet", "Maps"],
    ["webR / Pyodide", "R / Python in the browser", "Reveal.js", "Slides in the page"],
    ["Tabulator", "Sortable tables", "DuckDB", "SQL on your data"],
    ["qrcode-generator", "QR codes", "PptxGenJS", "PowerPoint export"]];
  s.addTable(rows, { x: 0.45, y: 2.1, w: 5.9, colW: [1.4, 1.6, 1.3, 1.6], fontSize: 10.5, color: H.ink, fontFace: "Arial",
    border: { type: "solid", color: H.line, pt: 0.75 }, fill: { color: H.white }, rowH: 0.42, valign: "middle", margin: 0.06 });
  card(s, 6.6, 2.1, 2.95, 2.1, { fill: H.tealXlt, line: H.tealXlt });
  label(s, "Where to browse", 6.78, 2.22, 2.6, H.teal);
  bullets(s, ["cdnjs.com", "jsdelivr.com", "GitHub “awesome” lists, e.g. awesome-javascript"], 6.78, 2.52, 2.65, 1.6, { size: 11.5, gap: 6 });
  para(s, "You rarely need to name a library: the model picks one. But ask it which ones it used, and check they're well known.", 0.45, 4.4, 9.1, 0.45, { size: 11.5, italic: true, color: H.tealDk });
}
{
  const s = content("What fits in one paper explorer", "Under the hood",
    "Part A: the model writes these as code from one main prompt. Part B: made by an agent in a separate chat, uploaded, and linked from the explorer. Every one is working on the sample page.");
  label(s, "Part A · Built from the main prompt", 0.45, 1.02, 6);
  const model = ["Paper summary", "Visual abstract", "Interactive charts", "Live R / Python", "Simulation", "Slides + PDF",
                 "3 quizzes + tracker", "Flashcards", "Data table", "Citation & QR code", "Page text as Markdown + Word"];
  model.forEach((m, i) => {
    const col = i % 6, row = Math.floor(i / 6);
    const x = 0.45 + col * 1.53, y = 1.32 + row * 0.8;
    s.addText(m, { x, y, w: 1.43, h: 0.68, fontSize: 10, bold: true, color: H.tealDk, align: "center", valign: "middle", margin: 3, isTextBox: true,
      shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.08, fill: { color: H.tealXlt }, line: { color: H.tealLt } });
  });
  label(s, "Part B · Made by an agent in a new chat, then linked", 0.45, 3.05, 7, H.coral);
  const ext = [["Narrated video", "Slides + ElevenLabs narration, as an MP4"], ["Podcast", "Two ElevenLabs voices + music, as MP3 and captioned MP4"], ["Images (optional)", "ChatGPT or Gemini (Claude can't make images)"]];
  ext.forEach((e, i) => {
    const x = 0.45 + i * 3.07;
    card(s, x, 3.35, 2.93, 0.9, { fill: H.coralLt, line: H.coralLt });
    para(s, e[0], x + 0.18, 3.43, 2.6, 0.3, { size: 12.5, bold: true, color: "B0452E" });
    para(s, e[1], x + 0.18, 3.75, 2.65, 0.45, { size: 10, color: H.grey });
  });
  para(s, `Sample explorer: ${PAGE}`, 0.45, 4.5, 9.1, 0.3, { size: 10, color: H.teal });
}
{
  const s = content("What a single page can't do", "Under the hood",
    "A single HTML file runs entirely in the reader's browser. Quizzes and flashcards remember progress, but only in that reader's browser. Never write an API key into a page: anyone can read the page source.");
  const hdr = (t) => ({ text: t, options: { bold: true, color: H.white, fill: { color: H.teal }, fontSize: 11.5 } });
  const rows = [
    [hdr("You want…"), hdr("Why one page can't do it"), hdr("Workaround")],
    ["Logins or password protection", "The check sits in the page source, readable by anyone", "A platform with real access control"],
    ["Saving data across visitors or devices", "The browser only remembers things for one person on one device", "A database (a web app)"],
    ["Collecting survey responses", "There is no server to receive them", "Embed a Google Form or REDCap survey"],
    ["An AI chat without readers' own keys", "Your key would be visible to everyone", "Bring-your-own-key, or a hosted chatbot"],
    ["Heavy computation", "Everything runs on the reader's device", "Pre-compute the results"],
  ];
  s.addTable(rows, { x: 0.45, y: 1.15, w: 9.1, colW: [2.6, 3.6, 2.9], fontSize: 11, color: H.ink, fontFace: "Arial",
    border: { type: "solid", color: H.line, pt: 0.75 }, fill: { color: H.white }, rowH: 0.52, valign: "middle", margin: 0.08 });
}

/* =============== DEMO =============== */
divider("PART 03 · DEMO", "One paper, explored 12 ways", "Nwosu et al. 2021: COVID-19 antibodies in Yaoundé, the paper behind last week's figure", "Demo",
  "The sample explorer is built on the paper whose figure participants reproduced last week.");
{
  const s = content("Build a main prompt from small pieces", "Demo",
    "Students copy the starter, fill in the finding they want to focus on, then paste three or four section lines under it. The lines are deliberately non-technical. Then download the file, open it in a browser, check each element and go back and forth. The Markdown and Word files make text edits easy: edit them and hand them back.");
  codeBox(s, "I want to create a paper explorer for a lay audience of the attached paper, with a focus on [FINDING].\nMake it a single web page, as one index.html file I can download. Don't try to deploy it.\nAlso give me all the text used on the page as a Markdown file and a Word document…\nStyle should be light mode and minimalist… Here are the sections:", 0.45, 1.05, 5.75, 1.35, 9);
  para(s, "+ paste 3–4 section lines, e.g.", 0.45, 2.5, 5.6, 0.3, { size: 11, bold: true, color: H.goldDk });
  codeBox(s, "- A paper summary with the title and authors, 3–4 headline numbers and a short summary.\n- Interactive chart(s) of [FIGURE OR TABLE], where readers can [SWITCH OR ADJUST …].\n- A sequence of 3 short quizzes with mixed question types, with a progress tracker.", 0.45, 2.82, 5.75, 1.0, 9);
  const steps = [["Send", "with the paper (and data) attached"], ["Download", "index.html, open it in your browser"], ["Check", "each element with its checks"], ["Go back and forth", "fix one thing at a time; edit the text files and hand them back"]];
  steps.forEach((st, i) => {
    const y = 1.05 + i * 0.72;
    circleNum(s, i + 1, 6.45, y + 0.08, 0.42, i === 2 ? H.goldDk : H.teal);
    para(s, st[0], 7.05, y + 0.02, 2.55, 0.3, { size: 13, bold: true, color: H.tealDk });
    para(s, st[1], 7.05, y + 0.32, 2.55, 0.38, { size: 10, color: H.grey });
  });
  card(s, 0.45, 4.05, 9.1, 0.75, { fill: H.goldLt, line: H.gold });
  para(s, "Why download? Live R, download buttons and saved progress often don't work inside the ChatGPT or Claude preview.", 0.65, 4.1, 8.75, 0.65, { size: 12, color: H.tealDk, valign: "middle" });
}
{
  const s = content("Live demo: the sample explorer", "Demo",
    "Open the sample explorer. Walk the five tabs: the summary and visual abstract, the chart toggles, a live R example, the simulation sliders, a quiz, the flashcards, the video, the slides and the data. Then open one 'How to prompt this' panel.");
  shot(s, "px_hero.png", 0.5, 1.15, 4.6, 1293 / 924, "Top of the sample paper explorer, with five format tabs and the paper summary");
  label(s, "12 elements in 5 tabs", 5.5, 1.1, 4);
  bullets(s, ["Explore: summary, visual abstract, charts, live R, simulation", "Learn: 3 quizzes with a tracker, 13 flashcards", "Watch & listen: narrated video, two-voice podcast", "Slides (PDF), data table, citation and QR code", "Every element has a “How to prompt this” button"], 5.5, 1.4, 4.05, 2.5, { size: 12, gap: 6 });
  card(s, 5.45, 3.95, 4.1, 0.85, { fill: H.goldLt, line: H.gold });
  para(s, PAGE, 5.6, 4.0, 3.85, 0.75, { size: 9, color: H.tealDk, valign: "middle" });
}
{
  const s = content("The findings made visible", "Demo",
    "Left: the visual abstract, drawn as SVG at slide size, so it drops straight into a talk. Right: Table 2 of the paper as an interactive chart. Readers switch between age, sex and neighbourhood, and between as-tested and adjusted values.");
  shot(s, "px_abstract.png", 0.5, 1.15, 5.0, 1271 / 715, "Visual abstract of the Yaoundé study");
  shot(s, "px_chart.png", 5.85, 1.15, 3.65, 1288 / 947, "Interactive bar chart of antibody prevalence by age group");
  para(s, "Visual abstract: 16:9, downloads as SVG or PNG", 0.45, 4.15, 5.1, 0.4, { size: 11, color: H.grey, italic: true });
  para(s, "Table 2 as a chart: by age, sex or neighbourhood; as tested or adjusted", 5.8, 4.0, 3.75, 0.6, { size: 11, color: H.grey, italic: true });
}
{
  const s = content("Live R, and a simulation that shows its code", "Demo",
    "Left: webR runs R in the browser, with the tidyverse loaded when the page opens. The count example gives 302 of 971 positive, the same as R on a laptop. Middle: the simulation. Each slider rewrites the R code, which reruns live; the paper's values give 29.2% and about 126,000 people.");
  shot(s, "px_liver.png", 0.5, 1.12, 3.0, 1001 / 1172, "Editable R box running a tidyverse and ggplot2 example in the browser");
  shot(s, "px_sim.png", 3.8, 1.12, 2.92, 1007 / 1204, "Simulation with sliders, editable R code and its results");
  bullets(s, ["webR runs R in the browser; the tidyverse loads when the page opens (about a minute)", "Same answer as R on a laptop: 302 of 971 positive", "Sliders rewrite the R code, which reruns live", "Paper's values: 29.2%, about 126,000 people"], 7.0, 1.15, 2.6, 3.6, { size: 11, gap: 8 });
}
{
  const s = content("Quizzes and flashcards that remember progress", "Demo",
    "The Learn tab. Three short quizzes unlock one after the other, with a tracker on the side. Thirteen flashcards. Progress is saved in the reader's browser, so it survives a reload, but not a change of device.");
  shot(s, "px_learn.png", 0.5, 1.12, 3.2, 785 / 915, "Quiz with a progress tracker, and a flashcard");
  bullets(s, ["3 quizzes that unlock in order, with a tracker", "Multiple choice, fill in the blank, matching", "13 flashcards: “I know this” or “Still learning”", "Progress saved in the browser; CSV download of the cards"], 4.2, 1.3, 5.3, 3, { size: 13, gap: 10 });
}
{
  const s = content("Video and audio: made by an agent, in a new chat", "Demo",
    "Audio and video come from a separate chat with an agent that can run code (Claude or ChatGPT), given an ElevenLabs API key. It writes the script, generates the voices and music, and hands back MP4 and MP3 files. Upload those to YouTube or Google Drive, then paste the link into the explorer chat. Ours: the narrated video uses Kene's cloned voice; the podcast uses two voices with intro and outro music.");
  const steps = [["New chat", "An agent that can run code, with the paper and an ElevenLabs key"], ["The agent makes files", "Script, voices, music → MP4 or MP3, with captions"], ["Upload", "YouTube (unlisted) or Google Drive"], ["Link it", "In the explorer chat: “Add this video to the page: [LINK]”"]];
  steps.forEach((st, i) => {
    const x = 0.45 + i * 2.3;
    card(s, x, 1.1, 2.1, 1.45, { fill: i === 3 ? H.goldLt : H.tealXlt, line: i === 3 ? H.gold : H.tealXlt });
    circleNum(s, i + 1, x + 0.15, 1.22, 0.36, i === 3 ? H.goldDk : H.teal);
    para(s, st[0], x + 0.6, 1.24, 1.45, 0.32, { size: 12, bold: true, color: H.tealDk, valign: "middle" });
    para(s, st[1], x + 0.15, 1.7, 1.85, 0.8, { size: 10, color: H.grey });
    if (i < 3) s.addText("→", { x: x + 2.1, y: 1.6, w: 0.2, h: 0.4, fontSize: 14, color: H.greyLt, align: "center", valign: "middle", margin: 0, isTextBox: true });
  });
  codeBox(s, "Create a 2-minute overview video of the main findings of the attached paper, for a lay audience. Make about 10 simple slides, write a short narration for each, and voice it with ElevenLabs.\nElevenLabs API key: YOUR_ELEVENLABS_KEY\nCombine them into one MP4 with captions, and give me the MP4 and the script to download.", 0.45, 2.8, 5.9, 1.55, 9);
  card(s, 6.6, 2.8, 2.95, 1.55, { fill: H.coralLt, line: H.coralLt });
  label(s, "Keys", 6.78, 2.9, 2.6, H.coral);
  bullets(s, ["Use a key with a spending limit", "Never put it in the explorer page", "Delete or rotate it afterwards"], 6.78, 3.18, 2.65, 1.1, { size: 11, gap: 4 });
  para(s, "Check the script against the paper before the voices are generated, then watch and listen to all of it.", 0.45, 4.5, 9.1, 0.35, { size: 11.5, italic: true, color: H.tealDk });
}
{
  const s = content("Every element needs its own check", "Demo",
    "The core answer to 'how do I quality-control LLM outputs?': check each element separately, with a check that matches the kind of error it tends to make. Each element's 'How to prompt this' panel lists its checks.");
  const hdr = (t) => ({ text: t, options: { bold: true, color: H.white, fill: { color: H.teal }, fontSize: 11 } });
  const rows = [
    [hdr("Element"), hdr("Typical AI error"), hdr("Quick check")],
    ["Paper summary", "Wrong numbers; overclaiming", "Trace every number; “had antibodies”, not “were immune”"],
    ["Visual abstract", "Labels and numbers drift from the paper", "Check each label against the paper"],
    ["Charts", "Values misread from a table image", "Paste the values in yourself; spot-check the bars"],
    ["Live code", "Doesn't run outside the preview", "Download, run every example, compare with R"],
    ["Simulation", "Looks right, behaves wrong", "Paper's values give the paper's result; push sliders to extremes"],
    ["Quiz & flashcards", "Wrong answer key; loose definitions", "Verify every key and definition against the paper"],
    ["Video & audio", "Script drifts; names mispronounced", "Check the script first; watch and listen to all of it"],
  ];
  s.addTable(rows, { x: 0.45, y: 1.1, w: 9.1, colW: [1.8, 3.1, 4.2], fontSize: 10.5, color: H.ink, fontFace: "Arial",
    border: { type: "solid", color: H.line, pt: 0.75 }, fill: { color: H.white }, rowH: 0.44, valign: "middle", margin: 0.07 });
}
{
  const s = content("What our checks caught while building the sample", "Demo",
    "Real issues from building the sample explorer. The last one is the most instructive: the AI wrote check notes that included checks nobody had run. That is rubber-stamping, by the machine. Every element now lists 'Checks to run', written as instructions.");
  const items = [["The first citation had the wrong co-authors", "→ replaced with the PubMed record"],
                 ["“R is ready” showed too early", "before the tidyverse had loaded → load it when the page opens"],
                 ["The code font turned <- into an arrow", "→ font ligatures off, so code reads as typed"],
                 ["Draft notes claimed checks never run", "→ now “Checks to run”, written as instructions"]];
  items.forEach((it, i) => {
    const y = 1.1 + i * 0.93;
    card(s, 0.45, y, 4.6, 0.8);
    circleNum(s, i + 1, 0.62, y + 0.2, 0.4, H.coral);
    para(s, it[0], 1.18, y + 0.08, 3.8, 0.3, { size: 11.5, bold: true, color: H.tealDk });
    para(s, it[1], 1.18, y + 0.42, 3.8, 0.32, { size: 10, color: H.grey });
  });
  shot(s, "px_how.png", 5.35, 1.15, 4.15, 1007 / 350, "A 'How to prompt this' panel showing the prompt and the checks to run");
  para(s, "Each element: the prompt that built it, and the checks to run.", 5.3, 2.75, 4.25, 0.6, { size: 11.5, italic: true, color: H.tealDk });
}

/* =============== BREAKOUT =============== */
divider("PART 04 · BREAKOUT", "Your turn: explore a paper", "One paper, 3–4 elements, every one checked", "Breakout",
  "Post the exercise link in the chat before opening the rooms.");
{
  const s = pres.addSlide({ sectionTitle: "Breakout" });
  s.background = { color: H.white };
  s.addText("✨ Breakout Rooms! ✨", { x: 0.45, y: 0.35, w: 9.1, h: 0.7, fontSize: 30, bold: true, color: H.ink, align: "center", fontFace: "Arial", margin: 0, isTextBox: true });
  s.addImage({ path: A("breakout_illus.png"), x: 0.6, y: 1.25, w: 3.2, h: 3.2, altText: "Illustration of people working together online" });
  const blocks = [["25 min · on your own", ["Pick a paper you know well (open access), plus its data if public", "Starter prompt + your key finding + 3–4 section lines", "Download index.html and open it in your browser", "Check each element; go back and forth to fix"]],
                  ["10 min · as a group", ["Share your screen and show your explorer", "What did your checks catch?", "Would you send it to the people in your study as it is?"]]];
  blocks.forEach((b, i) => {
    const y = i === 0 ? 1.2 : 3.0;
    label(s, b[0], 4.2, y, 5);
    bullets(s, b[1], 4.2, y + 0.3, 5.3, i === 0 ? 1.45 : 1.05, { size: 12, gap: 4 });
  });
  card(s, 4.15, 4.3, 5.4, 0.6, { fill: H.goldLt, line: H.gold });
  para(s, EXER, 4.3, 4.36, 5.15, 0.48, { size: 9, bold: true, color: H.tealDk, valign: "middle" });
  s.addNotes("Post the exercise link in the chat. Reminders: published papers and public data only; video and audio are optional and happen in a separate chat; never paste an API key into the explorer page; Claude users make images in ChatGPT or Gemini.");
}
{
  const s = pres.addSlide({ sectionTitle: "Breakout" });
  s.background = { color: H.white };
  s.addText("✨ Questions & Presentations ✨", { x: 0.45, y: 0.45, w: 9.1, h: 0.7, fontSize: 28, bold: true, color: H.ink, align: "center", fontFace: "Arial", margin: 0, isTextBox: true });
  s.addImage({ path: A("qa_illus.png"), x: 2.75, y: 1.35, w: 4.5, h: 4.5 * 754 / 1020, altText: "Illustration of a presentation with charts" });
  s.addNotes("Ask 2–3 people to share their screen. Prompt: which element explained the paper best, and what did your checks catch?");
}

/* =============== ISSUES =============== */
divider("PART 05 · ISSUES & MITIGATIONS", "What goes wrong, and what helps", "Five issues, one at a time", "Issues");
issueSlide(1, "Hallucinations and mistakes",
  ["Confident wrong numbers, answer keys and definitions", "Invented references, links and co-authors", "Overclaiming: “had antibodies” becomes “were immune”"],
  "The model's first citation for the paper listed the wrong co-authors. Its check notes also claimed tests nobody had run.",
  ["Explain what you already know, so you can spot errors", "Learning something new? Tell the model to use only the paper, and check claims against it", "Ask it to list what it was unsure about", "Check element by element, not the page as a whole"],
  "The biggest one. The mitigation that matters most: explain papers you already know well.");
issueSlide(2, "Slop fatigue",
  ["Pages that look AI-made: gradients, emoji, generic “unlock the power of…” text", "Readers recognise the look and stop paying attention", "More elements is not more learning"],
  "Our first explorer had too many titles, labels and flourishes. We cut it back to plain headings and short text.",
  ["Ask for a light, minimal style that matches your existing materials", "Keep 3–4 elements that actually explain; cut the rest", "Edit the Markdown or Word text in your own voice, and hand it back", "Add something only you have: your data, your photos, your examples"],
  "Slop fatigue: people are tired of content that looks machine-made. Your voice and your choices are what make it worth reading.");
issueSlide(3, "Rubber-stamping (“meat proxying”)",
  ["The human becomes a pass-through: prompt in, page out, published unread", "Generating takes minutes; checking takes much longer", "Your name ends up on claims you never checked"],
  "Our 12-element explorer took far longer to check than to generate. Even the AI's own notes rubber-stamped checks that hadn't happened.",
  ["Pick 3–4 elements, so you have time to check them", "Budget more time for checking than for generating", "Keep a log: checks you ran, and what's still to check", "Only share what you would sign"],
  "Meat proxying: being the human relay for a machine's output. The cure is time and a log.");
issueSlide(4, "Library issues",
  ["Pages load code from CDNs: libraries can change, go offline, or (rarely) be compromised", "Version clashes break features without warning", "Chat previews often block libraries"],
  "Live R downloads R and the tidyverse into the browser: about a minute. The page said “R is ready” before the tidyverse had arrived, until we fixed it.",
  ["Ask for well-known libraries, pinned to exact versions", "Ask the model to list every library it used", "Download the file and test it in a normal browser", "For pages that must last, save copies of the libraries next to the page"],
  "Libraries are what make one-file pages powerful, and also the most common source of breakage.");
issueSlide(5, "Privacy limitations",
  ["A published page is public, and its source is readable: keys, data, everything", "Whatever you upload to a chat tool leaves your institution", "An API key pasted into a chat gives access to your account"],
  "We left household locations out of the data table. The ElevenLabs key was used only in a separate chat, never written into the page.",
  ["Only use published papers and public data", "Never put API keys or passwords in a page", "Aggregate data; drop identifying columns", "Rotate any key you've pasted into a chat"],
  "The safe zone is public material: published papers and public, de-identified data.");
{
  const s = content("Issues and mitigations at a glance", "Issues", "One-slide summary to leave up during questions.");
  const hdr = (t) => ({ text: t, options: { bold: true, color: H.white, fill: { color: H.teal }, fontSize: 11.5 } });
  const rows = [[hdr("Issue"), hdr("Main mitigation")],
    ["Hallucinations and mistakes", "Explain what you know; the paper as the only source; check element by element"],
    ["Slop fatigue", "Plain style, fewer elements, your own voice and material"],
    ["Rubber-stamping", "Time for checking; a log of checks ran and still to do"],
    ["Library issues", "Well-known libraries, exact versions, test the downloaded file"],
    ["Privacy limitations", "Public material only; no keys in pages; rotate keys; aggregate data"]];
  s.addTable(rows, { x: 0.45, y: 1.15, w: 9.1, colW: [2.9, 6.2], fontSize: 12, color: H.ink, fontFace: "Arial",
    border: { type: "solid", color: H.line, pt: 0.75 }, fill: { color: H.white }, rowH: 0.58, valign: "middle", margin: 0.1 });
}

/* =============== WRAP-UP =============== */
{
  const s = content("Publishing your explorer", "Wrap-up",
    "Start by downloading and opening the file. For a link: Netlify Drop is the fastest; GitHub Pages gives a permanent address. Chat share links are handy but often don't run live code or keep progress.");
  const opts = [["Open the downloaded file", "Your browser", "None", "Fine for testing and screen-sharing; only you can see it"],
                ["Netlify Drop", "app.netlify.com/drop", "Drag and drop the folder", "Public link; a free account keeps it online"],
                ["GitHub Pages", "pages.github.com", "Free GitHub account", "Permanent address; best with media files"]];
  opts.forEach((o, i) => {
    const x = 0.45 + i * 3.07;
    card(s, x, 1.15, 2.93, 3.1, { fill: i === 2 ? H.tealXlt : H.white, line: i === 2 ? H.tealLt : H.line });
    circleNum(s, i + 1, x + 0.2, 1.33, 0.42);
    para(s, o[0], x + 0.2, 1.9, 2.6, 0.5, { size: 14, bold: true, color: H.tealDk, font: "Century Schoolbook" });
    para(s, o[1], x + 0.2, 2.42, 2.6, 0.28, { size: 10, color: H.teal });
    label(s, "Effort", x + 0.2, 2.8, 2.5);
    para(s, o[2], x + 0.2, 3.05, 2.6, 0.3, { size: 11.5 });
    para(s, o[3], x + 0.2, 3.4, 2.6, 0.8, { size: 10.5, color: H.grey });
  });
  card(s, 0.45, 4.42, 9.1, 0.5, { fill: H.coralLt, line: H.coralLt });
  para(s, "A published page is public: anyone with the link can see it, including its source.", 0.65, 4.47, 8.8, 0.4, { size: 12, bold: true, color: "B0452E", valign: "middle" });
}
{
  const s = content("Three things to take away", "Wrap-up",
    "Close the loop on quality control: element-by-element checks, a log, and explaining what you know.");
  const tk = [["One page can explore a paper many ways", "Summary, visual abstract, charts, live code, simulations, quizzes, slides, audio and video"],
              ["Build from small prompt pieces", "A starter, your key finding and 3–4 section lines; audio and video in a separate agent chat"],
              ["You are the expert and the auditor", "Explain what you know, check every element, and share only what you'd sign"]];
  tk.forEach((t, i) => {
    const y = 1.2 + i * 1.2;
    circleNum(s, i + 1, 0.55, y + 0.12, 0.62, i === 2 ? H.coral : H.teal);
    para(s, t[0], 1.45, y + 0.05, 8, 0.4, { size: 18, bold: true, color: H.tealDk, font: "Century Schoolbook" });
    para(s, t[1], 1.45, y + 0.5, 8, 0.35, { size: 12, color: H.grey });
  });
}
{
  const s = content("Resources", "Wrap-up", "Share the links in the chat.");
  const res = [["Today's pages", [`Sample explorer: ${PAGE}`, `Exercise: ${EXER}`, `Element menu: ${MENU}`]],
               ["Tools", ["NotebookLM (audio, video, quizzes from your sources): notebooklm.google.com", "ElevenLabs (voices, dialogue, music): elevenlabs.io", "webR (R in the browser): docs.r-wasm.org/webr · Pyodide (Python): pyodide.org", "Libraries: cdnjs.com · jsdelivr.com · Netlify Drop: app.netlify.com/drop"]],
               ["Further reading", ["Learn Your Way: research.google/blog/learn-your-way-reimagining-textbooks-with-generative-ai", "The unreasonable effectiveness of HTML: claude.dev/blog/using-claude-code-the-unreasonable-effectiveness-of-html", "The paper: Nwosu et al., Nat Commun 12, 5851 (2021), doi.org/10.1038/s41467-021-25946-0"]]];
  let y = 1.0;
  res.forEach((r) => {
    label(s, r[0], 0.45, y, 4);
    bullets(s, r[1], 0.45, y + 0.28, 9.1, r[1].length * 0.27 + 0.05, { size: 10, gap: 3 });
    y += 0.4 + r[1].length * 0.28;
  });
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
