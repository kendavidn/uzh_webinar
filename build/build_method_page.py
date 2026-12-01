"""Assemble the sample method page: inline the model, map data, paper text and survey CSV."""
import json, pathlib
here = pathlib.Path(__file__).parent; root = here.parent; repo = root
def js(obj): return json.dumps(obj, ensure_ascii=False).replace("</", "<\\/")
src = (here / "method_page_src.html").read_text()
rep = {
  "__RISK_MODEL__": js(json.loads((root / "assets/risk_model.json").read_text())),
  "__NEIGH__": js(json.loads((root / "assets/neighbourhoods.json").read_text())),
  "__GEO__": js(json.loads((repo / "yaounde_covid/short_dataset/cite_verte_health_areas.geojson").read_text())),
  "__PAPER__": js(json.loads((root / "assets/paper_chunks.json").read_text())),
  "__CSV__": js((repo / "yaounde_covid/short_dataset/yaounde_covid_en.csv").read_text()),
  "__AUDIO_TRANSCRIPT__": (root / "assets/narration_method_en.txt").read_text().strip(),
}
for k, v in rep.items():
    assert k in src, k
    src = src.replace(k, v)
dest = root / "method_explainer.html"
dest.write_text(src)
print("wrote", dest.name, len(src) // 1024, "KB")
