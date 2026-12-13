#!/bin/bash
# Installs the APK on the CI emulator, opens it like a user would and saves logs + screenshots.
OUT=/tmp/ci-out
PKG=vn.sen06.mywallet
mkdir -p "$OUT"

adb install -r MyWallet.apk > "$OUT/install.txt" 2>&1
adb logcat -c

adb shell am start -W -n "$PKG/.MainActivity" > "$OUT/start.txt" 2>&1
sleep 40
adb exec-out screencap -p > "$OUT/1-home.png"
(adb shell pidof "$PKG" || echo "NOT RUNNING") > "$OUT/pid-after-start.txt"

# what the widget's camera button does
adb shell am start -n "$PKG/.MainActivity" -a vn.sen06.mywallet.CAPTURE > "$OUT/capture-start.txt" 2>&1
sleep 12
adb exec-out screencap -p > "$OUT/2-capture.png"
adb shell input keyevent KEYCODE_BACK
sleep 4
adb exec-out screencap -p > "$OUT/3-after-back.png"
(adb shell pidof "$PKG" || echo "NOT RUNNING") > "$OUT/pid-end.txt"

# reminder notification + on-device text reading
adb shell pm grant "$PKG" android.permission.POST_NOTIFICATIONS > "$OUT/grant.txt" 2>&1
adb shell am start -n "$PKG/.MainActivity" --ez mw_selftest true > "$OUT/selftest-start.txt" 2>&1
sleep 20
adb shell cmd statusbar expand-notifications
sleep 3
adb exec-out screencap -p > "$OUT/4-notification.png"
adb shell cmd statusbar collapse
adb shell dumpsys notification --noredact | grep -E "pkg=vn.sen06|android.title|android.text" | head -20 > "$OUT/notifications.txt"
adb shell dumpsys alarm | grep -A2 "vn.sen06" | head -20 > "$OUT/alarms.txt"

adb logcat -d -v time > "$OUT/logcat-full.txt"
grep "MWTEST" "$OUT/logcat-full.txt" > "$OUT/selftest.txt" || echo "no MWTEST lines" > "$OUT/selftest.txt"
grep -E "AndroidRuntime|FATAL|vn\.sen06|chromium|Console|WebView|cr_" "$OUT/logcat-full.txt" > "$OUT/logcat-app.txt" || true
exit 0
