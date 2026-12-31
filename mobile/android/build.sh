#!/usr/bin/env bash
# Builds and signs the Android app, then puts it where the website offers it (/get-app).
# Needs: Java 17+, ANDROID_HOME (platform 36, build-tools 36), Gradle 8.11+, and in the environment
# AENGLISH_KEYSTORE (path to aenglish-release.jks) and AENGLISH_KEYSTORE_PASSWORD. See mobile/README.md.
set -euo pipefail
cd "$(dirname "$0")"
: "${AENGLISH_KEYSTORE:?}" "${AENGLISH_KEYSTORE_PASSWORD:?}" "${ANDROID_HOME:?}"
"${GRADLE:-gradle}" --no-daemon -q :app:assembleRelease
version=$(sed -n 's/.*versionName "\(.*\)"/\1/p' app/build.gradle)
code=$(sed -n "s/^ *versionCode \([0-9][0-9]*\)$/\1/p" app/build.gradle)
web=../..
mkdir -p "$web/public/android" "$web/public/.well-known"
rm -f "$web"/public/android/aenglish-*.apk
out="$web/public/android/aenglish-$version.apk"
cp app/build/outputs/apk/release/app-release.apk "$out"
chmod 644 "$out"
signer=$("$ANDROID_HOME/build-tools/36.0.0/apksigner" verify --print-certs "$out" 2>/dev/null | sed -n 's/.*SHA-256 digest: //p' | head -1 | tr a-f A-F | sed 's/../&:/g; s/:$//')
[ ${#signer} -eq 95 ]
cat > "$web/src/lib/mobile-app.json" <<J
{ "file": "/android/aenglish-$version.apk", "version": "$version", "versionCode": $code, "bytes": $(wc -c <"$out") }
J
# Tells Android that this app and the website belong together: without it the app shows the browser's address bar.
cat > "$web/public/.well-known/assetlinks.json" <<J
[
  {
    "relation": ["delegate_permission/common.handle_all_urls"],
    "target": { "namespace": "android_app", "package_name": "online.aenglish.app", "sha256_cert_fingerprints": ["$signer"] }
  }
]
J
echo "Built $out"
