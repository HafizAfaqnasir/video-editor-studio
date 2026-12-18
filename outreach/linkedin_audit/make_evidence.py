"""Evidence chart for the LinkedIn support form (data read from LinkedIn post analytics on 2026-12-13)."""
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

OUT = Path(__file__).parent / "evidence"
OUT.mkdir(exist_ok=True)

# Impressions of my own original posts (reposts/group shares excluded), by month
orig = {
    "Jul": [150], "Aug": [201], "Sep": [114, 146],
    "Oct": [148, 179, 160, 148, 158, 73, 102, 179, 221, 83, 109, 190, 211, 255, 212, 221],
    "Nov": [148, 126, 250, 175, 102, 53, 91, 131, 205, 139, 112, 121, 80, 120, 73, 103, 77, 64, 62,
            801, 103, 143, 157, 202, 51, 80, 72],
    "Dec\n(1-12)": [131, 157, 40, 156, 45, 173, 51, 65, 42, 37],
}
# Medians are used so one viral post doesn't hide the trend
import statistics as st
months = list(orig)
med = [st.median(v) for v in orig.values()]
cnt = [len(v) for v in orig.values()]

fig, ax = plt.subplots(figsize=(10, 5.6), dpi=150)
bars = ax.bar(months, med, color=["#4a6fa5"] * 5 + ["#c0504d"])
for b, m, c in zip(bars, med, cnt):
    ax.text(b.get_x() + b.get_width() / 2, m + 4, f"{m:.0f}\n({c} posts)", ha="center", va="bottom", fontsize=9)
ax.set_ylabel("Median impressions per original post")
ax.set_ylim(0, max(med) * 1.35)
ax.set_title("Hafiz Afaq Nasir (linkedin.com/in/hafizafaqnasir) - post reach, Jul-Dec 2026", fontsize=12)
ax.spines[["top", "right"]].set_visible(False)
fig.text(0.01, 0.01,
         "Source: LinkedIn Content analytics > Post performance, read 13 Dec 2026. Reposts/group shares excluded. "
         "Followers: 749. Settings show no active restriction.",
         fontsize=7.5, color="#555")
fig.tight_layout(rect=(0, 0.03, 1, 1))
fig.savefig(OUT / "reach_before_after.png")
print(dict(zip(months, med)))
