#!/bin/bash
# Runs on the ISABS hosting every 5 minutes (cPanel cron job).
# Fetches the latest built site from the `deploy` branch on GitHub and,
# if it changed, copies it into the website folder.
#
# Server copy: /home/CPANEL_USER/pull-site.sh
# Cron:        */5 * * * * /bin/bash $HOME/pull-site.sh >> $HOME/logs/pull-site.log 2>&1
#
# isabs.hr is an addon domain on a shared cPanel account: its web folder is
# public_html/isabs.hr (public_html itself belongs to another domain). The old
# site must be moved out of DEST before the first run: files in DEST that are
# not part of the site are removed on each update, except .well-known and cgi-bin.

set -euo pipefail

REPO="https://github.com/lbulic1003/ISABS_website.git"
BRANCH="deploy"
SRC="$HOME/site-deploy"
DEST="$HOME/public_html/isabs.hr"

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

  # Safety: the site is plain HTML/CSS/images. Refuse to publish an .htaccess
  # that could make the server run code, and never copy executable files.
  if grep -Eiq '^[[:space:]]*(AddHandler|SetHandler|AddType|ForceType|Action|php_value|php_flag|LoadModule|Options[^#]*\+ExecCGI)' "$SRC/.htaccess" 2>/dev/null; then
    echo "$(date '+%Y-%m-%d %H:%M:%S') REFUSED: .htaccess contains code-execution directives; site not updated"
    exit 1
  fi

  mkdir -p "$DEST"
  rsync -rlt --delete \
    --exclude '.git' --exclude '.well-known' --exclude 'cgi-bin' \
    --exclude '*.php' --exclude '*.php[0-9]' --exclude '*.phtml' --exclude '*.phar' \
    --exclude '*.pht' --exclude '*.phps' --exclude '*.cgi' --exclude '*.pl' --exclude '*.py' \
    --exclude '*.sh' --exclude '*.asp' --exclude '*.aspx' --exclude '*.jsp' \
    --exclude '.user.ini' --exclude 'php.ini' \
    "$SRC"/ "$DEST"/
  echo "$(date '+%Y-%m-%d %H:%M:%S') published $(git log -1 --format=%s)"
fi
