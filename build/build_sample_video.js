// Rebuild the page's six-slide deck in Node (same content and layout code as the page's
// "Download PowerPoint" button), so we can check the .pptx and turn it into a narrated video.
const fs = require("fs"), path = require("path");
const PptxGenJS = require("pptxgenjs");
const src = fs.readFileSync(path.join(__dirname, "method_page_src.html"), "utf8");
const SLIDES = eval(src.slice(src.indexOf("const SLIDES = ") + 15, src.indexOf("}];", src.indexOf("const SLIDES = ")) + 2));
const p = new PptxGenJS(); p.layout = "LAYOUT_16x9"; p.title = "Why households matter";
SLIDES.forEach((s,i) => { const sl = p.addSlide(); sl.background = {color:"FFFFFF"};
  sl.addShape(p.ShapeType.rect, {x:0, y:5.45, w:10, h:0.175, fill:{color:"0B6E99"}});
  if (i === 0){ sl.addText("TEACH YOUR WAY · SAMPLE DECK", {x:0.6, y:1.3, w:8.8, h:0.4, fontSize:12, bold:true, color:"0B6E99", fontFace:"Arial"});
    sl.addText(s.title, {x:0.6, y:1.75, w:8.8, h:1.0, fontSize:40, bold:true, color:"102A43", fontFace:"Arial"});
    sl.addText(s.sub, {x:0.6, y:2.85, w:8.8, h:0.9, fontSize:18, color:"52606D", fontFace:"Arial"}); }
  else { sl.addText(s.title, {x:0.6, y:0.45, w:8.8, h:0.8, fontSize:28, bold:true, color:"102A43", fontFace:"Arial"});
    sl.addText(s.bullets.map((b,j) => ({text:b, options:{bullet:true, breakLine: j < s.bullets.length-1}})), {x:0.7, y:1.45, w:8.6, h:3.6, fontSize:20, color:"1F2933", fontFace:"Arial", paraSpaceAfter:12, valign:"top"}); }
  sl.addText(`${i+1}`, {x:9.2, y:5.05, w:0.5, h:0.3, fontSize:10, color:"7B8794", align:"right", fontFace:"Arial"}); });
const out = process.argv[2] || "sample_slides.pptx";
p.writeFile({fileName: out}).then(() => console.log("wrote", out, SLIDES.length, "slides"));
