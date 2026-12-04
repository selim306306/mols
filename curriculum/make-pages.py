#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""يولّد صفحات قسم «منهج المكتبة»: صفحة الفهرس + صفحة لكل صف.
التشغيل: python3 curriculum/make-pages.py   (من جذر المستودع)
الصفحات المولّدة تُحفظ في المستودع، فالتشغيل مطلوب فقط بعد تغيير الهيكل أو قائمة الصفوف.
"""
import os, json, io

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

GRADES = [
    ("kg1", "رياض الأطفال 1"),
    ("kg2", "رياض الأطفال 2"),
    ("p1", "الصف الأول الابتدائي"),
    ("p2", "الصف الثاني الابتدائي"),
    ("p3", "الصف الثالث الابتدائي"),
    ("p4", "الصف الرابع الابتدائي"),
    ("p5", "الصف الخامس الابتدائي"),
    ("p6", "الصف السادس الابتدائي"),
    ("e1", "الصف الأول الإعدادي"),
    ("e2", "الصف الثاني الإعدادي"),
    ("s1", "الصف الأول الثانوي"),
    ("s2", "الصف الثاني الثانوي"),
    ("s3", "الصف الثالث الثانوي"),
]

NAV = [
    ("../index.html#catalog", "الفهرس", False),
    ("../index.html#ai", "المساعد الذكي", False),
    ("../index.html#reserve", "حجز كتاب", False),
    ("../index.html#honor", "لوحة الشرف", False),
    ("../kids.html", "ركن الأطفال", False),
    ("../inclusion/inclusion.html", "الدمج وأصحاب الهمم", False),
    ("../curriculum/index.html", "منهج المكتبة", True),
    ("../index.html#about", "عن المدرسة", False),
]

HEAD = """<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<link rel="preload" href="../assets/fonts/tajawal-arabic-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../assets/fonts/fonts.css?v=1">
<link rel="stylesheet" href="../assets/header-final.css?v=1">
<link rel="stylesheet" href="assets/style.css?v=1">
<link rel="icon" href="../site/favicon.ico" sizes="any"></head>
<body{bodyattr}>
<a class="skip" href="#cv-main">تخطَّ إلى المحتوى</a>
<header class="hdr-c" dir="rtl">
  <input type="checkbox" id="hdr-c-chk" class="hdr-c__chk">
  <div class="hdr-c__top">
    <p class="hdr-c__gov"><span>محافظة بورسعيد</span><span>إدارة شمال التعليمية</span></p>
    <time class="hdr-c__date" datetime="2026-12-05">الجمعة، 5 ديسمبر 2026</time>
    <label class="hdr-c__burger" for="hdr-c-chk" aria-label="القائمة"><span></span></label>
  </div>
  <div class="hdr-c__band">
    <img class="hdr-c__logo" src="../site/logo.webp" alt="شعار المدرسة" width="56" height="56">
    <div>
      <h1 class="hdr-c__name" id="hdr-school">مكتبة مدرسة مكة المكرمة الرسمية للغات</h1>
      <p class="hdr-c__tag">بوابتك إلى المعرفة والإبداع</p>
    </div>
  </div>

  <nav class="hdr-c__nav" aria-label="القائمة الرئيسية">
    <ul>
{nav}
    </ul>
  </nav>
</header>
<script>(function(){{var t=document.querySelector(".hdr-c__date");if(t){{var d=new Date(),p=function(n){{return(n<10?"0":"")+n}};t.setAttribute("datetime",d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate()));try{{t.textContent=new Intl.DateTimeFormat("ar-EG-u-nu-latn",{{weekday:"long",day:"numeric",month:"long",year:"numeric"}}).format(d)}}catch(e){{}}}}var h=document.getElementById("hdr-school"),c=window.SCHOOL_CONFIG;if(h&&c&&c.school&&c.school.name)h.textContent="مكتبة "+c.school.name;}})();</script>
<div class="cv-bar"><div class="wrap"><a class="brand" href="index.html">منهج المكتبة</a><nav aria-label="مراحل المنهج">{chips}</nav></div></div>
"""

FOOT = """<footer class="cv-foot"><div class="wrap">
<p>مكتبة المدرسة · منهج التربية المكتبية 2026/2027</p>
<p><a href="../index.html">العودة إلى موقع المكتبة</a> · <a href="index.html">كل الصفوف</a></p>
</div></footer>
<script src="../site/school.config.js"></script>
{data}
<script src="assets/curriculum.js?v=1"></script>
</body></html>
"""

def nav_html(current_curriculum=True):
    out = []
    for href, label, cur in NAV:
        if cur:
            out.append('      <li><a href="%s" aria-current="page">%s</a></li>' % (href, label))
        else:
            out.append('      <li><a href="%s">%s</a></li>' % (href, label))
    return "\n".join(out)

def chips(active=None):
    parts = ['<a href="index.html"%s>كل الصفوف</a>' % (' aria-current="page"' if active is None else '')]
    for gid, name in GRADES:
        short = name.replace("الصف ", "").replace("رياض الأطفال ", "KG")
        parts.append('<a href="%s.html"%s>%s</a>' % (gid, ' aria-current="page"' if active == gid else '', short))
    return "".join(parts)

def write(path, text):
    with io.open(path, "w", encoding="utf-8") as f:
        f.write(text)

def main():
    # صفحة الفهرس
    html = HEAD.format(title="منهج المكتبة | مكتبة المدرسة", bodyattr="", nav=nav_html(),
                       chips=chips(None))
    html += '<main id="cv-main" tabindex="-1"><div class="wrap"></div></main>\n'
    html += FOOT.format(data="".join(
        '<script src="assets/data/%s.js?v=1"></script>\n' % g for g, _ in GRADES))
    write(os.path.join(HERE, "index.html"), html)

    # صفحة لكل صف
    for gid, name in GRADES:
        html = HEAD.format(title="منهج المكتبة — %s | مكتبة المدرسة" % name, bodyattr="", nav=nav_html(),
                           chips=chips(gid))
        html += '<main id="cv-main" tabindex="-1" data-grade="%s"><div class="wrap"></div></main>\n' % gid
        html += FOOT.format(data="".join(
            '<script src="assets/data/%s.js?v=1"></script>\n' % g for g, _ in GRADES))
        write(os.path.join(HERE, gid + ".html"), html)
    print("wrote index.html + %d grade pages" % len(GRADES))

if __name__ == "__main__":
    main()
