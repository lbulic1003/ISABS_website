#!/bin/bash
# Runs on the ISABS hosting (cPanel cron job), same pattern as pull-site.sh.
# Fetches the frozen archive of the former isabs.hr from the `archive` branch
# on GitHub and, if it changed, copies it into the archive.isabs.hr folder.
#
# Server copy: /home/CPANEL_USER/pull-archive.sh
# Cron:        17 */6 * * * /bin/bash $HOME/pull-archive.sh >> $HOME/logs/pull-archive.log 2>&1
#
# Files in DEST that are not part of the archive are removed on each update,
# except .well-known and cgi-bin.

set -euo pipefail

REPO="https://github.com/lbulic1003/ISABS_website.git"
BRANCH="archive"
SRC="$HOME/archive-deploy"
DEST="$HOME/archive.isabs.hr"

# Safety: this cPanel account hosts several domains under public_html. Only
# ever publish into a folder of its own, never into public_html itself.
case "$DEST" in
  "$HOME"|"$HOME/"|"$HOME/public_html"|"$HOME/public_html/") echo "$(date '+%Y-%m-%d %H:%M:%S') REFUSED: DEST is $DEST"; exit 1 ;;
esac

if [ ! -d "$SRC/.git" ]; then
  git clone --quiet --depth 1 --branch "$BRANCH" "$REPO" "$SRC"
  FORCE=1
else
  FORCE=0
fi

cd "$SRC"
git fetch --quiet --depth 1 origin "$BRANCH"

if [ "$FORCE" = 1 ] || [ "$(git rev-parse HEAD)" != "$(git rev-parse "origin/$BRANCH")" ] || [ ! -f "$DEST/index.html" ]; then
  git reset --quiet --hard "origin/$BRANCH"

  # Safety: the archive is plain HTML/CSS/images. Refuse to publish an .htaccess
  # that could make the server run code, and never copy executable files.
  if grep -Eiq '^[[:space:]]*(AddHandler|SetHandler|AddType|ForceType|Action|php_value|php_flag|LoadModule|Options[^#]*\+ExecCGI)' "$SRC/.htaccess" 2>/dev/null; then
    echo "$(date '+%Y-%m-%d %H:%M:%S') REFUSED: .htaccess contains code-execution directives; archive not updated"
    exit 1
  fi

  mkdir -p "$DEST"
  rsync -rlt --delete \
    --exclude '.git' --exclude '.well-known' --exclude 'cgi-bin' \
    --exclude '*.php' --exclude '*.php[0-9]' --exclude '*.phtml' --exclude '*.phar' \
    --exclude '*.pht' --exclude '*.phps' --exclude '*.cgi' --exclude '*.pl' --exclude '*.py' \
    --exclude '*.sh' --exclude '*.asp' --exclude '*.aspx' --exclude '*.jsp' \
    --exclude '.user.ini' --exclude 'php.ini' --exclude 'netlify.toml' --exclude 'README.md' \
    "$SRC"/ "$DEST"/
  echo "$(date '+%Y-%m-%d %H:%M:%S') published $(git log -1 --format=%s)"
fi
