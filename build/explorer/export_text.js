// Write all text used on the paper explorer to one Markdown file (pandoc turns it into Word).
const fs = require("fs"), path = require("path");
const src = fs.readFileSync(path.join(__dirname, "core.js"), "utf8");
const grab = (name, end) => { const a = src.indexOf(`const ${name} = `), b = src.indexOf(end, a); return src.slice(a, b).replace(`const ${name}`, `global.${name}`); };
global.esc = s => s; global.$ = () => ({textContent: '""'});
eval(grab("T", "const t = ")); eval(grab("TAB2", "C.chart")); eval(grab("R_EX", "C.liver")); eval(grab("QUIZZES", "C.quiz")); eval(grab("TERMS", "C.quiz")); eval(grab("SLIDES", "const slideHTML"));
const E = T.en, assets = path.join(__dirname, "..", "..", "assets");
const L = [];
L.push(`# ${E.site}`, "", `*${E.site_sub}*`, "");
L.push(`## ${E.findings}`, "", "**SARS-CoV-2 antibody seroprevalence and associated risk factors in an urban district in Cameroon**", "",
  "Kene Nwosu, Joseph Fokam, Franck Wanda, Lucien Mama, Erol Orel, Nicolas Ray, Jeanine Meke, Armel Tassegning, Desire Takou, Eric Mimbe, Beat Stoll, Josselin Guillebert, Eric Comte, Olivia Keiser, Laura Ciaffi. *Nature Communications* 12, 5851 (2021). https://doi.org/10.1038/s41467-021-25946-0", "",
  "| Number | Label |", "|---|---|", `| 29% | ${E.s1} |`, `| 322× | ${E.s2} |`, `| 64% | ${E.s3} |`, `| 971 | ${E.s4} |`, "", E.f1, "", E.f2, "", E.f3, "");
L.push(`## ${E.abstract}`, "", "- Title: COVID-19 antibodies in Yaoundé, Cameroon. A door-to-door antibody survey in the Cité Verte health district, October–November 2020",
  "- Where: Cité Verte health district, Yaoundé. About 433,000 residents in 9 neighbourhoods", "- Who: 971 people in 180 households chosen at random. Aged 5 to 80, median age 26, 57% women",
  "- How: Finger-prick antibody test, done at home. Accuracy checked on 246 pre-pandemic samples", "- Main result: 29% had antibodies, a sign of past infection (95% CI 23.8–34.9%, adjusted for age, sex and test accuracy). About 126,000 of the district's 433,000 people",
  "- Compared with official counts: official case counts implied 0.09%; this survey found 29%; about 322× more infections than official counts showed, as few people were tested",
  "- Higher odds of antibodies: men vs women 1.6×; obesity (BMI > 30) 1.8×; household of 6+ 1.6×", "- Among people with antibodies: 64% had no symptoms; 9% sought health care",
  "- Footer: Antibodies show past infection, not protection. Most residents had still not been infected.", "");
L.push(`## ${E.chart}`, "", `Options: ${E.ch_age} / ${E.ch_sex} / ${E.ch_nb}; ${E.ch_crude} / ${E.ch_adj}.`, "", E.ch_note, "",
  "| Group | As tested (95% CI) | Adjusted (95% CI) |", "|---|---|---|");
const row = (g, v) => L.push(`| ${g} | ${v[0][0]} (${v[0][1]}–${v[0][2]}) | ${v[1][0]} (${v[1][1]}–${v[1][2]}) |`);
row("Overall", TAB2.overall); for (const k of ["age","sex","nb"]) for (const g in TAB2[k]) row(k === "sex" ? E[g] : g, TAB2[k][g]);
L.push("", `## ${E.liver}`, "", E.r_note, "");
["Count","By sex","Plot"].forEach((n, i) => L.push(`**${n}**`, "", "```r", R_EX[i], "```", ""));
L.push(E.r_next, "");
L.push(`## ${E.sim}`, "", E.sim_note, "", `Sliders: ${E.sim_obs} (31.3%); ${E.sim_se} (91.5%); ${E.sim_sp} (93.5%).`, "",
  `Results shown: ${E.sim_true}; ${E.sim_people}. With the paper's values: 29.2% and about 126,000 people.`, "");
L.push(`## ${E.quiz}`, "");
QUIZZES.forEach(z => { L.push(`### ${z.title}`, ""); z.qs.forEach((q, i) => {
  L.push(`${i+1}. ${q.q}`);
  if (q.type === "mcq") q.o.forEach((o, j) => L.push(`    - ${j === q.a ? "**" + o + "** (correct)" : o}`));
  if (q.type === "fill") L.push(`    - Accepted answers: ${q.accept.join(", ")}`);
  if (q.type === "match") q.keys.forEach(k => L.push(`    - ${TERMS.en[k][0]}: ${TERMS.en[k][1]}`));
  L.push(`    - Feedback: ${q.e}`); }); L.push(""); });
L.push(`## ${E.cards}`, "", "| Term | Definition |", "|---|---|"); Object.values(TERMS.en).forEach(([a,b]) => L.push(`| ${a} | ${b} |`)); L.push("");
L.push(`## ${E.slides}`, ""); SLIDES.en.forEach((s, i) => { L.push(`### Slide ${i+1}: ${s.h}`, ""); if (s.big) L.push(`**${s.big}**`, ""); (s.p||[]).forEach(p => L.push(p, "")); (s.li||[]).forEach(x => L.push(`- ${x}`)); L.push(""); });
L.push(`## ${E.video}: narration script`, ""); fs.readFileSync(path.join(assets, "explorer_video_en.txt"), "utf8").trim().split("\n").forEach((x, i) => L.push(`**Slide ${i+1}.** ${x}`, ""));
L.push(`## ${E.audio}: podcast script`, ""); fs.readFileSync(path.join(assets, "explorer_audio_en.txt"), "utf8").trim().split("\n").forEach(x => { const m = x.match(/^(\w+): (.*)$/); L.push(m ? `**${m[1]}:** ${m[2]}` : x, ""); });
L.push(`## ${E.source}`, "", "Nwosu, K., Fokam, J., Wanda, F., Mama, L., Orel, E., Ray, N., Meke, J., Tassegning, A., Takou, D., Mimbe, E., Stoll, B., Guillebert, J., Comte, E., Keiser, O., & Ciaffi, L. (2021). SARS-CoV-2 antibody seroprevalence and associated risk factors in an urban district in Cameroon. *Nature Communications*, 12, 5851. https://doi.org/10.1038/s41467-021-25946-0", "");
fs.writeFileSync(path.join(assets, "paper_explorer_text.md"), L.join("\n"));
console.log("wrote paper_explorer_text.md", L.length, "lines");
