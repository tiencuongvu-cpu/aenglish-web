#!/usr/bin/env bash
# Builds and signs one Android app, then puts it where the website offers it.
#   mobile/android/build.sh aenglish   -> public/android/aenglish-<version>.apk  (page /get-app)
#   mobile/android/build.sh adsat      -> public/android/adsat-<version>.apk     (page /andsat/cai-app)
# Needs: Java 17+, ANDROID_HOME (platform 36, build-tools 36), Gradle 8.11+, and in the environment
# APP_KEYSTORE (path to THIS app's .jks) and APP_KEYSTORE_PASSWORD. See mobile/README.md.
set -euo pipefail
cd "$(dirname "$0")"
app=${1:?aenglish or adsat}
case $app in
  aenglish) id=online.aenglish.app; json=mobile-app.json ;;
  adsat) id=online.aenglish.adsat; json=mobile-app-adsat.json ;;
  *) echo "Unknown app: $app" >&2; exit 1 ;;
esac
: "${APP_KEYSTORE:?}" "${APP_KEYSTORE_PASSWORD:?}" "${ANDROID_HOME:?}"
export APP_KEY_ALIAS=$app
"${GRADLE:-gradle}" --no-daemon -q ":app:assemble${app^}Release"
block=$(sed -n "/^        $app {/,/^        }/p" app/build.gradle)
version=$(sed -n 's/.*versionName "\(.*\)"/\1/p' <<<"$block")
code=$(sed -n 's/^ *versionCode \([0-9][0-9]*\)$/\1/p' <<<"$block")
web=../..
mkdir -p "$web/public/android" "$web/public/.well-known"
rm -f "$web"/public/android/"$app"-*.apk
out="$web/public/android/$app-$version.apk"
cp "app/build/outputs/apk/$app/release/app-$app-release.apk" "$out"
chmod 644 "$out"
signer=$("$ANDROID_HOME/build-tools/36.0.0/apksigner" verify --print-certs "$out" 2>/dev/null | sed -n 's/.*SHA-256 digest: //p' | head -1 | tr a-f A-F | sed 's/../&:/g; s/:$//')
[ ${#signer} -eq 95 ]
cat > "$web/src/lib/$json" <<J
{ "file": "/android/$app-$version.apk", "version": "$version", "versionCode": $code, "bytes": $(wc -c <"$out") }
J
# Tells Android that this app and the website belong together: without it the app shows the browser's address bar.
# Only this app's entry changes; the other app's stays.
node - "$web/public/.well-known/assetlinks.json" "$id" "$signer" <<'J'
const fs = require("fs"), [file, id, print] = process.argv.slice(2);
const list = (fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : []).filter((x) => x.target.package_name !== id);
list.push({ relation: ["delegate_permission/common.handle_all_urls"], target: { namespace: "android_app", package_name: id, sha256_cert_fingerprints: [print] } });
fs.writeFileSync(file, JSON.stringify(list, null, 2) + "\n");
J
echo "Built $out"
