"""Write _POSTING_CAPTIONS.txt for a campaign folder from its clip spec.
usage: python tools/make_captions.py <spec.json> <out_dir> <campaign_key>
"""
import json, pathlib, sys

T = {
    "arthur": ("{hook} 😂 @arthurtvlive #gta6 #gta #gaming #arthurtv",
               "TikTok only. Tag @arthurtvlive. Submit on Content Rewards within 30 min of posting."),
    "foltyn": ("@FoltynFamily\n{hook} 🤯\n#gta6 #foltyn #shorts",
               "YouTube Shorts only. @FoltynFamily must stay the FIRST line. Post after 11 PM PKT."),
    "steve": ("@SteveWillDoIt {hook} 😭 #stevewilldoit #shorts",
              "TikTok/IG/YT. @SteveWillDoIt at the start. Never comment on Steve's own videos. Send analytics when asked."),
    "rexxlife": ("{hook} 🔥\nSong: Handful of Diamond Rings by @rexxliferaj\n#gta6",
                 "Video is SILENT on purpose: in TikTok/IG attach the OFFICIAL sound 'Handful of Diamond Rings' (RexxLife Raj), "
                 "start it at 0:09 or 0:26, full volume, no other audio. Public account, likes on, keep 30 days."),
    "lauren": ("{hook} @LaurenHamden #LaurenHamden #gta6",
               "Instagram Reels only, on a dedicated Lauren Hamden account with https://lozzahamden.click/ in bio."),
    "djtunez": ("{song} - In Tunez We Trust, Vol. 1\n#djtunez #gta6 #gtavi",
                "Instagram Reels only. Video is SILENT: attach a DJ Tunez song (One Condition / Easy With Me / Na Money) in IG. "
                "Never say the song is in GTA 6 / on GTA radio. Send analytics after 2,000 views."),
    "bastet": ("Memories at Midnight by Bastet #bastet #MemoriesAtMidnight",
               "Video is SILENT: attach the official 'Memories at Midnight' sound. One account per clip."),
    "overwatch": ("The new hero Hudson looks amazing, can't wait to play Season 6\n#BlizzardPartner #Overwatch",
                  "Only post on an account with a US/UK audience (Pakistan/India views are not paid). No dates on screen."),
    "sega": ("Pre-order or Wishlist STRANGER THAN HEAVEN now for XBOX Series/Game Pass/Cloud/PC, PlayStation 5, or Steam and play on January 15th. @sth_game\n#Ad",
             "Copy the caption EXACTLY (on YouTube use @SEGA_West instead of @sth_game). The campaign's game logo file must be added "
             "on top before posting (it is on the campaign page)."),
    "ohnepixel": ("{hook} #Fortnite #OhnePixel #Caedrel",
                  "Use an account named for Ohnepixel/Fortnite clips. No rage-bait captions."),
    "rebel": ("4EVR BY HEWGOE. OUT NOW. #gta6",
              "Needs 500+ followers. Video is SILENT: add the 4EVR mp3 from the campaign zip. Do not put lyrics on screen."),
}


def main():
    spec_p, out_dir, key = sys.argv[1:4]
    spec = json.loads(pathlib.Path(spec_p).read_text(encoding="utf-8-sig"))
    tmpl, note = T[key]
    out = pathlib.Path(out_dir)
    lines = [f"POSTING NOTES: {note}", "Every clip goes to ONE campaign and ONE account only. Check the campaign page for budget/rules before posting.", ""]
    for c in spec["clips"]:
        f = out / f"{c['id']}.mp4"
        if not f.exists():
            continue
        cap = tmpl.format(hook=c.get("hook", ""), song=c.get("song", "One Condition"))
        lines += [f"=== {f.name}", cap, ""]
    (out / "_POSTING_CAPTIONS.txt").write_text("\n".join(lines), encoding="utf-8")
    print(f"wrote {out / '_POSTING_CAPTIONS.txt'}")


if __name__ == "__main__":
    main()
