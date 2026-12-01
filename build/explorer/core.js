"use strict";
/* Shared content and components for the three paper-explorer layouts.
   A shell places <div data-el="ID"></div> containers; mountAll() fills them. */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const CSV = JSON.parse($("d-csv").textContent);
const PAGE_URL = "https://kendavidn.github.io/uzh_webinar/paper_explorer.html";
const DOI_URL = "https://doi.org/10.1038/s41467-021-25946-0";
const LANG = "en";

/* ---------------- text ---------------- */
const T = {
en:{
 site:"Paper explorer: COVID-19 antibodies in Yaoundé", site_sub:"Key findings from a 2020 door-to-door survey · Nwosu et al., Nature Communications, 2021",
 tab_explore:"Explore", tab_learn:"Learn", tab_media:"Watch & listen", tab_slides:"Slides", tab_data:"Data",
 findings:"Paper summary", abstract:"Visual abstract", chart:"Interactive charts", liver:"Live R code", sim:"Interactive simulation",
 quiz:"Quiz", cards:"Flashcards", video:"Video", audio:"Audio", slides:"Slides", data:"Data", source:"Source",
 s1:"had antibodies to the COVID-19 virus", s2:"times more infections than official case counts implied", s3:"of people with antibodies had no symptoms", s4:"people tested in 180 households",
 f1:"In October and November 2020, a team visited 180 randomly chosen households in the Cité Verte health district of Yaoundé, Cameroon, and tested 971 people for antibodies to the COVID-19 virus.",
 f2:"About 29% had antibodies, meaning they had been infected at some point. That is roughly 322 times the rate implied by the country's official case counts at the time, most likely because few people were tested.",
 f3:"Most people with antibodies (64%) said they had no symptoms. Men, people with obesity and people living in large households were more likely to have antibodies.",
 va_who:"Who", va_who1:"971 people", va_who2:"180 households", va_who3:"Yaoundé, Oct–Nov 2020",
 va_how:"How", va_how1:"Finger-prick", va_how2:"antibody test", va_how3:"at home",
 va_what:"Found", va_what1:"had antibodies", va_what2:"× official counts",
 dl_svg:"Download SVG", dl_png:"Download PNG",
 ch_age:"Age", ch_sex:"Sex", ch_nb:"Neighbourhood", ch_crude:"As tested", ch_adj:"Adjusted", ch_x:"% with antibodies", ch_note:"Adjusted = reweighted to the city's age and sex mix and corrected for test accuracy. Lines show 95% confidence intervals. Source: Table 2 of the paper.",
 female:"Female", male:"Male", overall:"Overall",
 advanced:"Advanced",
 r_note:"This code runs in your browser with webR, a version of R built for web pages. You don't need R installed, but you need internet access when the page opens: it downloads R and the tidyverse, which takes about a minute. After that, everything runs on your own computer. The survey data are loaded as df. Edit the code and press Run.",
 r_next:"In the survey, 31% of people tested positive (the Count example above). But the test makes mistakes, so this is not quite the share who were really infected. The next section uses R to correct for that.",
 r_ex1:"Count", r_ex2:"By sex", r_ex3:"Plot", run:"▶ Run", reset:"Reset",
 st_idle:"Starting R…", st_start:"Starting R…", st_pkgs:"Loading the tidyverse…", st_inst:"Installing packages…", st_tidy_err:"The tidyverse could not load", st_ready:"R and the tidyverse are ready", st_run:"Running…", st_err:"R could not start",
 sim_note:"The test misses some infections (its sensitivity) and wrongly flags some people who were never infected (its specificity). The code below uses a standard formula to turn the share who tested positive into an estimate of the share who were really infected, and of how many people that is in the district. Move a slider and the code is rewritten and rerun.",
 sim_obs:"Tested positive (after age–sex reweighting)", sim_se:"Sensitivity: positives the test catches", sim_sp:"Specificity: negatives the test gets right",
 sim_true:"estimated share infected", sim_people:"estimated people infected in the district", sim_paper:"Paper's values",
 q_check:"Check", q_next:"Next", q_prev:"Back", q_reset:"Start over", q_done:"{s} of {n} correct", q_right:"Correct.", q_wrong:"Not quite.", q_type:"Your answer", q_drag:"Drag the definitions so each sits next to its term.", q_of:"Question {i} of {n}",
 fc_flip:"Flip", fc_know:"I know this", fc_again:"Still learning", fc_card:"Card {i} of {n}", fc_hint:"Click to flip", fc_known:"Known", fc_prog:"{k} of {n} learned", fc_csv:"Download CSV", fc_reset:"Start over",
 sl_prev:"Previous", sl_next:"Next", sl_pdf:"Download PDF",
 tr:"Transcript", d_dl:"Download CSV (filtered rows)", d_clear:"Clear filters", d_rows:"{a} of {b} rows",
 src_qr_page:"This page", src_qr_paper:"The paper", copy:"Copy", copied:"Copied"
}};
const t = (k, v) => { let s = (T[LANG] && T[LANG][k]) ?? T.en[k] ?? k; if (v) for (const a in v) s = s.replace("{"+a+"}", v[a]); return s; };
const num = (x, d=1) => { const s = x.toFixed(d); return LANG === "fr" ? s.replace(".", ",") : s; };

/* ---------------- how each feature was built ---------------- */
const STARTER = `I want to create a paper explorer for a lay audience of the attached paper, with a focus on [FINDING].

Make it a single web page, as one index.html file I can download. Don't try to deploy it.

Also give me all the text used on the page as a well-formatted Markdown file and a Word document, so I can make edits if needed and hand them back to you.

Style should be elegant, light mode and minimalist, with sections arranged nicely.

Here are the sections:`;
const HOW = {
 findings:{p:STARTER+`\n\n- A paper summary with the title and authors, 3–4 headline numbers or findings (nicely formatted) and a short summary.`, c:["Trace every number to the paper.", "Look for overclaiming, e.g. “had antibodies”, not “were immune”."]},
 abstract:{p:`- A graphical abstract: one elegant, detailed graphic the size of a slide (16:9), drawn as SVG, that summarises the study.`, c:["Check each label and number against the paper.", "To edit it further, download it, convert it to PowerPoint shapes, make your changes, then upload it again, as we showed in session 1."]},
 chart:{p:`- Interactive chart(s) of [TABLE OR FIGURE], where readers can [SWITCH BETWEEN GROUPS / CHANGE A SETTING].`, c:["Check at least one value in each chart against the source table or figure."]},
 liver:{p:`- An editable box that runs R code on the study data (also attached) in the browser using webR (or Python with Pyodide), with the tidyverse loaded and a few starter examples, including a ggplot2 plot.`, c:["Run the main examples and check the results make sense (here: 302 of 971 positive).", "If you can, compare with R on your computer.", "Type an error on purpose: it should show without freezing the page."]},
 sim:{p:`- An interactive simulation of how [RESULT] changes when [INPUT OR ASSUMPTION] changes. The sliders should change R (or Python) code that runs live and is shown in an editable box.`, c:["Set the sliders to the paper's values: you should get the paper's result (here: 29.2% and about 126,000 people)."]},
 quiz:{p:`- A sequence of 3 short quizzes with mixed question types (multiple choice, fill in the blank, matching), with a progress tracker on the side, saving progress to the browser.`, c:["Check every answer key against the paper.", "Reload halfway through: progress should be kept."]},
 cards:{p:`- At least 10 flashcards of the key terms, shown one at a time on a large card that flips to show the definition, with "I know this" and "Still learning" buttons, arrows to move between cards, a progress indicator, progress saved to the browser and a CSV download.`, c:["Check each definition matches how the paper uses the term."]},
 video:{n:"In a new chat with an agent that can run code (e.g. Claude or ChatGPT), with the paper attached:", p:`Create a 2-minute overview video of the main findings of the attached paper, for a lay audience. Make about 10 simple slides, write a short narration for each, and voice it with ElevenLabs.
ElevenLabs API key: YOUR_ELEVENLABS_KEY
Combine the slides and narration into one MP4 with captions, and give me the MP4 and the script to download.`,
   n2:"Upload the MP4 to YouTube (unlisted) or Google Drive, then in the explorer chat:", p2:`Add this video to the page: [LINK]`,
   c:["Watch it all the way through and make sure everything is accurate."]},
 audio:{n:"In a new chat with an agent that can run code, with the paper attached:", p:`Create a 2-minute podcast-style conversation between two hosts about the main findings of the attached paper, for a lay audience. Voice it with ElevenLabs text-to-dialogue, using two voices, with short intro and outro music.
ElevenLabs API key: YOUR_ELEVENLABS_KEY
Also make a simple video version with captions. Give me the MP3, the MP4 and the transcript to download.`,
   n2:"Upload the files to YouTube or Google Drive, then in the explorer chat:", p2:`Add this podcast to the page, with an audio player, the captioned video and the transcript: [LINKS]`,
   c:["Listen all the way through and make sure everything is accurate."]},
 slides:{p:`- A slide deck (about 10 slides) walking through the paper, built from scratch, with a PDF download.`, c:["Check every number against the paper.", "Try Download PDF in your browser."]},
 data:{p:`- A data tab with the study data as a searchable, sortable table and a download button.`, c:["Check the row count matches the paper (here: 971 people, 302 positive).", "Leave out anything that could identify people, such as household locations."]},
 source:{p:`- A "cite this paper" box (APA and BibTeX) and a QR code linking to the paper: [PAPER URL].`, c:["Compare the citation with PubMed.", "Scan the QR codes with a phone."]}
};

/* ---------------- feature shell: title + ⋯ + info ---------------- */
function infoHTML(id){
  const h = HOW[id];
  const box = txt => `<div class="pbox"><button class="copy" type="button">Copy</button><pre>${esc(txt)}</pre></div>`;
  return (h.n ? `<p>${esc(h.n)}</p>` : "") + `<b>Prompt</b>${box(h.p)}`
    + (h.p2 ? `<p>${esc(h.n2)}</p>${box(h.p2)}` : "") + `<b>Checks we ran</b> <span class="cnote">(you may want to run similar checks on yours)</span><ul>${h.c.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
}
// features are numbered in page order; video and audio are flagged as advanced
const ELNUM = {}, ADV = new Set(["video", "audio"]);
const advTag = id => ADV.has(id) ? `<span class="adv" data-t="advanced"></span>` : "";
function frame(box){
  const id = box.dataset.el; ELNUM[id] = Object.keys(ELNUM).length + 1;
  box.classList.add("el"); box.id = "el-" + id;
  box.innerHTML = `<h2><span class="num">${ELNUM[id]}</span><span data-t="${id}"></span>${advTag(id)}</h2><button class="dots" aria-expanded="false">··· How to prompt this</button><div class="info" hidden>${infoHTML(id)}</div><div class="body"></div>`;
  const b = box.querySelector(".dots"), info = box.querySelector(".info");
  b.onclick = () => { info.hidden = !info.hidden; b.setAttribute("aria-expanded", !info.hidden); };
  info.querySelectorAll(".copy").forEach(c => c.onclick = () => copyText(c.nextElementSibling.textContent, c));
  return box.querySelector(".body");
}

/* ---------------- helpers ---------------- */
async function copyText(txt, btn){
  let ok = false;
  try { await navigator.clipboard.writeText(txt); ok = true; }
  catch(e){ const ta = document.createElement("textarea"); ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); try { ok = document.execCommand("copy"); } catch(_){} ta.remove(); }
  btn.textContent = ok ? "Copied" : "Select and copy"; btn.classList.toggle("done", ok);
  setTimeout(() => { btn.textContent = "Copy"; btn.classList.remove("done"); }, 1600);
}
function download(name, blob){ const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href); a.remove();}, 800); }
function store(k, v){ try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch(e){ return null; } }
const libMissing = (el, name) => { el.innerHTML = `<p class="muted small">The ${name} library didn't load. Open this file in a normal browser (not a chat preview) and check your connection.</p>`; };
function seg(items, cur, on){ const d = document.createElement("div"); d.className = "seg";
  items.forEach(([k, label]) => { const b = document.createElement("button"); b.textContent = label; b.setAttribute("aria-pressed", k === cur); b.onclick = () => { [...d.children].forEach(x => x.setAttribute("aria-pressed", x === b)); on(k); }; d.appendChild(b); }); return d; }

/* ---------------- components ---------------- */
const C = {};
C.findings = body => {
  body.innerHTML = `<div class="findings"><div class="pcite"><a href="${DOI_URL}" target="_blank">SARS-CoV-2 antibody seroprevalence and associated risk factors in an urban district in Cameroon</a>
    <div>Kene Nwosu, Joseph Fokam, Franck Wanda, Lucien Mama, Erol Orel, Nicolas Ray, Jeanine Meke, Armel Tassegning, Desire Takou, Eric Mimbe, Beat Stoll, Josselin Guillebert, Eric Comte, Olivia Keiser, Laura Ciaffi</div>
    <div><i>Nature Communications</i> 12, 5851 (2021)</div></div><div class="stats">
    <div class="stat"><b>29%</b><span data-t="s1"></span></div><div class="stat"><b>322×</b><span data-t="s2"></span></div>
    <div class="stat"><b>64%</b><span data-t="s3"></span></div><div class="stat"><b>971</b><span data-t="s4"></span></div></div>
    <p data-t="f1"></p><p data-t="f2"></p><p data-t="f3"></p></div>`;
};

C.abstract = body => {
  // 16:9, slide-sized (1600×900)
  const W = 1600, H = 900, A = "#0b6e99", AS = "#e6f2f8", R = "#d9644a", INK = "#102a43", MUT = "#52606d", FT = "#7b8794", LN = "#e4e7eb", BG = "#f8fafc";
  const tx = (x, y, str, o={}) => `<text x="${x}" y="${y}" font-size="${o.s||18}" font-weight="${o.w||400}" fill="${o.c||INK}" text-anchor="${o.a||"start"}"${o.ls?` letter-spacing="${o.ls}"`:""}>${esc(str)}</text>`;
  const box = (x, y, w, h, fill=BG) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${fill}" stroke="${LN}" stroke-width="2"/>`;
  const label = (x, y, str, c=A) => tx(x, y, str.toUpperCase(), {s:15, w:700, c, ls:"1.5"});
  const person = (x, y, c, k=1) => `<g fill="${c}"><circle cx="${x}" cy="${y}" r="${5*k}"/><path d="M${x-8*k} ${y+20*k} v-4 a${8*k} ${8*k} 0 0 1 ${16*k} 0 v4 z"/></g>`;
  const house = (x, y, k) => `<path d="M${x} ${y+18} L${x+26} ${y} L${x+52} ${y+18} V${y+50} H${x} Z" fill="#fff" stroke="#9fb3c8" stroke-width="2.5"/>`
    + Array.from({length:3}, (_,i) => `<circle cx="${x+13+i*13}" cy="${y+35}" r="5" fill="${i<k?A:"#cbd2d9"}"/>`).join("");

  // header
  let g = tx(48, 74, "COVID-19 antibodies in Yaoundé, Cameroon", {s:42, w:700})
    + tx(48, 112, "A door-to-door antibody survey in the Cité Verte health district, October–November 2020", {s:20, c:MUT})
    + tx(W-48, 70, "Nwosu et al. 2021", {s:18, w:600, c:INK, a:"end"}) + tx(W-48, 98, "Nature Communications 12, 5851", {s:16, c:FT, a:"end"})
    + `<line x1="48" y1="140" x2="${W-48}" y2="140" stroke="${LN}" stroke-width="2"/>`;

  // row 1: where / who / how
  const P = [48, 557, 1066], pw = 486, py = 166, ph = 236;
  const where = (x) => { const mx = x+28, my = py+58;
    return `<rect x="${mx}" y="${my}" width="150" height="104" rx="10" fill="#fff" stroke="#9fb3c8" stroke-width="2"/>`
      + `<path d="M${mx+8} ${my+30} C${mx+50} ${my+20} ${mx+90} ${my+50} ${mx+142} ${my+38} M${mx+20} ${my+96} C${mx+40} ${my+60} ${mx+70} ${my+70} ${mx+90} ${my+8} M${mx+100} ${my+98} L${mx+130} ${my+60}" stroke="#d9e2ec" stroke-width="5" fill="none" stroke-linecap="round"/>`
      + `<path d="M${mx+20} ${my+12} h40 v28 h-40z M${mx+96} ${my+56} h40 v32 h-40z" fill="${AS}"/>`
      + `<path d="M${mx+75} ${my+72} c-12 -14 -18 -22 -18 -30 a18 18 0 0 1 36 0 c0 8 -6 16 -18 30z" fill="${R}"/><circle cx="${mx+75}" cy="${my+42}" r="6.5" fill="#fff"/>`
      + tx(x+200, py+92, "Cité Verte", {s:26, w:700}) + tx(x+200, py+120, "health district,", {s:18, c:MUT}) + tx(x+200, py+144, "Yaoundé", {s:18, c:MUT}); };
  const who = (x) => [[0,1],[1,0],[2,2],[3,0],[4,1],[5,0]].map(([i,k]) => house(x+28+(i%3)*64, py+50+Math.floor(i/3)*62, k)).join("")
      + tx(x+236, py+92, "971 people", {s:26, w:700}) + tx(x+236, py+120, "in 180 households", {s:18, c:MUT}) + tx(x+236, py+144, "chosen at random", {s:18, c:MUT});
  const how = (x) => { const cx = x+28, cy = py+60;
    return `<path d="M${cx+22} ${cy+6} c0 0 -22 30 -22 44 a22 22 0 0 0 44 0 c0 -14 -22 -44 -22 -44z" fill="#d64545"/>`
      + `<rect x="${cx+62}" y="${cy+8}" width="124" height="80" rx="12" fill="#fff" stroke="#9fb3c8" stroke-width="2.5"/><rect x="${cx+82}" y="${cy+26}" width="58" height="44" rx="6" fill="#f0f4f8" stroke="#d9e2ec"/>`
      + `<line x1="${cx+100}" y1="${cy+30}" x2="${cx+100}" y2="${cy+66}" stroke="${A}" stroke-width="4"/><line x1="${cx+122}" y1="${cy+30}" x2="${cx+122}" y2="${cy+66}" stroke="#d64545" stroke-width="4"/><circle cx="${cx+162}" cy="${cy+48}" r="8" fill="#f0f4f8" stroke="#d9e2ec"/>`
      + tx(x+236, py+92, "Finger-prick", {s:26, w:700}) + tx(x+236, py+120, "antibody test,", {s:18, c:MUT}) + tx(x+236, py+144, "done at home", {s:18, c:MUT}); };
  const foot = ["About 433,000 residents in 9 neighbourhoods", "Aged 5 to 80 · median age 26 · 57% women", "Accuracy checked on 246 pre-pandemic samples"];
  [["Where", where], ["Who", who], ["How", how]].forEach(([l, f], i) => { const x = P[i];
    g += box(x, py, pw, ph) + label(x+28, py+38, l) + f(x) + `<line x1="${x+28}" y1="${py+178}" x2="${x+pw-28}" y2="${py+178}" stroke="${LN}"/>` + tx(x+28, py+210, foot[i], {s:16, c:MUT});
    if (i < 2) g += `<path d="M${x+pw+5} ${py+ph/2} l12 0 m-6 -7 l7 7 l-7 7" stroke="#9fb3c8" stroke-width="2.5" fill="none"/>`; });

  // row 2a: main result
  const ry = 428, rh = 380;
  g += box(48, ry, 640, rh, "#fff") + label(76, ry+40, "Main result");
  for (let i = 0; i < 100; i++) g += person(92 + (i%10)*30, ry+76 + Math.floor(i/10)*29, i < 29 ? A : "#d3dce6", 0.95);
  g += tx(410, ry+178, "29%", {s:112, w:700, c:A}) + tx(414, ry+214, "had antibodies, a sign", {s:20}) + tx(414, ry+240, "of past infection", {s:20})
    + tx(414, ry+272, "95% CI 23.8–34.9%, adjusted", {s:15, c:FT}) + tx(414, ry+292, "for age, sex and test accuracy", {s:15, c:FT})
    + `<line x1="414" y1="${ry+314}" x2="664" y2="${ry+314}" stroke="${LN}"/>` + tx(414, ry+346, "≈ 126,000 people", {s:22, w:700}) + tx(414, ry+368, "of the district's 433,000", {s:15, c:MUT});

  // row 2b: official counts
  const mx = 712, mw = 440, bx = mx+28, bw = mw-56, sc = (bw-70) / 29;
  g += box(mx, ry, mw, rh) + label(mx+28, ry+40, "Compared with official counts")
    + tx(bx, ry+88, "Official case counts implied", {s:17, c:MUT}) + `<rect x="${bx}" y="${ry+100}" width="4" height="28" rx="1" fill="#9aa5b1"/>` + tx(bx+14, ry+121, "0.09%", {s:18, w:700, c:MUT})
    + tx(bx, ry+166, "This survey found", {s:17, c:MUT}) + `<rect x="${bx}" y="${ry+178}" width="${29*sc}" height="28" rx="4" fill="${A}"/>` + tx(bx+29*sc+10, ry+199, "29%", {s:18, w:700, c:A})
    + `<line x1="${bx}" y1="${ry+238}" x2="${mx+mw-28}" y2="${ry+238}" stroke="${LN}"/>`
    + tx(bx, ry+306, "≈ 322×", {s:68, w:700, c:A}) + tx(bx, ry+340, "more infections than official", {s:18, c:MUT}) + tx(bx, ry+364, "counts showed, as few people were tested", {s:18, c:MUT});

  // row 2c: risk factors + symptoms
  const fx = 1176, fw = W-48-fx, ax = fx+190, aw = fw-250, orx = v => ax + (Math.log(v) / Math.log(2)) * aw;
  g += box(fx, ry, fw, rh) + label(fx+28, ry+40, "Higher odds of antibodies")
    + `<line x1="${orx(1)}" y1="${ry+60}" x2="${orx(1)}" y2="${ry+192}" stroke="#bcccdc" stroke-dasharray="4 4"/>` + tx(orx(1), ry+210, "1×", {s:13, c:FT, a:"middle"}) + tx(orx(2), ry+210, "2×", {s:13, c:FT, a:"middle"});
  [["Men vs women", 1.6], ["Obesity (BMI > 30)", 1.8], ["Household of 6+", 1.6]].forEach(([l, v], i) => { const y = ry+82 + i*42;
    g += tx(fx+28, y+6, l, {s:16}) + `<line x1="${orx(1)}" y1="${y}" x2="${orx(v)}" y2="${y}" stroke="${R}" stroke-width="3"/><circle cx="${orx(v)}" cy="${y}" r="8" fill="${R}"/>` + tx(orx(v)+14, y+6, v + "×", {s:16, w:700, c:R}); });
  g += `<line x1="${fx+28}" y1="${ry+238}" x2="${fx+fw-28}" y2="${ry+238}" stroke="${LN}"/>`
    + tx(fx+28, ry+300, "64%", {s:50, w:700, c:INK}) + tx(fx+28, ry+328, "had no symptoms", {s:16, c:MUT})
    + tx(fx+200, ry+300, "9%", {s:50, w:700, c:INK}) + tx(fx+200, ry+328, "sought health care", {s:16, c:MUT})
    + tx(fx+28, ry+358, "among people with antibodies", {s:14, c:FT});

  // footer
  g += `<line x1="48" y1="836" x2="${W-48}" y2="836" stroke="${LN}" stroke-width="2"/>`
    + tx(48, 870, "Antibodies show past infection, not protection. Most residents had still not been infected.", {s:17, c:MUT})
    + tx(W-48, 870, "doi.org/10.1038/s41467-021-25946-0", {s:16, c:FT, a:"end"});

  body.innerHTML = `<svg class="vabs" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif" role="img" aria-label="Visual abstract"><rect width="${W}" height="${H}" fill="#fff"/>${g}</svg>
    <div class="row"><button class="btn" data-t="dl_svg"></button><button class="btn" data-t="dl_png"></button></div>`;
  const svgStr = () => new XMLSerializer().serializeToString(body.querySelector("svg"));
  const [bs, bp] = body.querySelectorAll(".row .btn");
  bs.onclick = () => download("visual_abstract.svg", new Blob([svgStr()], {type:"image/svg+xml"}));
  bp.onclick = () => { const img = new Image(); img.onload = () => { const c = document.createElement("canvas"); c.width = 1920; c.height = 1080; c.getContext("2d").drawImage(img,0,0,1920,1080); c.toBlob(b => download("visual_abstract.png", b)); };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgStr()); };
};

const TAB2 = { // crude [est, lo, hi], adjusted [est, lo, hi] — Table 2 of the paper
 age:{"5–14":[[28.6,22.2,36.0],[26.1,17.6,35.6]],"15–29":[[30.2,25.3,35.5],[28.5,21.7,35.9]],"30–44":[[32.5,26.4,39.4],[30.8,22.3,40.4]],"45–64":[[33.3,26.4,41.1],[32.5,23.4,42.6]],"65+":[[37.5,23.1,54.6],[38.7,20.6,59.9]]},
 sex:{female:[[28.1,23.7,32.8],[25.3,19.0,32.2]],male:[[35.1,30.3,40.1],[33.1,26.4,40.5]]},
 nb:{"Cité Verte":[[22.2,13.2,34.9],[18.4,6.9,33.8]],"Briqueterie":[[34.9,25.9,45.2],[32.0,21.4,44.2]],"Carriere":[[30.5,23.6,38.4],[29.0,19.7,39.5]],"Ekoudou":[[34.2,26.7,42.6],[33.3,24.0,44.0]],"Messa":[[35.4,18.0,57.9],[34.4,12.9,62.4]],"Mokolo":[[28.1,18.1,40.9],[26.3,12.6,44.1]],"Nkomkana":[[24.0,13.7,38.6],[19.3,6.6,37.5]],"Tsinga":[[34.6,26.8,43.3],[33.9,23.5,45.7]],"Tsinga Oliga":[[32.8,17.3,53.2],[30.6,11.6,56.1]]},
 overall:[[31.1,27.8,34.6],[29.2,23.8,34.9]]
};
C.chart = body => {
  let G = "age", E = 1, ch = null;
  body.innerHTML = `<div class="row ctl"></div><div class="chart"></div><p class="small muted" data-t="ch_note"></p>`;
  const ctl = body.querySelector(".ctl"), box = body.querySelector(".chart");
  const controls = () => { ctl.innerHTML = "";
    ctl.appendChild(seg([["age",t("ch_age")],["sex",t("ch_sex")],["nb",t("ch_nb")]], G, k => { G = k; draw(); }));
    ctl.appendChild(seg([[0,t("ch_crude")],[1,t("ch_adj")]], E, k => { E = k; draw(); })); };
  const draw = () => {
    if (!window.echarts) return libMissing(box, "ECharts");
    if (!ch){ if (!box.clientWidth) return; ch = echarts.init(box); new ResizeObserver(() => ch.resize()).observe(box); }
    const src = TAB2[G], keys = Object.keys(src).reverse();
    const lab = k => G === "sex" ? t(k) : k, v = keys.map(k => src[k][E]), ov = TAB2.overall[E][0];
    ch.setOption({ animationDuration:400, grid:{left:8, right:30, top:30, bottom:40, containLabel:true},
      tooltip:{trigger:"item", formatter: p => p.seriesIndex ? "" : `<b>${esc(lab(keys[p.dataIndex]))}</b><br>${num(v[p.dataIndex][0])}% (95% CI ${num(v[p.dataIndex][1])}–${num(v[p.dataIndex][2])})`},
      xAxis:{type:"value", min:0, max:65, name:t("ch_x"), nameLocation:"middle", nameGap:28, axisLabel:{formatter:"{value}%"}, splitLine:{lineStyle:{color:"#eef1f4"}}},
      yAxis:{type:"category", data:keys.map(lab), axisTick:{show:false}, axisLine:{lineStyle:{color:"#cbd2d9"}}, axisLabel:{color:"#1f2933", fontSize:13}},
      series:[{type:"bar", data:v.map(d=>d[0]), barWidth:"55%", itemStyle:{color:"#0b6e99", borderRadius:[0,4,4,0]},
          label:{show:true, position:"insideLeft", color:"#fff", fontWeight:600, formatter:p=>num(p.value)+"%"},
          markLine:{symbol:"none", silent:true, lineStyle:{color:"#102a43", type:"dashed"}, label:{formatter:`${t("overall")} ${num(ov)}%`, color:"#102a43"}, data:[{xAxis:ov}]}},
        {type:"custom", silent:true, data:v.map((d,i)=>[i,d[1],d[2]]), z:10, renderItem:(p, api) => {
          const y = api.coord([0, api.value(0)])[1], a = api.coord([api.value(1), 0])[0], b = api.coord([api.value(2), 0])[0], s = {stroke:"#102a43", lineWidth:1.5};
          return {type:"group", children:[{type:"line", shape:{x1:a,y1:y,x2:b,y2:y}, style:s},{type:"line", shape:{x1:a,y1:y-5,x2:a,y2:y+5}, style:s},{type:"line", shape:{x1:b,y1:y-5,x2:b,y2:y+5}, style:s}]}; }}]}, true);
  };
  new ResizeObserver(() => { if (!ch) draw(); }).observe(box);
  controls(); draw();
  return {lang: () => { controls(); draw(); }};
};

/* ---------- webR (shared) ---------- */
const R = {webR:null, ready:null, busy:false, pkgs:new Set(), status:[]};
function rStatus(k, cls){ R.st = [k, cls]; R.status.forEach(f => f(k, cls)); }
// R starts when the page opens: base R first (the simulation only needs that), then the tidyverse.
function idleStatus(){ return R.tidyOk ? ["st_ready", "ok"] : R.tidyErr ? ["st_tidy_err", ""] : ["st_pkgs", "busy"]; }
function startR(){
  if (R.ready) return R.ready;
  R.ready = (async () => {
    rStatus("st_start", "busy");
    const { WebR } = await import("https://webr.r-wasm.org/v0.5.4/webr.mjs");
    R.webR = new WebR(); await R.webR.init();
    await R.webR.FS.writeFile("/home/web_user/survey.csv", new TextEncoder().encode(CSV));
    await R.webR.evalRVoid('df <- read.csv("/home/web_user/survey.csv")');
  })();
  R.tidy = R.ready.then(async () => {
    rStatus("st_pkgs", "busy");
    await R.webR.installPackages(["tidyverse"], {quiet:true});
    await R.webR.evalRVoid("suppressPackageStartupMessages(library(tidyverse))");
    R.pkgs.add("tidyverse"); R.tidyOk = true;
  }).catch(e => { R.tidyErr = true; throw e; }).finally(() => { if (!R.running) rStatus(...idleStatus()); });
  R.ready.catch(() => { R.ready = null; rStatus("st_err", ""); });
  R.tidy.catch(() => {});
  return R.ready;
}
async function execR(code){
  await startR();
  const need = [...code.matchAll(/library\(\s*["']?([A-Za-z0-9.]+)["']?\s*\)/g)].map(m=>m[1]).filter(p => !["stats","graphics","utils","grDevices","base"].includes(p));
  if (need.length) await R.tidy.catch(() => {});
  const more = need.filter(p => !R.pkgs.has(p));
  if (more.length){ rStatus("st_inst", "busy"); await R.webR.installPackages(more, {quiet:true}); more.forEach(p => R.pkgs.add(p));
    for (const p of more) await R.webR.evalRVoid(`suppressPackageStartupMessages(library(${p}))`); }
  R.running = true; rStatus("st_run", "busy");
  const sh = await new R.webR.Shelter();
  try { const r = await sh.captureR(code, {withAutoprint:true, captureStreams:true, captureConditions:false, captureGraphics:{width:640, height:400}}); return r; }
  finally { await sh.purge(); R.running = false; rStatus(...idleStatus()); }
}
function showR(out, res){
  out.innerHTML = "";
  res.output.forEach(o => { const p = document.createElement("pre"); p.textContent = o.data; if (o.type === "stderr") p.className = "err"; out.appendChild(p); });
  (res.images || []).forEach(img => { const c = document.createElement("canvas"); c.width = img.width; c.height = img.height; c.getContext("2d").drawImage(img,0,0); out.appendChild(c); });
  if (!out.children.length) out.innerHTML = "<pre class='muted'>(no output)</pre>";
}
function showErr(out, e){ out.innerHTML = ""; const p = document.createElement("pre"); p.className = "err"; p.textContent = "Error: " + (e.message || e); out.appendChild(p); }
function statusEl(){ const s = document.createElement("span"); s.className = "status"; s.innerHTML = `<span class="dot"></span><span></span>`;
  const f = (k, cls) => { s.firstChild.className = "dot" + (cls ? " " + cls : ""); s.lastChild.dataset.t = k; s.lastChild.textContent = t(k); };
  R.status.push(f); f(...(R.st || ["st_idle", ""])); return s; }
function keys(ta, run){ ta.addEventListener("keydown", e => {
  if ((e.metaKey || e.ctrlKey) && e.key === "Enter"){ e.preventDefault(); run(); }
  if (e.key === "Tab" && !e.shiftKey){ e.preventDefault(); const s = ta.selectionStart; ta.setRangeText("  ", s, ta.selectionEnd, "end"); } }); }

/* code editor: highlighted layer under a transparent textarea, with line numbers */
function hlR(src){
  const re = /(#[^\n]*)|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?)|(\b\d+(?:\.\d+)?\b)|\b(function|if|else|for|in|while|return|TRUE|FALSE|NULL|NA|NA_real_|Inf|library)\b|(<-|\|>|%>%|==|!=|<=|>=)|([A-Za-z_.][\w.]*)(?=\()/g;
  let out = "", last = 0, m;
  while ((m = re.exec(src))){ out += esc(src.slice(last, m.index));
    out += `<span class="t${m[1]?"c":m[2]?"s":m[3]?"n":m[4]?"k":m[5]?"o":"f"}">${esc(m[0])}</span>`; last = re.lastIndex; }
  return out + esc(src.slice(last)) + "\n";
}
function editor(ta){
  const ed = document.createElement("div"); ed.className = "ed";
  ed.innerHTML = `<div class="gut" aria-hidden="true"></div><div class="edin"><pre class="hl" aria-hidden="true"></pre></div>`;
  ta.replaceWith(ed); ed.querySelector(".edin").appendChild(ta);
  const g = ed.querySelector(".gut"), hl = ed.querySelector(".hl");
  const upd = () => { hl.innerHTML = hlR(ta.value); g.textContent = ta.value.split("\n").map((_, i) => i + 1).join("\n"); };
  ta.addEventListener("input", upd); ta.addEventListener("scroll", () => { hl.scrollLeft = ta.scrollLeft; });
  upd(); return v => { ta.value = v; upd(); };
}

const R_EX = [
`library(tidyverse)

# How many people had antibodies (IgG)?
df |>
  count(igg_result) |>
  mutate(percent = round(100 * n / sum(n), 1))`,
`library(tidyverse)

# Share with antibodies, by sex
df |>
  group_by(sex) |>
  summarise(people = n(),
            percent_positive = round(100 * mean(igg_result == "Positive"), 1))`,
`library(tidyverse)

# Share with antibodies, by age group
df |>
  mutate(age_group = cut(age_years, c(0, 14, 29, 44, 64, Inf),
                         labels = c("5-14", "15-29", "30-44", "45-64", "65+"))) |>
  group_by(age_group) |>
  summarise(percent = 100 * mean(igg_result == "Positive")) |>
  ggplot(aes(age_group, percent)) +
  geom_col(fill = "#0b6e99") +
  labs(x = "Age group", y = "% with antibodies") +
  theme_minimal(base_size = 14)`];
C.liver = body => {
  let ex = 0;
  body.innerHTML = `<p class="small muted" data-t="r_note"></p>
    <div class="cell"><div class="cellbar"><span class="badge">R</span><span class="ctl"></span><span class="grow"></span><span class="st"></span><button class="btn run" data-t="run"></button><button class="btn rs" data-t="reset"></button></div>
    <textarea class="code" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="R code"></textarea></div>
    <div class="out"><pre class="muted">…</pre></div><p class="next" data-t="r_next"></p>`;
  const ta = body.querySelector("textarea"), out = body.querySelector(".out"), run = body.querySelector(".run"), reset = body.querySelector(".rs"), ctl = body.querySelector(".ctl");
  body.querySelector(".st").appendChild(statusEl());
  const set = editor(ta); set(R_EX[0]);
  const go = async () => { if (R.busy) return; R.busy = true; run.disabled = true;
    try { showR(out, await execR(ta.value)); } catch(e){ showErr(out, e); } finally { R.busy = false; run.disabled = false; } };
  run.onclick = go; keys(ta, go); reset.onclick = () => set(R_EX[ex]);
  const controls = () => { ctl.innerHTML = ""; ctl.appendChild(seg([[0,t("r_ex1")],[1,t("r_ex2")],[2,t("r_ex3")]], ex, k => { ex = k; set(R_EX[k]); })); };
  controls(); return {lang: controls};
};

C.sim = body => {
  const P = {obs:31.3, se:91.5, sp:93.5};
  const code = () => `# Correct for test errors (Rogan-Gladen)
observed    <- ${(P.obs/100).toFixed(3)}  # tested positive
sensitivity <- ${(P.se/100).toFixed(3)}  # positives caught
specificity <- ${(P.sp/100).toFixed(3)}  # negatives right

true_share <- (observed + specificity - 1) / (sensitivity + specificity - 1)
people     <- 432858 * true_share  # district size

cat("Share infected:", round(100 * true_share, 1), "%\\n")
cat("People infected:", format(round(people, -3), big.mark = ","), "\\n")
if (true_share < 0 || true_share > 1)
  cat("Impossible: the test is too inaccurate here\\n")`;
  body.innerHTML = `<p class="small muted" data-t="sim_note"></p>
    <div class="sliders"></div>
    <div class="cell"><div class="cellbar"><span class="badge">R</span><span class="grow"></span><span class="st"></span><button class="btn run" data-t="run"></button><button class="btn rs" data-t="sim_paper"></button></div>
    <textarea class="code" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="R code"></textarea></div>
    <div class="result"><div class="stat"><b class="r1">–</b><span data-t="sim_true"></span></div><div class="stat"><b class="r2">–</b><span data-t="sim_people"></span></div></div>
    <div class="out"><pre class="muted">…</pre></div>`;
  const ta = body.querySelector("textarea"), out = body.querySelector(".out"), run = body.querySelector(".run"), paper = body.querySelector(".rs");
  body.querySelector(".st").appendChild(statusEl()); const set = editor(ta);
  const sl = body.querySelector(".sliders");
  const defs = [["obs","sim_obs",10,60,0.1],["se","sim_se",50,100,0.5],["sp","sim_sp",50,100,0.5]];
  const drawSliders = () => { sl.innerHTML = defs.map(([k,l,a,b,s]) => `<label class="slider">${esc(t(l))}: <b>${num(P[k])}%</b><input type="range" min="${a}" max="${b}" step="${s}" value="${P[k]}" data-k="${k}"></label>`).join("");
    sl.querySelectorAll("input").forEach(i => { i.oninput = () => { P[i.dataset.k] = +i.value; i.previousElementSibling.textContent = num(P[i.dataset.k]) + "%"; set(code()); schedule(); }; }); };
  let timer = null; const schedule = () => { clearTimeout(timer); timer = setTimeout(go, 250); };
  const go = async () => { if (R.busy){ schedule(); return; } R.busy = true; run.disabled = true;
    try { const res = await execR(ta.value); showR(out, res);
      const ts = await R.webR.evalRNumber("if (exists('true_share')) true_share else NA_real_");
      const ok = isFinite(ts) && ts >= 0 && ts <= 1;
      body.querySelector(".r1").textContent = isFinite(ts) ? (ok ? num(100*ts) + "%" : "—") : "–";
      body.querySelector(".r2").textContent = ok ? "≈ " + (Math.round(432858*ts/1000)*1000).toLocaleString(LANG === "fr" ? "fr-FR" : "en-GB") : "—";
    } catch(e){ showErr(out, e); } finally { R.busy = false; run.disabled = false; } };
  run.onclick = go; keys(ta, go);
  paper.onclick = () => { Object.assign(P, {obs:31.3, se:91.5, sp:93.5}); drawSliders(); set(code()); go(); };
  set(code()); drawSliders();
  const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)){ io.disconnect(); go(); } }); io.observe(body);
  return {lang: drawSliders};
};

/* ---------- quiz ---------- */
const TERMS = {
en:{antibody:["Antibody","A protein the body makes to fight an infection. It can stay in the blood for months afterwards."],
 seroprev:["Seroprevalence","The share of people whose blood shows antibodies, meaning past infection."],
 sens:["Sensitivity","How often a test is positive in people who really were infected."],
 spec:["Specificity","How often a test is negative in people who were not infected."],
 igg:["IgG","A type of antibody that appears a few weeks after infection and lasts for months."],
 asym:["Asymptomatic","Infected but without any symptoms."],
 random:["Random sample","People chosen by chance, so the results can speak for the whole area."],
 official:["Official case counts","Infections confirmed by a test and reported to the health ministry."],
 underrep:["Under-reporting","When official counts miss many infections, often because few people get tested."],
 ci:["Confidence interval","The range the true value most likely falls in. A wider range means less certainty."],
 adjusted:["Adjusted estimate","A result corrected so the sample matches the district's age and sex mix, allowing for test errors."],
 odds:["Odds ratio","How much more likely one group is to have antibodies than another. 1.6 means 1.6 times the odds."],
 risk:["Risk factor","A trait linked to a higher chance of infection, such as living in a large household."]}};
const QUIZZES = [
 {title:"1 · The study", qs:[
  {type:"mcq", q:"How were households chosen?", o:["People volunteered","At random","Only homes with sick people","By the health ministry"], a:1, e:"Households were chosen at random, so the results can speak for the whole district."},
  {type:"fill", q:"How many people were tested? (a number)", accept:["971"], e:"971 people in 180 households."},
  {type:"mcq", q:"What kind of test was used?", o:["Nose swab","Finger-prick blood test","Saliva test","Chest X-ray"], a:1, e:"A finger-prick test for antibodies, done at home."}]},
 {title:"2 · The main result", qs:[
  {type:"mcq", q:"About what share of people had antibodies?", o:["9%","29%","64%","90%"], a:1, e:"After adjusting for test accuracy, about 29% had antibodies."},
  {type:"mcq", q:"What did having antibodies mean here?", o:["They were ill at the time","They had been infected at some point","They had been vaccinated","They could never catch it again"], a:1, e:"Antibodies show a past infection. Vaccines were not yet available in Cameroon in late 2020."},
  {type:"fill", q:"Most people with antibodies said they had no ____.", accept:["symptoms","symptom"], e:"64% of people with antibodies reported no symptoms."},
  {type:"mcq", q:"Why were official case counts so much lower?", o:["The virus was not there","Few people were tested","The antibody test was wrong","People refused to answer"], a:1, e:"The authors say the gap most likely points to too little testing."}]},
 {title:"3 · Test accuracy", qs:[
  {type:"match", q:"Match each term with its meaning.", keys:["antibody","seroprev","sens","spec"], e:"These four ideas explain how the survey turned test results into an estimate."},
  {type:"mcq", q:"About 31% tested positive, but the final estimate is 29%. Why lower?", o:["Some positive results were false positives","Some people were tested twice","Children were left out","Rounding"], a:0, e:"No test is perfect. Correcting for false positives brings the estimate down."},
  {type:"mcq", q:"If the test gave more false positives (lower specificity), the corrected estimate would be…", o:["Higher","Lower","Unchanged"], a:1, e:"More false positives means more of the positives must be discounted. Try it in the interactive simulation."}]}];
C.quiz = body => {
  const blank = () => ({cur:0, sets:QUIZZES.map(() => ({i:0, ans:{}, ord:{}}))});
  let S = store("pe_quiz3") || blank();
  const norm = s => s.trim().toLowerCase().replace(/[.!]/g, "");
  const ok = (q, a) => a === undefined ? null : q.type === "mcq" ? a === q.a : q.type === "fill" ? q.accept.map(norm).includes(norm(a)) : a.every((k,i) => k === q.keys[i]);
  const answered = k => Object.keys(S.sets[k].ans).length, complete = k => answered(k) === QUIZZES[k].qs.length;
  const unlocked = k => k === 0 || complete(k-1);
  const draw = () => {
    const k = S.cur, Z = QUIZZES[k], st = S.sets[k], n = Z.qs.length, q = Z.qs[st.i], a = st.ans[st.i];
    const track = QUIZZES.map((z, j) => { const done = complete(j), lock = !unlocked(j), sc = z.qs.filter((x,i) => ok(x, S.sets[j].ans[i])).length;
      return `<button class="qt ${j===k?"cur":""} ${done?"done":""}" data-k="${j}" ${lock?"disabled":""}><span class="qi">${done?"✓":lock?"🔒":j+1}</span><span><b>${esc(z.title.replace(/^\d · /,""))}</b><small>${lock?"Locked":done?`${sc} of ${z.qs.length} correct`:`${answered(j)} of ${z.qs.length} answered`}</small><i class="qbar"><i style="width:${answered(j)/z.qs.length*100}%"></i></i></span></button>`; }).join("");
    let h = `<div class="small muted">${esc(Z.title)} · question ${st.i+1} of ${n}</div><div class="prog"><i style="width:${answered(k)/n*100}%"></i></div><p class="qtext">${esc(q.q)}</p>`;
    if (q.type === "mcq") h += `<div class="opts">${q.o.map((o,i) => `<button class="opt ${a!==undefined ? (i===q.a?"right":i===a?"wrong":"") : ""}" data-i="${i}">${esc(o)}</button>`).join("")}</div>`;
    if (q.type === "fill") h += `<div class="row"><input type="text" class="fill" placeholder="Your answer" value="${a!==undefined?esc(a):""}" style="font:inherit;padding:6px 9px;border:1px solid #cbd2d9;border-radius:6px"><button class="btn primary chk">Check</button></div>`;
    if (q.type === "match"){ if (!st.ord[st.i]) st.ord[st.i] = q.keys.slice().reverse(); const cur = a || st.ord[st.i];
      h += `<p class="small muted">Drag the definitions so each sits next to its term.</p><div class="match"><ol>${q.keys.map(x => `<li>${esc(TERMS.en[x][0])}</li>`).join("")}</ol><ul class="mul">${cur.map((x,i) => `<li data-k="${x}" class="${a ? (x===q.keys[i]?"right":"wrong") : ""}">${esc(TERMS.en[x][1])}</li>`).join("")}</ul></div><div class="row"><button class="btn primary chk">Check</button></div>`; }
    if (a !== undefined) h += `<div class="fb ${ok(q,a)?"good":"bad"}"><b>${ok(q,a)?"Correct.":"Not quite."}</b> ${esc(q.e)}</div>`;
    const last = st.i === n-1, nextQuiz = k < QUIZZES.length-1 && complete(k);
    h += `<div class="row"><button class="btn prev" ${st.i?"":"disabled"}>Back</button>${!last ? `<button class="btn next">Next</button>` : nextQuiz ? `<button class="btn primary nq">Next quiz</button>` : ""}<button class="btn rst" style="margin-left:auto">Start over</button></div>`;
    body.innerHTML = `<div class="qwrap"><nav class="qtrack">${track}</nav><div class="qmain">${h}</div></div>`;
    const save = () => { store("pe_quiz3", S); draw(); };
    body.querySelectorAll(".qt").forEach(b => b.onclick = () => { S.cur = +b.dataset.k; save(); });
    body.querySelectorAll(".opt").forEach(b => b.onclick = () => { if (st.ans[st.i] === undefined){ st.ans[st.i] = +b.dataset.i; save(); } });
    const chk = body.querySelector(".chk");
    if (chk && q.type === "fill"){ const f = body.querySelector(".fill"); const go = () => { if (f.value.trim()){ st.ans[st.i] = f.value; save(); } }; chk.onclick = go; f.onkeydown = e => { if (e.key === "Enter") go(); }; }
    if (chk && q.type === "match"){ const ul = body.querySelector(".mul");
      if (window.Sortable) Sortable.create(ul, {animation:150, onEnd: () => { st.ord[st.i] = [...ul.children].map(li => li.dataset.k); delete st.ans[st.i]; store("pe_quiz3", S); [...ul.children].forEach(li => li.className = ""); const fb = body.querySelector(".fb"); if (fb) fb.remove(); }});
      chk.onclick = () => { st.ans[st.i] = [...ul.children].map(li => li.dataset.k); save(); };
      const lis = [...body.querySelectorAll(".match li")]; requestAnimationFrame(() => { const hh = Math.max(...lis.map(l => l.offsetHeight)); lis.forEach(l => l.style.minHeight = hh + "px"); }); }
    body.querySelector(".prev").onclick = () => { st.i--; save(); };
    const nx = body.querySelector(".next"); if (nx) nx.onclick = () => { st.i++; save(); };
    const nq = body.querySelector(".nq"); if (nq) nq.onclick = () => { S.cur = k+1; save(); };
    body.querySelector(".rst").onclick = () => { S = blank(); save(); };
  };
  draw();
};

C.cards = body => {
  let S = store("pe_cards") || {}, flipped = false;
  const ids = Object.keys(TERMS.en), n = ids.length;
  if (!Array.isArray(S.known)) S.known = []; if (!(S.i >= 0 && S.i < n)) S.i = 0;
  const draw = () => {
    const k = ids[S.i], [term, def] = TERMS[LANG][k], known = S.known.includes(k);
    body.innerHTML = `<div class="fcwrap">
      <div class="fchead"><span>${t("fc_card",{i:S.i+1,n})}</span><span>${t("fc_prog",{k:S.known.length,n})}</span></div>
      <div class="fcdots">${ids.map((x,j) => `<button class="fd${S.known.includes(x)?" known":""}${j===S.i?" cur":""}" data-j="${j}" aria-label="${esc(TERMS[LANG][x][0])}"></button>`).join("")}</div>
      <div class="fstack"><div class="flash${flipped?" flipped":""}" tabindex="0" role="button" aria-label="${t("fc_flip")}"><div class="inner">
        <div class="face front">${known?`<span class="fcok">✓ ${t("fc_known")}</span>`:""}<div class="fterm">${esc(term)}</div><div class="fhint">${t("fc_hint")}</div></div>
        <div class="face back"><div class="fsmall">${esc(term)}</div><div class="fdef">${esc(def)}</div></div>
      </div></div></div>
      <div class="fcnav"><button class="btn navb prev" aria-label="Previous card">←</button><button class="btn again">${t("fc_again")}</button><button class="btn primary know">${t("fc_know")}</button><button class="btn navb next" aria-label="Next card">→</button></div>
      <div class="fcfoot"><button class="lnk csv">${t("fc_csv")}</button><span>·</span><button class="lnk rst">${t("fc_reset")}</button></div></div>`;
    const go = j => { S.i = (j + n) % n; flipped = false; store("pe_cards", S); draw(); };
    const f = body.querySelector(".flash"), fl = () => { flipped = !flipped; f.classList.toggle("flipped", flipped); };
    f.onclick = fl; f.onkeydown = e => { if (e.key === " " || e.key === "Enter"){ e.preventDefault(); fl(); }
      if (e.key === "ArrowRight") go(S.i + 1); if (e.key === "ArrowLeft") go(S.i - 1); };
    body.querySelector(".prev").onclick = () => go(S.i - 1); body.querySelector(".next").onclick = () => go(S.i + 1);
    body.querySelector(".know").onclick = () => { if (!known) S.known.push(k); go(S.i + 1); };
    body.querySelector(".again").onclick = () => { S.known = S.known.filter(x => x !== k); go(S.i + 1); };
    body.querySelectorAll(".fd").forEach(d => d.onclick = () => go(+d.dataset.j));
    body.querySelector(".csv").onclick = () => { const q = s => '"' + s.replace(/"/g,'""') + '"';
      download(`flashcards_${LANG}.csv`, new Blob(["﻿" + Object.values(TERMS[LANG]).map(c => q(c[0]) + "," + q(c[1])).join("\n")], {type:"text/csv;charset=utf-8"})); };
    body.querySelector(".rst").onclick = () => { S = {known:[], i:0}; go(0); };
  };
  draw(); return {lang: draw};
};

/* ---------- slides ---------- */
const SLIDES = {
en:[{cls:"title", h:"COVID-19 antibodies in Yaoundé", p:["Key findings from a 2020 door-to-door survey","Nwosu et al., Nature Communications, 2021"]},
 {h:"Why this study?", li:["Cameroon reported few COVID-19 cases in 2020","But few people were being tested","Antibody tests show past infection, even without symptoms","Question: how many people had really been infected?"]},
 {h:"What they did", li:["Visited 180 randomly chosen households in the Cité Verte health district","Tested 971 people aged 5 to 80","Finger-prick antibody test, at home","October to November 2020"]},
 {h:"Who took part", li:["971 people in 180 households","Median age 26","57% women, 43% men","Most were students, informal workers or traders"]},
 {h:"Main finding", big:"29%", p:["of people had antibodies to the COVID-19 virus, meaning a past infection"]},
 {h:"From test results to an estimate", li:["31.1% tested positive","31.3% after reweighting to the city's age and sex mix","29.2% after correcting for test errors","The test was checked on 246 blood samples from before the pandemic"]},
 {h:"Far more than official counts", li:["About 322 times the infection rate implied by official case counts","Roughly 126,000 of the district's 433,000 people infected","Most likely because few people were tested"]},
 {h:"Who was more likely to have antibodies", li:["Men: 1.6 times the odds of women","People with obesity (BMI over 30): 1.8 times","People in households of 6 or more: 1.6 times","Age differences were not statistically significant"]},
 {h:"Symptoms and care", li:["64% of people with antibodies had no symptoms","Most common: fever, cough and headache","Only 9% of people with antibodies sought health care"]},
 {h:"Limitations", li:["24% of households declined to take part","Symptoms were recalled over 7 to 8 months","The test's sensitivity came from hospital patients, so the true share may be higher"]},
 {h:"What it means", li:["The virus had spread widely, mostly unnoticed","Most people had still not been infected","Testing, prevention and vaccines remained important"]}]};
const slideHTML = s => `<div class="slide ${s.cls||""}"><h3>${esc(s.h)}</h3>${s.big ? `<div class="big">${esc(s.big)}</div>` : ""}${(s.p||[]).map((x,i) => `<p class="${i&&s.cls?"sub":""}">${esc(x)}</p>`).join("")}${s.li ? `<ul>${s.li.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div>`;
C.slides = body => {
  let i = 0;
  const q = new URLSearchParams(location.search);
  const draw = () => { const D = SLIDES[LANG];
    body.innerHTML = `<div class="deck" tabindex="0">${slideHTML(D[i])}<div class="decknav"><button class="btn prev" ${i?"":"disabled"}>← ${t("sl_prev")}</button><button class="btn next" ${i<D.length-1?"":"disabled"}>${t("sl_next")} →</button><span class="count">${i+1} / ${D.length}</span></div></div>
      <div class="row"><button class="btn pdf">${t("sl_pdf")}</button></div>`;
    body.querySelector(".prev").onclick = () => { i--; draw(); }; body.querySelector(".next").onclick = () => { i++; draw(); };
    body.querySelector(".deck").onkeydown = e => { if (e.key === "ArrowRight" && i < D.length-1){ i++; draw(); body.querySelector(".deck").focus(); } if (e.key === "ArrowLeft" && i){ i--; draw(); body.querySelector(".deck").focus(); } };
    body.querySelector(".pdf").onclick = () => { $("printslides").innerHTML = D.map(slideHTML).join(""); document.body.classList.add("print-slides"); window.print(); setTimeout(() => document.body.classList.remove("print-slides"), 800); };
  };
  if (q.has("slide")) i = +q.get("slide");
  draw(); return {lang: draw};
};

/* ---------- media ---------- */
// media are hosted on Google Drive and embedded with Drive's player
const DRIVE = id => `https://drive.google.com/file/d/${id}/preview`;
const MEDIA = {video:"1tKtbeu-MEnPSAFvVdi6jd8DMRuLmbmg7", podcast:"1_7-4MSNaNIFmJ_DIp6SidzC3ahC-_YP4", audio:"1E1RfpBVtAsMek5X2lIpTFeki4mwNmdd1"};
const driveFrame = (id, title, cls="vframe") => `<iframe class="${cls}" src="${DRIVE(id)}" title="${title}" allow="autoplay; fullscreen" allowfullscreen loading="lazy"></iframe>`;
C.video = body => { body.innerHTML = driveFrame(MEDIA.video, "Narrated video of the slides"); };
C.audio = body => { const lines = JSON.parse($("d-transcript").textContent).split("\n").filter(Boolean).map(l => { const m = l.match(/^(\w+): (.*)$/); return m ? `<p><b>${esc(m[1])}:</b> ${esc(m[2])}</p>` : `<p>${esc(l)}</p>`; }).join("");
  body.innerHTML = `<p class="small muted">A two-person conversation about the paper (2 minutes), with the script on screen.</p>
    ${driveFrame(MEDIA.podcast, "Podcast video with captions")}
    <p class="small muted" style="margin:12px 0 4px">Audio only</p>${driveFrame(MEDIA.audio, "Podcast audio", "aframe")}
    <details style="margin-top:8px"><summary class="small" data-t="tr" style="cursor:pointer;color:var(--accent)"></summary><div class="transcript">${lines}</div></details>`; };

/* ---------- data + source ---------- */
C.data = body => {
  body.innerHTML = `<div class="row"><button class="btn primary dl" data-t="d_dl"></button><button class="btn clr" data-t="d_clear"></button><span class="small muted cnt"></span></div><div id="dtable"></div>`;
  const rows = []; const lines = CSV.trim().split("\n"); const head = lines[0].split(",");
  const cols = ["participant_id","household_id","neighbourhood","sex","age_years","igg_result","igm_result","education"];
  const idx = cols.map(c => head.indexOf(c));
  lines.slice(1).forEach(l => { const v = l.split(","); const o = {}; cols.forEach((c,j) => o[c] = c === "age_years" ? +v[idx[j]] : v[idx[j]]); rows.push(o); });
  const box = body.querySelector("#dtable");
  if (!window.Tabulator) return libMissing(box, "Tabulator");
  let tbl = null;
  const build = () => { if (tbl || !box.clientWidth) return;
    tbl = new Tabulator(box, {data:rows, layout:"fitColumns", pagination:true, paginationSize:12, columns: cols.map(c => ({title:c, field:c, headerFilter:"input", sorter: c === "age_years" ? "number" : "string"}))});
    const upd = () => body.querySelector(".cnt").textContent = t("d_rows",{a:tbl.getDataCount("active"), b:rows.length});
    tbl.on("dataFiltered", () => setTimeout(upd, 0)); tbl.on("tableBuilt", upd);
    body.querySelector(".dl").onclick = () => tbl.download("csv", "yaounde_survey.csv", {bom:true}, "active");
    body.querySelector(".clr").onclick = () => tbl.clearHeaderFilter(); };
  new ResizeObserver(build).observe(box); build();
};
const CITE = {apa:"Nwosu, K., Fokam, J., Wanda, F., Mama, L., Orel, E., Ray, N., Meke, J., Tassegning, A., Takou, D., Mimbe, E., Stoll, B., Guillebert, J., Comte, E., Keiser, O., & Ciaffi, L. (2021). SARS-CoV-2 antibody seroprevalence and associated risk factors in an urban district in Cameroon. Nature Communications, 12, 5851. https://doi.org/10.1038/s41467-021-25946-0",
 bib:`@article{nwosu2021yaounde,
  title   = {SARS-CoV-2 antibody seroprevalence and associated risk factors in an urban district in Cameroon},
  author  = {Nwosu, Kene and Fokam, Joseph and Wanda, Franck and Mama, Lucien and Orel, Erol and Ray, Nicolas and Meke, Jeanine and Tassegning, Armel and Takou, Desire and Mimbe, Eric and Stoll, Beat and Guillebert, Josselin and Comte, Eric and Keiser, Olivia and Ciaffi, Laura},
  journal = {Nature Communications}, volume = {12}, pages = {5851}, year = {2021},
  doi     = {10.1038/s41467-021-25946-0}
}`};
C.source = body => {
  let ct = "apa", qt = "paper";
  const draw = () => {
    const url = qt === "paper" ? DOI_URL : (location.protocol.startsWith("http") ? location.origin + location.pathname : PAGE_URL);
    body.innerHTML = `<div class="srcgrid"><div><div class="qsel"></div><div class="qr" style="margin-top:8px"></div></div>
      <div><p class="small" style="margin:0 0 10px">All text on this page: <a href="assets/paper_explorer_text.md" download>Markdown</a> · <a href="assets/paper_explorer_text.docx" download>Word</a></p><div class="csel"></div><pre class="cite">${esc(CITE[ct])}</pre><button class="btn cp">${t("copy")}</button></div></div>`;
    body.querySelector(".qsel").appendChild(seg([["paper",t("src_qr_paper")],["page",t("src_qr_page")]], qt, k => { qt = k; draw(); }));
    body.querySelector(".csel").appendChild(seg([["apa","APA"],["bib","BibTeX"]], ct, k => { ct = k; draw(); }));
    if (window.qrcode){ const q = qrcode(0, "M"); q.addData(url); q.make(); body.querySelector(".qr").innerHTML = q.createSvgTag({cellSize:5, margin:1, scalable:true}); }
    else libMissing(body.querySelector(".qr"), "QR code");
    const cp = body.querySelector(".cp"); cp.onclick = async () => { try { await navigator.clipboard.writeText(CITE[ct]); cp.textContent = t("copied"); } catch(e){} };
  };
  draw(); return {lang: draw};
};

/* ---------------- mount + language ---------------- */
const MOUNTED = [];
function applyText(root=document){ root.querySelectorAll("[data-t]").forEach(el => el.textContent = t(el.dataset.t)); document.documentElement.lang = LANG; }
function mountAll(){
  document.querySelectorAll("[data-el]").forEach(box => { const id = box.dataset.el; MOUNTED.push(C[id](frame(box))); });
  applyText();
  if (document.querySelector('[data-el="liver"],[data-el="sim"]')) startR().catch(() => {});
}
