#!/usr/bin/env bash
# Clone (or update) the owner's own GitHub repos into my-github/ (git-ignored, local only).
# Public repos (list below, or REPOS="a b"), every branch included (default branch in
# my-github/<repo>, other branches in my-github/_branches/<repo>/<branch>).
# Private repos are not listed here on purpose (this repo is public): in a Claude cloud
# session ask Claude to attach them (add_repo) and clone them into my-github/<repo>.
set -uo pipefail
cd "$(dirname "$0")/.."
OWNER=${OWNER:-HafizAfaqnasir}
mkdir -p my-github/_branches
cd my-github
export GIT_LFS_SKIP_SMUDGE=1
repos=${REPOS:-"app.txt Orakser-Pvt-Ltd hafiz-afaq-portfolio awesome-ai-video awesome-ai-video-agents Awesome-AI-Video-Generation Awesome-AI HafizAfaqnasir github---learn practise-github"}
for r in $repos; do
  [ "$r" = video-editor-studio ] && continue
  if [ -d "$r/.git" ]; then git -C "$r" rev-parse -q HEAD >/dev/null 2>&1 && { git -C "$r" pull -q --ff-only || echo "update failed: $r"; }
  else git clone -q --depth 1 "https://github.com/$OWNER/$r" "$r" || { echo "FAIL $r"; continue; }; fi
  def=$(git -C "$r" branch --show-current)
  for b in $(git ls-remote --heads "https://github.com/$OWNER/$r" | sed 's#.*refs/heads/##'); do
    [ "$b" = "$def" ] && continue
    dst="_branches/$r/${b//\//_}"
    if [ -d "$dst/.git" ]; then git -C "$dst" pull -q --ff-only || true
    else mkdir -p "_branches/$r"; git clone -q --depth 1 -b "$b" "https://github.com/$OWNER/$r" "$dst" || echo "FAIL $r@$b"; fi
  done
  echo "ok $r"
done
