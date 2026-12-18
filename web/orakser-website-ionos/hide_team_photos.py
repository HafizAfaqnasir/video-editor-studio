"""Comments out the team photos on index, about and team pages. Originals: backup_team_photos/."""
import re, pathlib
S=pathlib.Path('site')
for n in ('index.html','about.html','team.html'):
    p=S/n; t=p.read_bytes().decode('utf-8')
    assert '<!-- team photo' not in t
    t,a=re.subn(r'<div class="(?:member|team)-photo"><img src="assets/img/team/[^>]*></div>', lambda m:'<!-- team photo hidden: '+m[0]+' -->', t)
    t,b=re.subn(r'(<div class="team-lead reveal-left")>(\s*)(<img src="assets/img/team/[^>]*>)(\s*)<div class="team-lead-body">',
      r'\1 style="min-height:0;display:flex;align-items:flex-end">\2<!-- team photo hidden: \3 -->\4<div class="team-lead-body" style="position:relative">', t)
    t,c=re.subn(r', "image": "https://www\.orakser\.com/assets/img/team/[^"]*"','',t)
    p.write_bytes(t.encode('utf-8')); print(n,a,b,c)
