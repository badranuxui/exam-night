import type { ChapterExtra } from '../../types'

export const webExtras: Record<string, ChapterExtra> = {
  'web/c1': {
    summaryAr: `
# أساسيات الويب وHTML

## 1. طبقة التطبيقات (Application layer)

الـ **application layer** هي الطبقة الأقرب للمستخدم النهائي. وبتعمل كـ **interface** بين التطبيقات والشبكة اللي تحتها.

بروتوكولات طبقة التطبيقات بتتنفذ على **الجهاز المصدر والجهاز الهدف** الاتنين، وبتحدد إزاي البرامج بتبادل البيانات.

بروتوكولات مهمة:

| البروتوكول | الغرض |
|---|---|
| **HTTP / HTTPS** | نقل مستندات hypermedia زي HTML بين المتصفحات والسيرفرات |
| **DNS** | تحويل أسماء الدومينات الودودة للمستخدم إلى IP addresses |
| **FTP** | نقل الملفات |
| **SMTP / IMAP / POP3** | إرسال واستقبال الإيميل |

**HTTPS** هو HTTP مؤمّن بـ **TLS/SSL** (تشفير، تكامل، مصادقة). وبيستخدم عادةً port **443**؛ أما HTTP فبيستخدم port **80**.

## 2. DNS وأسماء الدومينات

**أسماء الدومينات (Domain names)** موجودة عشان تخلي عناوين السيرفرات **ودودة للمستخدم**. البشر بيفتكروا google.com؛ والكمبيوترات بتوجّه الـ traffic بـ **IP address**.

- **DNS (Domain Name System)** هو "دفتر التليفونات" بتاع الإنترنت: بيربط اسم الدومين بـ IP address.
- اسم الدومين بيتقرأ من اليمين للشمال: top-level domain (.com, .org, .edu, .eg)، وبعدين الدومين المسجل، وبعدين الـ subdomains.

## 3. تشريح الـ URL

الـ **URL (Uniform Resource Locator)** هو عنوان لـ resource فريد على الويب.

مثال: https://www.example.com/courses/html/page.html?id=5

| الجزء | المثال | المعنى |
|---|---|---|
| **Scheme** | https | البروتوكول اللي المتصفح لازم يستخدمه |
| **Subdomain** | www | تقسيم فرعي من الدومين |
| **Domain name** | example | اسم المالك المسجّل |
| **Top-level domain (TLD)** | .com | فئة التسجيل |
| **Path** | /courses/html/page.html | المكان بالظبط بتاع الـ resource |
| **Query string** | ?id=5 | parameters إضافية بتتبعت للسيرفر |

أشهر الـ TLDs: .com (تجاري)، .org (منظمة)، .edu (تعليم)، .gov (حكومة)، .net (شبكة).

## 4. إيه هي HTML

**HTML = HyperText Markup Language.** وهي لغة **markup**، مش لغة برمجة: **بتوصف هيكل ومعنى** المحتوى باستخدام **tags**.

الـ HTML **element** عادةً بيكون:

    <tagname attribute="value">content</tagname>

- **Opening tag** — اسم الـ tag بين أقواس angle.
- **Closing tag** — نفس الاسم مع forward slash.
- **Attribute** — معلومات إضافية في الـ opening tag (name="value").
- **Content** — نص أو elements متداخلة.

فيه elements **فاضية (void)** وملها closing tag: br, hr, img, input, meta, link.

## 5. هيكل المستند (Document structure)

    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>My Page</title>
        <link rel="stylesheet" href="style.css">
      </head>
      <body>
        <h1>Hello</h1>
        <p>Welcome to my page.</p>
      </body>
    </html>

| الجزء | الدور |
|---|---|
| **DOCTYPE** | بيقول للمتصفح يستخدم standards mode (HTML5) |
| **html** | الـ root element |
| **head** | Metadata مش بتظهر في الصفحة: title وcharset وlinks وscripts |
| **title** | النص اللي بيظهر في تاب المتصفح |
| **body** | كل حاجة ظاهرة في الصفحة |

## 6. Tags النص والهيكل الأساسية

| الـ Tag | الغرض |
|---|---|
| **h1–h6** | Headings، وh1 هي الأهم |
| **p** | Paragraph |
| **br** | Line break (empty element) |
| **hr** | Horizontal rule (empty element) |
| **strong** | نص مهم (bold، وsemantic) |
| **em** | نص مُركّز عليه (italic، وsemantic) |
| **div** | حاوية block عامة |
| **span** | حاوية inline عامة |
| **a** | Anchor / hyperlink |
| **img** | صورة (empty element) |
| **ul / ol / li** | قائمة unordered / ordered وعناصرها |

### الـ Anchor tag

    <a href="https://example.com">Click here</a>

- **href** هو أهم attribute: بيدي وجهة الرابط.
- **نص الرابط (link text)** هو اللي القارئ بيشوفه ويضغط عليه.
- التنسيق الافتراضي في المتصفح: الروابط غير المزارة **زرقاء وتحتها خط**؛ والمزارة **بنفسجية**.

### الصور (Images)

    <img src="logo.png" alt="Company logo" width="120">

- **src** — مسار الصورة.
- **alt** — نص بديل بيظهر لو الصورة فشلت، وبيقرأه screen readers (accessibility).

## 7. Block مقابل Inline

- **Block** elements بتبدأ في سطر جديد وبتاخد العرض الكامل المتاح: div وp وh1 وul وtable.
- **Inline** elements بتسري جوه النص وبتاخد المساحة اللي محتاجاها بس: span وa وstrong وem وimg.

## 8. الـ Link tag والموارد الخارجية

    <link rel="stylesheet" type="text/css" href="css/style.css">

الـ **link** element (في الـ head) بيعمل علاقة بين المستند الحالي وresource خارجي — وأشهر استخدام ليه هو stylesheet.`,
    examples: [
      {
        title: 'A minimal HTML document',
        kind: 'code',
        language: 'html',
        caption: 'Structure, headings, links and an image.',
        captionAr: 'الهيكل والعناوين والروابط والصورة.',
        code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My First Page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Web Technology</h1>
  <p>This is a <strong>paragraph</strong> with a
     <a href="https://example.com">link</a>.</p>
  <img src="logo.png" alt="Site logo">
  <ul>
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
  </ul>
</body>
</html>`,
        solution: `- \`<!DOCTYPE html>\` selects **HTML5**.
- \`<head>\` holds metadata, the title and the external CSS link.
- \`<body>\` holds visible content.
- \`<h1>\` is the main heading, \`<p>\` a paragraph, \`<a>\` a hyperlink, \`<img>\` an **empty element**, and \`<ul>/<li>\` an unordered list.`,
        solutionAr: `- \`<!DOCTYPE html>\` بتحدد **HTML5**.
- \`<head>\` فيها الـ metadata والعنوان ورابط الـ CSS الخارجي.
- \`<body>\` فيها المحتوى الظاهر.
- \`<h1>\` العنوان الرئيسي، \`<p>\` فقرة، \`<a>\` رابط، \`<img>\` **empty element**، و\`<ul>/<li>\` قائمة غير مرتبة.`,
      },
      {
        title: 'Break down a URL',
        kind: 'problem',
        caption: 'Label every part.',
        captionAr: 'سمّي كل جزء.',
        solution: `URL: \`https://store.example.com:8443/products/item.html?id=42#reviews\`

| Part | Value |
|---|---|
| Scheme | \`https\` |
| Subdomain | \`store\` |
| Domain | \`example\` |
| TLD | \`com\` |
| Port | \`8443\` |
| Path | \`/products/item.html\` |
| Query string | \`id=42\` |
| Fragment | \`reviews\` |

The **query string** sends data to the server; the **fragment** points to a section inside the page and is not sent to the server.`,
        solutionAr: `الـ URL: \`https://store.example.com:8443/products/item.html?id=42#reviews\`

| الجزء | القيمة |
|---|---|
| Scheme | \`https\` |
| Subdomain | \`store\` |
| Domain | \`example\` |
| TLD | \`com\` |
| Port | \`8443\` |
| Path | \`/products/item.html\` |
| Query string | \`id=42\` |
| Fragment | \`reviews\` |

الـ **query string** بتبعت بيانات للسيرفر؛ والـ **fragment** بتشير لجزء داخل الصفحة ومش بتتبعت للسيرفر.`,
      },
    ],
  },

  'web/c2': {
    summaryAr: `
# جداول HTML والنماذج والوسائط

## 1. الجداول (Tables)

الجدول بيتبني **صف صف** باستخدام element الـ **tr**.

| الـ Tag | الغرض |
|---|---|
| **table** | حاوية الجدول |
| **tr** | صف في الجدول (table row) |
| **td** | خلية بيانات (data cell) |
| **th** | خلية رأس (header cell، bold وcentred افتراضياً) |
| **caption** | عنوان/تعليق الجدول |
| **thead** | قسم الرأس (header section) |
| **tbody** | قسم الجسم الأساسي |
| **tfoot** | قسم التذييل (footer section) |

### دمج الخلايا (Spanning cells)

- **colspan="n"** — دمج **n أعمدة** في خلية واحدة.
- **rowspan="n"** — دمج **n صفوف** في خلية واحدة.

### خصائص المسافات (Spacing attributes)

- **cellpadding** — مسافة **جوه** الخلية، بين الحد (border) والمحتوى.
- **cellspacing** — مسافة **بين** الخلايا المتجاورة.

> **حيلة الحفظ:** **padding** جوه، و**spacing** بين.

## 2. النماذج (Forms)

الـ form بيجمع input المستخدم ويبعته للسيرفر.

    <form action="/submit" method="post">
      ...
    </form>

| الـ Attribute | المعنى |
|---|---|
| **action** | الـ URL اللي بيستقبل البيانات |
| **method** | **GET** (البيانات في الـ URL، ظاهرة، محدودة) أو **POST** (البيانات في request body، مش ظاهرة في الـ URL) |
| **name** | بيميز بيانات الـ form |
| **target** | فين تتعرض النتيجة |

**GET مقابل POST**

| GET | POST |
|---|---|
| البيانات بتتضاف للـ URL | البيانات في request body |
| ظاهرة وقابلة للـ bookmark | مش ظاهرة في الـ URL |
| الطول محدود | مفيش حد عملي للطول |
| مينفعش تستخدم لكلمات السر | مناسبة للبيانات الحساسة أو الكبيرة |

## 3. عناصر التحكم في النموذج (Form controls)

| الـ Element | الغرض |
|---|---|
| **input** | عنصر تحكم عام؛ سلوكه بيعتمد على الـ type |
| **textarea** | نص متعدد الأسطر |
| **select / option** | قائمة منسدلة |
| **button** | زر قابل للضغط |
| **label** | تعليق مرتبط بعنصر تحكم (بـ for attribute) |
| **fieldset / legend** | تجميع عناصر التحكم مع عنوان |

أنواع **input** الشائعة:

- **text** — نص في سطر واحد
- **password** — حروف متخفية (masked)
- **email** — بيتحقق من صيغة الإيميل
- **number** — إدخال رقمي مع min/max/step
- **checkbox** — اختيارات متعددة مستقلة
- **radio** — اختيار واحد بالظبط لكل group (نفس الـ **name** بيجمعهم)
- **file** — رفع ملف
- **submit** — إرسال النموذج
- **reset** — إعادة ضبط الحقول
- **date** و**color** و**range** و**hidden**

**Radio مقابل checkbox:** أزرار الـ radio في نفس مجموعة الـ **name** متعارضة (mutually exclusive)؛ أما الـ checkboxes فتسمح بأكتر من اختيار.

## 4. خصائص الـ Input

| الـ Attribute | المعنى |
|---|---|
| **name** | المفتاح اللي بيتبعت مع القيمة |
| **value** | القيمة الافتراضية أو الحالية |
| **placeholder** | تلميح بيظهر جوه الحقل الفاضي |
| **required** | الحقل لازم يتعبأ قبل الإرسال |
| **readonly** | مينفعش يتعدّل لكن بيتبعت مع النموذج |
| **disabled** | مينفعش يتعدّل ومش بيتبعت |
| **maxlength / minlength** | حدود عدد الحروف |
| **min / max / step** | حدود المدخلات الرقمية والتواريخ |

> **فخ الامتحان:** قيم **readonly** بتتبعت مع النموذج؛ أما قيم **disabled** فمش بتتبعت.

## 5. HTML الدلالية (Semantic HTML)

الـ semantic elements بتوصف **المعنى**، مش الشكل بس:

| الـ Element | المعنى |
|---|---|
| **header** | محتوى تمهيدي أو navigation |
| **nav** | روابط التنقل |
| **main** | المحتوى الأساسي المسيطر على الصفحة |
| **section** | تجميع موضوعي (thematic) |
| **article** | محتوى قائم بذاته |
| **aside** | محتوى جانبي (sidebar) |
| **footer** | تذييل الصفحة أو القسم |
| **figure / figcaption** | وسائط مع تعليق |

الفوائد: **accessibility** أفضل، و**SEO** أفضل، وكود أوضح.

## 6. عناصر الوسائط (Media elements)

- **audio** — بيدمج الصوت، مع controls وsource.
- **video** — بيدمج الفيديو، مع controls وwidth/height وsource.
- **source** — بيحدد ملفات وسائط بديلة.
- **iframe** — بيدمج مستند تاني (مثلاً خريطة أو مشغل فيديو).
- **canvas** — سطح رسم بيتحكم فيه JavaScript.

## 7. القوائم (Lists)

- **ul** — قائمة unordered (نقاط).
- **ol** — قائمة ordered (مرقمة).
- **dl / dt / dd** — description list والـ term والـ definition.

كل عناصر القوائم بتستخدم **li** (ما عدا description lists اللي بتستخدم dt وdd).`,
    examples: [
      {
        title: 'Table with colspan and rowspan',
        kind: 'code',
        language: 'html',
        caption: 'Merge cells across columns and rows.',
        captionAr: 'دمج خلايا عبر الأعمدة والصفوف.',
        code: `<table border="1">
  <caption>Student Marks</caption>
  <tr>
    <th rowspan="2">Name</th>
    <th colspan="2">Scores</th>
  </tr>
  <tr>
    <th>Midterm</th>
    <th>Final</th>
  </tr>
  <tr>
    <td>Ali</td>
    <td>18</td>
    <td>42</td>
  </tr>
  <tr>
    <td>Sara</td>
    <td>20</td>
    <td>45</td>
  </tr>
</table>`,
        solution: `- \`rowspan="2"\` makes **Name** span two rows.
- \`colspan="2"\` makes **Scores** span the Midterm and Final columns.
- The second row supplies the two sub-headings under **Scores**.
- Data rows contain one name and two scores each.`,
        solutionAr: `- \`rowspan="2"\` بتخلي **Name** تمتد على صفين.
- \`colspan="2"\` بتخلي **Scores** تمتد على عمودي Midterm و Final.
- الصف التاني بيوفر العنوانين الفرعيين تحت **Scores**.
- صفوف البيانات فيها اسم ودرجتين.`,
      },
      {
        title: 'A form with radio buttons and validation',
        kind: 'code',
        language: 'html',
        caption: 'GET vs POST and required fields.',
        captionAr: 'GET و POST والحقول المطلوبة.',
        code: `<form action="/register" method="post">
  <label for="name">Name</label>
  <input id="name" name="name" type="text" required>

  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>

  <p>Gender:</p>
  <label><input type="radio" name="gender" value="m"> Male</label>
  <label><input type="radio" name="gender" value="f"> Female</label>

  <p>Skills:</p>
  <label><input type="checkbox" name="skills" value="html"> HTML</label>
  <label><input type="checkbox" name="skills" value="css"> CSS</label>

  <button type="submit">Send</button>
</form>`,
        solution: `- \`method="post"\` sends the data in the request **body**, not the URL.
- \`required\` blocks submission while a field is empty.
- The two **radio** inputs share \`name="gender"\`, so only **one** can be selected.
- The **checkboxes** share \`name="skills"\`, so **several** can be selected.
- \`<label for="name">\` links the text to the input with \`id="name"\`.`,
        solutionAr: `- \`method="post"\` بيبعت البيانات في **body** الـ request مش في الـ URL.
- \`required\` بتمنع الإرسال والحقل فاضي.
- الـ **radio** الاتنين نفس \`name="gender"\`، فبيتختار **واحد** بس.
- الـ **checkboxes** نفس \`name="skills"\`، فبيتختار **أكتر من واحد**.
- \`<label for="name">\` بيربط النص بالـ input اللي عنده \`id="name"\`.`,
      },
    ],
  },

  'web/c3': {
    summaryAr: `
# CSS — Cascading Style Sheets

## 1. إيه هي CSS

الـ CSS بتتعامل مع **شكل وإحساس (look and feel)** صفحة الويب: الألوان والخطوط والمسافات والـ layout والخلفيات والتأثيرات.

**المميزات**

- **بتوفر وقت** — اكتب مرة واستخدم في صفحات كتير.
- **صفحات أسرع** — markup متكرر أقل.
- **صيانة سهلة** — تغيير واحد بيحدّث كل الصفحات.
- **قدرة تنسيق أكبر** من HTML attributes.
- **توافق مع أجهزة متعددة** — نفس الـ HTML ممكن يتنسق للشاشة والطباعة والموبايل.
- **معايير الويب** — presentation attributes في HTML بقت deprecated لصالح CSS.

## 2. تلات طرق لإضافة CSS

| النوع | المكان | النطاق | الأولوية |
|---|---|---|---|
| **Inline** | style attribute على الـ element | element واحد | الأعلى (بدون !important) |
| **Internal** | style element في الـ head | صفحة واحدة | متوسطة |
| **External** | link لملف .css | الموقع كله | الأقل، لكنها أفضل ممارسة |

    <h1 style="color: blue;">Inline</h1>

    <style> h1 { color: blue; } </style>

    <link rel="stylesheet" href="style.css">

الـ External CSS مفضّلة لأنها بتفصل المحتوى عن العرض، والمتصفح بيعمل لها cache.

## 3. صيغة CSS

    selector {
      property: value;
    }

مثال:

    p {
      color: #333;
      font-size: 16px;
    }

## 4. الـ Selectors

| الـ Selector | المثال | بيختار إيه |
|---|---|---|
| **Element (type)** | p | كل عناصر p |
| **Class** | .card | كل العناصر اللي عندها class="card" |
| **ID** | #header | العنصر الوحيد اللي عنده id="header" |
| **Universal** | * | كل العناصر |
| **Grouping** | h1, h2, p | كل العناصر المذكورة |
| **Descendant** | div p | p جوه div (بأي عمق) |
| **Child** | div > p | p اللي هو child مباشر لـ div |
| **Adjacent sibling** | h1 + p | الـ p اللي بعد h1 مباشرة |
| **Attribute** | input[type="text"] | الـ inputs اللي عندها الـ attribute ده |
| **Pseudo-class** | a:hover | الروابط وقت الـ hover |
| **Pseudo-element** | p::first-line | أول سطر في الـ paragraph |

- الـ **class** ممكن تتكرر على عناصر كتير (بتتكتب .name).
- الـ **id** لازم تكون فريدة في الصفحة (بتتكتب #name).

## 5. Specificity والـ Cascade

لما القواعد تتعارض، المتصفح بيطبّق بالترتيب:

1. **Importance** — !important بيفوز.
2. **Specificity** — inline > id > class/attribute/pseudo-class > element.
3. **Source order** — القاعدة المتأخرة بتفوز لما الـ specificity تتساوى.

الـ Specificity غالباً بتتكتب كـ triple:

    inline = (1,0,0,0)   id = (0,1,0,0)   class = (0,0,1,0)   element = (0,0,0,1)

**الوراثة (Inheritance):** فيه properties (زي colour وfont) بتتورث من الـ parent للـ child؛ لكن layout properties (زي margin وborder) مش بتتورث.

## 6. الـ Box Model

كل element عبارة عن صندوق من أربع طبقات، من الداخل للخارج:

    content → padding → border → margin

| الطبقة | المعنى |
|---|---|
| **Content** | النص أو الصورة |
| **Padding** | مسافة **جوه** الـ border، حوالين المحتوى |
| **Border** | الحد اللي حوالين الـ padding |
| **Margin** | مسافة **بره** الـ border، بين العناصر |

**box-sizing:**

- **content-box** (الافتراضي) — الـ width بتطبق على المحتوى بس؛ والـ padding والـ border بيتضافوا للإجمالي.
- **border-box** — الـ width بتشمل الـ padding والـ border؛ وأسهل بكتير في الـ layout.

العرض الكلي مع content-box:

    total = width + padding-left + padding-right + border-left + border-right

## 7. Display والـ Positioning

- **display: block** — يبدأ في سطر جديد وياخد العرض الكامل.
- **display: inline** — يسري جوه النص، والـ width/height بيتجاهلوا.
- **display: inline-block** — يسري inline لكن بيقبل width وheight.
- **display: none** — بيشيل العنصر من الـ layout.
- **visibility: hidden** — بيخفيه لكن بيسيب مساحته.

**position:**

| القيمة | السلوك |
|---|---|
| **static** | التدفق الطبيعي الافتراضي |
| **relative** | إزاحة من مكانه الطبيعي؛ والمساحة بتفضل محفوظة |
| **absolute** | بيتحدد بالنسبة لأقرب positioned ancestor |
| **fixed** | بيتحدد بالنسبة للـ viewport؛ وبيفضل ثابت عند الـ scroll |
| **sticky** | relative لحد عتبة scroll، وبعدين fixed |

## 8. Flexbox وGrid

- **Flexbox** (display: flex) — layout أحادي البُعد على main axis. أهم الخصائص: justify-content وalign-items وflex-direction وgap.
- **CSS Grid** (display: grid) — layout ثنائي الأبعاد بصفوف وأعمدة. أهم الخصائص: grid-template-columns وgrid-template-rows وgap.

## 9. التصميم المتجاوب (Responsive design)

- **Media queries** بتطبق styles عند أحجام شاشة معينة:

    @media (max-width: 768px) { ... }

- **Mobile-first** — صمم للشاشات الصغيرة الأول، وبعدين حسّن لفوق.
- **Relative units** — استخدم % وem وrem وvw وvh بدل البكسلات الثابتة.
- **Flexible images** — max-width: 100%.

## 10. الألوان والوحدات

- صيغ الألوان: named و**hex** (#ff0000) و**rgb()** و**rgba()** و**hsl()**.
- الوحدات: **px** (مطلقة)، **%**، **em** (نسبة لخط الـ parent)، **rem** (نسبة لخط الـ root)، **vw/vh** (الـ viewport).`,
    examples: [
      {
        title: 'Specificity showdown',
        kind: 'problem',
        caption: 'Which colour wins?',
        captionAr: 'أنهي لون هيفوز؟',
        solution: `Given:

\`\`\`css
p { color: blue; }
.card p { color: green; }
#main p { color: red; }
p { color: orange; }
\`\`\`

For \`<p>\` inside \`<div id="main" class="card">\`:

- \`p\` → element (0,0,1)
- \`.card p\` → class + element (0,1,1)
- \`#main p\` → ID + element (1,0,1)
- the second \`p\` rule is also (0,0,1) but comes later

Highest specificity is **#main p**, so the text is **red**.

If two rules have equal specificity, the **later** one wins (cascade).`,
        solutionAr: `المعطى:

\`\`\`css
p { color: blue; }
.card p { color: green; }
#main p { color: red; }
p { color: orange; }
\`\`\`

لـ \`<p>\` جوه \`<div id="main" class="card">\`:

- \`p\` → element (0,0,1)
- \`.card p\` → class + element (0,1,1)
- \`#main p\` → ID + element (1,0,1)
- قاعدة \`p\` التانية برضه (0,0,1) لكن متأخرة

الأعلى specificity هي **#main p**، فالنص بيبقى **أحمر**.

لو قاعدتين نفس الـ specificity، **المتأخرة** بتفوز (cascade).`,
      },
      {
        title: 'Flexbox card row',
        kind: 'code',
        language: 'css',
        caption: 'A responsive row that wraps.',
        captionAr: 'صف متجاوب بيلف.',
        code: `.row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  justify-content: space-between;
  align-items: stretch;
}

.card {
  flex: 1 1 220px;
  padding: 16px;
  border: 1px solid #ddd;
  border-radius: 12px;
  box-sizing: border-box;
}

@media (max-width: 600px) {
  .row { flex-direction: column; }
}`,
        solution: `- \`display:flex\` turns the row into a flex container.
- \`flex-wrap:wrap\` lets cards move to the next line.
- \`gap\` spaces the cards.
- \`flex: 1 1 220px\` means grow, shrink, with a 220px base width.
- \`box-sizing: border-box\` keeps padding inside the declared width.
- The **media query** stacks the cards vertically on small screens.`,
        solutionAr: `- \`display:flex\` بيحوّل الصف لـ flex container.
- \`flex-wrap:wrap\` بيسمح للكروت تنزل سطر جديد.
- \`gap\` بيعمل مسافة بين الكروت.
- \`flex: 1 1 220px\` يعني grow و shrink وأساس 220px.
- \`box-sizing: border-box\` بيخلي الـ padding جوه العرض المحدد.
- الـ **media query** بتخلي الكروت تحت بعض على الشاشات الصغيرة.`,
      },
    ],
  },

  'web/c4': {
    summaryAr: `
# JavaScript والـ DOM

## 1. إيه هي JavaScript

**JavaScript** لغة برمجة اتصممت في الأصل للتفاعل مع عناصر صفحات الويب. وهي بتضيف **التفاعل (interactivity)**: التحقق من النماذج والخرائط التفاعلية والرسوم المتحركة والمحتوى الديناميكي.

لما الصفحة تتحمل، وبعد تنزيل HTML وCSS، **JavaScript engine** بتاع المتصفح بينفذ الكود، واللي بيقدر بعدها يعدّل HTML وCSS ويحدّث الواجهة ديناميكياً.

## 2. Client-side مقابل Server-side

| Client-side JavaScript | Server-side JavaScript |
|---|---|
| بيتشغّل في **المتصفح** | بيتشغّل على **السيرفر** |
| بيتعامل مع الصفحة والأحداث | بيوصل لقواعد البيانات ونظام الملفات |
| ظاهر للمستخدم | مخفي عن المستخدم |
| البيئة: المتصفح | البيئة: **Node.js** |

## 3. إضافة JavaScript

- **Internal** — جوه script element:

    <script>
      console.log("Hello");
    </script>

- **External** — ملف مترابط:

    <script src="app.js"></script>

وضع الـ scripts في **آخر الـ body** (أو استخدام defer) بيخلي الـ HTML يتعرض قبل ما الـ script يشتغل.

## 4. المتغيرات وأنواع البيانات

- **let** — block-scoped، وممكن تعيد تعيينها.
- **const** — block-scoped، ومينفعش تعيد تعيينها.
- **var** — function-scoped (أقدم؛ يفضل تتجنبها).

أنواع البيانات: **number, string, boolean, null, undefined, object, symbol, bigint**.

    let age = 21;
    const name = "Sara";
    let isStudent = true;

## 5. العوامل والتحكم في التدفق

- الحسابية: + − * / % **
- المقارنة: == (loose) و=== (strict) و!= و!== و< و> و<= و>=
- المنطقية: && (and) و|| (or) و! (not)

> **فخ الامتحان:** == بتقارن بعد type coercion؛ أما === فبتقارن القيمة **والنوع**. ويفضل تستخدم ===.

التحكم في التدفق:

    if (score >= 50) {
      console.log("Pass");
    } else {
      console.log("Fail");
    }

    for (let i = 0; i < 5; i++) { ... }
    while (condition) { ... }

## 6. الدوال (Functions)

    function add(a, b) {
      return a + b;
    }

    const add = (a, b) => a + b;   // arrow function

الدوال ممكن تاخد parameters وترجع values وتتخزن في متغيرات (first-class functions).

## 7. الـ DOM

الـ **DOM (Document Object Model)** هو تمثيل شجري لمستند HTML. وJavaScript بتستخدمه عشان تقرأ وتغيّر الصفحة.

    document.getElementById("demo").innerHTML = "Hello JavaScript";

طرق شائعة:

| الطريقة | الغرض |
|---|---|
| **getElementById(id)** | تختار عنصر واحد بالـ id |
| **getElementsByClassName(name)** | تختار مجموعة بالـ class |
| **getElementsByTagName(tag)** | تختار مجموعة بالـ tag |
| **querySelector(selector)** | تختار أول تطابق لأي CSS selector |
| **querySelectorAll(selector)** | تختار كل التطابقات |

خصائص شائعة:

- **innerHTML** — محتوى HTML جوه عنصر.
- **textContent** — المحتوى النصي بس.
- **value** — القيمة الحالية لـ input.
- **style** — خصائص التنسيق inline.
- **classList** — إضافة أو إزالة أو toggle للـ classes.

## 8. الأحداث (Events)

الـ **event** هو إجراء أو حدث المتصفح يقدر يكتشفه: click وsubmit وchange وinput وmouseover وkeydown وload.

    button.addEventListener("click", function () {
      alert("Clicked");
    });

ممكن تربط event handlers بـ addEventListener (المفضّل)، أو بـ HTML attributes زي onclick (مش مستحسن).

## 9. التحقق من النماذج (Form validation)

JavaScript بتقدر تتحقق من الـ input **قبل** ما يتبعت للسيرفر، فتدّي feedback فوري وتقلل الحمل على السيرفر.

    function validate() {
      const email = document.getElementById("email").value;
      if (email === "") {
        alert("Email is required");
        return false;
      }
      return true;
    }

    <form onsubmit="return validate()">

**التحقق من جهة العميل مش بديل عن التحقق من جهة السيرفر**، لأن المستخدم ممكن يعطّل JavaScript أو يتخطاها.

## 10. Built-ins مفيدة

- **alert()** و**prompt()** و**confirm()** — رسائل بسيطة.
- **console.log()** — إخراج للتشخيص (debugging).
- **parseInt()** و**parseFloat()** و**Number()** — تحويل النصوص لأرقام.
- **setTimeout()** و**setInterval()** — تنفيذ مؤجل ومتكرر.
- **JSON.parse()** و**JSON.stringify()** — تحويل بين نص JSON والكائنات.`,
    examples: [
      {
        title: 'DOM manipulation',
        kind: 'code',
        language: 'js',
        caption: 'Read input, update text and toggle a class.',
        captionAr: 'اقرأ input وحدّث النص وبدّل class.',
        code: `const input = document.getElementById("name");
const button = document.querySelector("#greet");
const output = document.querySelector(".output");

button.addEventListener("click", () => {
  const value = input.value.trim();

  if (value === "") {
    output.textContent = "Please enter a name.";
    output.classList.add("error");
    return;
  }

  output.textContent = "Hello, " + value + "!";
  output.classList.remove("error");
  output.classList.add("success");
});`,
        solution: `- \`getElementById\` and \`querySelector\` select elements.
- \`addEventListener("click", ...)\` attaches a handler.
- \`input.value\` reads what the user typed; \`trim()\` removes spaces.
- \`textContent\` sets **text** safely (no HTML injection).
- \`classList.add/remove\` changes styling without touching the CSS file.`,
        solutionAr: `- \`getElementById\` و \`querySelector\` بيختاروا العناصر.
- \`addEventListener("click", ...)\` بيربط handler.
- \`input.value\` بيقرأ اللي المستخدم كتبه؛ \`trim()\` بيشيل المسافات.
- \`textContent\` بيحدد **نص** بأمان (من غير HTML injection).
- \`classList.add/remove\` بيغيّر الشكل من غير ما تلمس ملف الـ CSS.`,
      },
      {
        title: 'Form validation with preventDefault',
        kind: 'code',
        language: 'js',
        caption: 'Check the email before submitting.',
        captionAr: 'افحص الإيميل قبل الإرسال.',
        code: `const form = document.querySelector("#signup");
const email = document.querySelector("#email");
const msg = document.querySelector("#msg");

form.addEventListener("submit", (event) => {
  event.preventDefault();          // stop the normal submit

  if (!email.value.includes("@")) {
    msg.textContent = "Invalid email address.";
    return;
  }

  msg.textContent = "Welcome!";
  form.reset();                    // clear the fields
});`,
        solution: `\`preventDefault()\` stops the browser from sending the form immediately, so JavaScript can validate first. The check \`includes("@")\` is a simple client-side test; a real app must **also** validate on the server, because client-side checks can be bypassed. \`form.reset()\` clears the inputs after success.`,
        solutionAr: `\`preventDefault()\` بتمنع المتصفح من إرسال الفورم فورًا، عشان JavaScript تتحقق الأول. الفحص \`includes("@")\` اختبار client-side بسيط؛ لكن أي تطبيق حقيقي لازم **كمان** يتحقق على السيرفر، لأن فحوصات الـ client ممكن تتخطى. \`form.reset()\` بتفضي الحقول بعد النجاح.`,
      },
    ],
  },
}
