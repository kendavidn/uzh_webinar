"""Build the paper explorer (Learn Your Way layout) from shared core files, as one self-contained HTML file (apart from the MP4s and audio)."""
import json, pathlib
here = pathlib.Path(__file__).parent; root = here.parent.parent; repo = root
core_css = (here / "core.css").read_text(); core_js = (here / "core.js").read_text()
csv = (repo / "yaounde_covid/short_dataset/yaounde_covid_en.csv").read_text()
transcript = (root / "assets/explorer_audio_en.txt").read_text().strip()
js = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")
HEAD = """<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/tabulator/6.3.1/css/tabulator_simple.min.css">
<style>{css}</style></head><body>
"""
TAIL = """<div id="printslides"></div>
<script type="application/json" id="d-csv">{csv}</script>
<script type="application/json" id="d-transcript">{tr}</script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/echarts/5.6.0/echarts.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/tabulator/6.3.1/js/tabulator.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/Sortable/1.15.2/Sortable.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"></script>
<script>{js}
mountAll(); shell(); applyText();</script>
</body></html>
"""
import subprocess, base64
# text exports first, so they can be inlined
subprocess.run(["node", str(here / "export_text.js")], check=True)
subprocess.run(["pandoc", "paper_explorer_text.md", "-o", "paper_explorer_text.docx"], cwd=root / "assets", check=True)
def data_uri(name, mime):
    return f"data:{mime};base64," + base64.b64encode((root / "assets" / name).read_bytes()).decode()
# everything except the MP4s and the audio goes inside the HTML
INLINE = {
    'poster="assets/explorer_video_poster.jpg"': f'poster="{data_uri("explorer_video_poster.jpg", "image/jpeg")}"',
    'poster="assets/explorer_podcast_poster.jpg"': f'poster="{data_uri("explorer_podcast_poster.jpg", "image/jpeg")}"',
    'src="assets/explorer_audio_en.vtt"': f'src="{data_uri("explorer_audio_en.vtt", "text/vtt")}"',
    'href="assets/paper_explorer_text.md" download': f'href="{data_uri("paper_explorer_text.md", "text/markdown;charset=utf-8")}" download="paper_explorer_text.md"',
    'href="assets/paper_explorer_text.docx" download': f'href="{data_uri("paper_explorer_text.docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document")}" download="paper_explorer_text.docx"',
}
out = HEAD.format(title="Paper explorer: COVID-19 antibodies in Yaoundé", css=core_css) + (here / "shells" / "lyw.html").read_text() \
    + TAIL.format(csv=js(csv), tr=js(transcript), js=core_js)
for a_, b_ in INLINE.items():
    assert out.count(a_) == 1, a_; out = out.replace(a_, b_)
dest = root / "paper_explorer.html"; dest.write_text(out); print("wrote", dest.name, len(out)//1024, "KB")
