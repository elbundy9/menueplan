#!/bin/bash
P=io.github.elbundy9.menueplan; mkdir -p o
bild(){ adb exec-out screencap -p > o/$1.png; }
baum(){ adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1; adb pull /sdcard/u.xml o/$1.xml >/dev/null; }
tipp(){ baum x; sleep 2; baum x; xy=$(python3 - "$1" <<'P'
import re,sys
s=open('o/x.xml',encoding='utf-8').read()
for n in re.findall(r'<node [^>]*>',s):
    if 'text="%s"'%sys.argv[1] in n or 'content-desc="%s"'%sys.argv[1] in n:
        a,b,c,d=map(int,re.search(r'bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"',n).groups());print((a+c)//2,(b+d)//2);break
P
); echo "tipp $1: $xy"; [ -n "$xy" ] && adb shell input tap $xy; }
adb install t/Menueplan.apk; adb logcat -c
adb shell am start -W -n $P/.MainActivity; sleep 12; bild 1; 
tipp "Aushang als PDF speichern"; sleep 10; bild 2; adb shell ls -la /sdcard/Download/; adb pull /sdcard/Download o/ ; adb shell dumpsys activity activities | grep -m3 "ResumedActivity"
adb shell am start -n $P/.MainActivity; sleep 3; adb shell input swipe 500 1500 500 100 80; adb shell input swipe 500 1500 500 100 80; adb shell input swipe 500 1500 500 100 80; adb shell input swipe 500 1500 500 100 80; adb shell input swipe 500 1500 500 100 80;adb shell input swipe 500 1500 500 100 80; sleep 2; tipp "Plan teilen"; sleep 3; bild 3; adb shell input keyevent 4; sleep 1
adb shell am start -a android.intent.action.SEND -t text/plain -n $P/.MainActivity --es android.intent.extra.TEXT "https://example.org/rezept" --es android.intent.extra.SUBJECT "Testrezept"; sleep 4; bild 4
adb shell am start -a android.intent.action.SEND -t text/plain -n $P/.MainActivity --es android.intent.extra.TEXT "https://elbundy9.github.io/menueplan/#plan=eyJ3IjpbMjAyNiwxMSwyOF0sInQiOltbMCwia3VlcmJpc3Jpc290dG8iLCJjaGljb3JlZXNhbGF0Iiwid2ludGVyc2FsYXQiXV19"; sleep 4; bild 5
adb shell am force-stop $P; adb shell svc wifi disable; adb shell svc data disable; sleep 2; adb shell cmd uimode night yes; adb shell am start -W -n $P/.MainActivity; sleep 5; bild 6
adb shell svc wifi enable; adb shell svc data enable; adb uninstall $P; sleep 8; adb install t/alt.apk; adb shell am start -W -n $P/.MainActivity; sleep 25; bild 7; echo "NACHGELADEN:"; adb shell run-as $P find files/web -type f | head -30
adb shell am force-stop $P; adb shell am start -W -n $P/.MainActivity; sleep 5; bild 8
adb logcat -d | grep -iE "AndroidRuntime|$P|chromium.*(error|CONSOLE)" | tail -40; adb logcat -d > o/log.txt

sudo apt-get install -y -q imagemagick >/dev/null 2>&1
montage o/[1-8].png -tile 8x1 -geometry 300x+4+0 -quality 60 o/alle.jpg; echo BILDSTART; base64 -w 200 o/alle.jpg; echo BILDENDE
