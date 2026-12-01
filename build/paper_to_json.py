"""Turn the Europe PMC full-text XML (CC BY) into paragraph chunks for the AI tutor's search tool."""
import sys, json, re, xml.etree.ElementTree as ET
src, dest = sys.argv[1], sys.argv[2]
root = ET.parse(src).getroot()
def text(el): return re.sub(r"\s+", " ", "".join(el.itertext())).strip()
chunks = []
abstract = root.find(".//abstract")
if abstract is not None:
    chunks.append({"section": "Abstract", "text": text(abstract)})
for sec in root.find(".//body").iter("sec"):
    title = sec.find("title")
    t = text(title) if title is not None else ""
    for p in sec.findall("p"):
        s = text(p)
        if len(s) > 40: chunks.append({"section": t, "text": s})
for fig in root.find(".//body").iter("fig"):
    lab, cap = fig.find("label"), fig.find("caption")
    if cap is not None: chunks.append({"section": (text(lab) if lab is not None else "Figure") + " caption", "text": text(cap)})
for tw in root.find(".//body").iter("table-wrap"):
    lab = tw.find("label"); rows = []
    for tr in tw.iter("tr"): rows.append(" | ".join(text(c) for c in tr))
    cap = tw.find("caption")
    chunks.append({"section": (text(lab) if lab is not None else "Table"), "text": (text(cap) + "\n" if cap is not None else "") + "\n".join(rows)})
out = {"source": "Nwosu K. et al. (2021) Nature Communications 12:5851. doi:10.1038/s41467-021-25946-0. CC BY 4.0, via Europe PMC.", "chunks": chunks}
json.dump(out, open(dest, "w"), ensure_ascii=False)
print(len(chunks), "chunks")
