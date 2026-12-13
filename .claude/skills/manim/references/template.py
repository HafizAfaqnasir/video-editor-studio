"""Explainer starter: title, live graph, moving dot, area. Uses only Text, so it needs no LaTeX."""
from manim import *

BG, INK, ACCENT, SOFT = "#0f1418", "#f2efe6", "#ffcf5c", "#58c4dd"
config.background_color = BG
if config.pixel_height > config.pixel_width:  # vertical video: 8 units wide, so shapes fill the phone screen
    config.frame_width = 8
    config.frame_height = 8 * config.pixel_height / config.pixel_width


class Explainer(Scene):
    def construct(self):
        tall = config.frame_height > config.frame_width
        w = config.frame_width * 0.82
        title = Text("How fast is it growing?", color=INK, weight=BOLD)
        title.scale_to_fit_width(min(w, 9)).to_edge(UP, buff=2.4 if tall else 0.6)
        ax = Axes(x_range=[0, 4, 1], y_range=[0, 8, 2], x_length=w if tall else 8, y_length=6 if tall else 4,
                  axis_config={"color": INK, "stroke_width": 3}).next_to(title, DOWN, buff=1 if tall else 0.6)
        curve = ax.plot(lambda x: 0.5 * x**2, x_range=[0, 3.8], color=SOFT, stroke_width=7)
        t = ValueTracker(0.4)
        dot = always_redraw(lambda: Dot(ax.i2gp(t.get_value(), curve), color=ACCENT, radius=0.13))
        tangent = always_redraw(lambda: TangentLine(curve, alpha=t.get_value() / 3.8, length=3, color=ACCENT))
        label = always_redraw(lambda: Text(f"slope {t.get_value():.1f}", color=ACCENT, font_size=40)
                              .next_to(ax, DOWN, buff=0.4))
        self.play(Write(title), run_time=0.9)
        self.play(Create(ax), run_time=0.8)
        self.play(Create(curve), run_time=1.1)
        self.play(FadeIn(dot, scale=0.4), Create(tangent), FadeIn(label), run_time=0.5)
        self.play(t.animate.set_value(3.2), run_time=2.4, rate_func=smooth)
        self.play(FadeIn(ax.get_area(curve, x_range=[0, 3.2], color=SOFT, opacity=0.3)), Indicate(label), run_time=0.9)
        self.wait(0.8)
