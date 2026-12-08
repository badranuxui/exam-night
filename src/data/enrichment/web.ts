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

الـ **link** element (في الـ head) بيعمل علاقة بين المستند الحالي وresource خارجي — وأشهر استخدام ليه هو stylesheet.

## 9. دورة HTTP request/response

الـ HTTP بروتوكول **request/response** وهو **stateless**: كل request مستقلة، والسيرفر مش فاكر اللي قبلها افتراضيًا.

**الـ request** فيه:

- **method** (فعل)،
- **path** وquery string،
- **headers** (metadata زي \`Host\` و\`User-Agent\` و\`Accept\`)،
- **body** اختياري (بيستخدمه POST/PUT).

**الـ response** فيه:

- **status code**،
- **headers** (نوع المحتوى وطوله والـ caching)،
- **body** (HTML أو CSS أو JSON أو صورة…).

أشهر الـ methods:

| Method | الغرض | Safe؟ | Idempotent؟ |
|---|---|---|---|
| **GET** | استرجاع resource | أيوه | أيوه |
| **HEAD** | زي GET لكن headers بس | أيوه | أيوه |
| **POST** | إرسال بيانات وإنشاء resource | لأ | **لأ** |
| **PUT** | استبدال resource بالكامل | لأ | أيوه |
| **PATCH** | تعديل جزئي للـ resource | لأ | لأ (مش مضمون) |
| **DELETE** | حذف resource | لأ | أيوه |

الـ **Safe** معناها "مش بتغيّر حالة السيرفر". والـ **Idempotent** معناها "إرسالها مرتين نفس تأثير مرة". تكرار GET أو DELETE غير ضار، لكن تكرار POST ممكن ينشئ أوردرين — وعشان كده المتصفح بيحذّر قبل إعادة إرسال form.

عائلات الـ status codes:

| المدى | المعنى | أمثلة |
|---|---|---|
| **1xx** | Informational | 100 Continue |
| **2xx** | Success | **200 OK**، 201 Created، 204 No Content |
| **3xx** | Redirection | 301 Moved Permanently، 302 Found، 304 Not Modified |
| **4xx** | Client error | **404 Not Found**، 400 Bad Request، 401 Unauthorized، 403 Forbidden |
| **5xx** | Server error | **500 Internal Server Error**، 503 Service Unavailable |

الفرق المهم: **4xx معناها الـ request غلط؛ و5xx معناها السيرفر فشل**. و\`401\` معناها "مش متوثّق" (مين أنت؟)، و\`403\` معناها "متوثّق لكن مش مسموح" (عارفك، وبرضه ممنوع).

وبما إن HTTP stateless، تسجيل الدخول بيتحفظ بـ **cookies** (توكنات صغيرة السيرفر بيحطها والمتصفح بيرجّعها)، أو **sessions** على السيرفر، أو **tokens** زي JWT.

## 10. الـ DNS resolution خطوة بخطوة

كتابة \`www.example.com\` بتطلق lookup بياخد milliseconds عادةً بسبب الـ caching:

1. **Browser cache** — هل الدومين اتحل قريب؟
2. **OS cache / hosts file** — نظام التشغيل بيشوف الـ cache بتاعه (و\`hosts\` بيقدر يتجاوز الـ DNS بالكامل).
3. **Recursive resolver** (غالبًا بتاع الـ ISP) — لو مش عارف، بيعمل الشغل.
4. **Root server** — بيرد "اسأل سيرفر الـ \`.com\` TLD".
5. **TLD server** — بيرد "اسأل **authoritative** name server بتاع example.com".
6. **Authoritative server** — بيرجع الـ **A record** الفعلي (IPv4) أو **AAAA record** (IPv6).
7. الـ resolver بيـ**cache** الإجابة لمدة **TTL** ويرجّع الـ IP للمتصفح.

بعدها المتصفح بيفتح **TCP connection** للـ IP ده (بورت 80 أو 443)، ويعمل **TLS handshake** لـ HTTPS، ويبعت الـ HTTP request، ويستقبل الـ response.

أنواع السجلات اللي تستاهل تعرفها:

| Record | المعنى |
|---|---|
| **A** | دومين → عنوان IPv4 |
| **AAAA** | دومين → عنوان IPv6 |
| **CNAME** | alias لدومين تاني |
| **MX** | سيرفر البريد للدومين |
| **NS** | الـ authoritative name server |
| **TXT** | نص حر (تحقق، SPF) |

الـ **TTL** (time to live) بيتحكم في مدة صلاحية السجل المخزّن. TTL قصير بيخليك تغيّر السيرفرات بسرعة؛ وTTL طويل بيقلل ترافيك الـ lookup لكن بيبطّأ الانتشار.

## 11. الـ URLs خطوة بخطوة

حلّل \`https://store.example.co.uk:8443/items/list.html?cat=books&page=2#reviews\`:

| الجزء | القيمة |
|---|---|
| Scheme | \`https\` |
| Host | \`store.example.co.uk\` |
| Port | \`8443\` (والافتراضي 443 بيتشال عادةً) |
| Path | \`/items/list.html\` |
| Query string | \`cat=books&page=2\` |
| Fragment | \`#reviews\` |

نقط الامتحان بيسألها:

- الـ **fragment** (\`#reviews\`) بيتعامل معاه **المتصفح**؛ و**عمره ما بيتبعت للسيرفر**.
- الـ **query string** بتبدأ بـ \`?\`؛ والـ parameters بتتفصل بـ \`&\`.
- **\`co.uk\`** public suffix من جزئين؛ و\`example\` هو الدومين المسجل و\`store\` هو الـ subdomain.
- الـ **relative** URL زي \`../img/logo.png\` بيتحل مقابل موقع المستند الحالي؛ والـ **absolute** URL فيه scheme وhost.
- الحروف الخاصة في الـ query لازم تتعمل **percent-encoding**: المسافة تبقى \`%20\`، و\`&\` جوه قيمة تبقى \`%26\`.

## 12. من نص HTML لصفحة مرسومة

المتصفح مش "بيشغّل" HTML؛ هو **بيحلله** لشجرة.

1. **Parse** الـ markup لـ **DOM** (Document Object Model) — شجرة من element nodes.
2. **Fetch** الموارد الخارجية: CSS بيمنع الرسم، والـ scripts ممكن تمنع الـ parsing.
3. **Build the CSSOM** من الـ stylesheets.
4. **دمج DOM + CSSOM** في **render tree** (العناصر الظاهرة بس).
5. **Layout (reflow)** — حساب موضع وحجم كل box.
6. **Paint** — ملء البكسلات.
7. **Composite** — دمج الطبقات على الـ GPU.

أي \`<script>\` من غير \`defer\` أو \`async\` **بيمنع الـ parsing** وقت التحميل والتنفيذ، لأن السكربت ممكن ينادي \`document.write\`. الـ \`defer\` بينفّذ السكربتات بالترتيب **بعد** الـ parsing؛ والـ \`async\` بينفّذها أول ما توصل، **بترتيب عشوائي**. وعشان كده نصيحة الأداء بتقول "حط السكربتات آخر الـ body أو استخدم \`defer\`".

**Semantic HTML** (\`header\`، \`nav\`، \`main\`، \`article\`، \`section\`، \`footer\`) مش بتغيّر الشكل لوحدها، لكنها بتدّي الصفحة **معنى** لقارئات الشاشة ومحركات البحث. صفحة مبنية من عشرين \`<div>\` ممكن تبان نفس الشكل وتكون أسوأ بكتير في الـ accessibility والـ SEO.

نص الـ \`alt\` **ضروري للـ accessibility**: قارئ الشاشة بيقراه، وبيظهر لو الصورة فشلت. والصور الديكورية بس المفروض \`alt=""\` عشان تتجاهلها قارئات الشاشة.

## 13. فخاخ الامتحان

- HTML **markup** مش لغة برمجة — مفيش فيها متغيرات ولا loops ولا منطق.
- **HTTPS = HTTP + TLS**، وبورت **443**؛ والـ HTTP العادي **80**. وHTTPS مش بروتوكول application-layer مختلف بالمعنى بتاع FTP.
- الـ DNS بيربط **الأسماء بعناوين IP**، مش العكس بس؛ والـ reverse lookup محتاج PTR record.
- الـ **fragment** مش بيتبعت للسيرفر؛ لكن الـ **query string** بيتبعت.
- **4xx = client error، و5xx = server error**؛ و\`401 ≠ 403\`.
- **POST مش idempotent**، فتحديث الصفحة ممكن يكرر عملية شراء. والـ GET المفروض عمره ما يغيّر حالة.
- \`<br>\` **line break**، مش paragraph؛ و\`<hr>\` فاصل موضوعي، مش خط ديكوري تستخدمه للمسافات.
- \`strong\`/\`em\` **semantic**؛ و\`b\`/\`i\` شكلية. فضّل الـ semantic.
- **\`img\` محتاج \`alt\`**؛ وهو void element من غير closing tag.
- \`link\` بتتحط في الـ **head**؛ و\`a\` في الـ **body**. دول عناصر مختلفة.
- العناصر الـ block بتبدأ **سطر جديد**؛ والـ inline بتسري في النص.
`,
    examples: [
      {
        title: 'Dissect a URL and an HTTP exchange',
        kind: 'problem',
        caption: 'Name every part, then predict method and status.',
        captionAr: 'سمّي كل جزء، وبعدين توقّع الـ method والـ status.',
        solution: `**URL:** \`https://shop.example.com:8443/cart?id=7&lang=ar#total\`

| Part | Value |
|---|---|
| Scheme | \`https\` |
| Host / subdomain | \`shop.example.com\` |
| Port | \`8443\` |
| Path | \`/cart\` |
| Query | \`id=7&lang=ar\` |
| Fragment | \`#total\` |

The fragment never reaches the server; it only scrolls the browser to an element. The query string **is** sent.

**HTTP exchange.** The browser has already resolved the host with DNS and opened TLS on 8443.

1. \`GET /cart?id=7&lang=ar HTTP/1.1\` with headers \`Host: shop.example.com\`, \`Accept: text/html\`.
2. The server replies \`200 OK\` with the HTML body.

Now a second action: the user submits an order:

3. \`POST /orders\` with the order data in the **body**.
4. Server replies **201 Created** with a \`Location\` header for the new order.
5. The user refreshes the page: the browser warns about resubmitting, because **POST is not idempotent** — a second send could create a duplicate order.

Error cases:

- Requesting \`/missing\` → **404** (client asked for a resource that does not exist).
- Requesting \`/admin\` without login → **401**; logged in but not an admin → **403**.
- The database is down → **500** (server failure, not the client's fault).`,
        solutionAr: `**الـ URL:** \`https://shop.example.com:8443/cart?id=7&lang=ar#total\`

| الجزء | القيمة |
|---|---|
| Scheme | \`https\` |
| Host / subdomain | \`shop.example.com\` |
| Port | \`8443\` |
| Path | \`/cart\` |
| Query | \`id=7&lang=ar\` |
| Fragment | \`#total\` |

الـ fragment عمره ما بيوصل للسيرفر؛ هو بس بيعمل scroll للمتصفح لعنصر معين. أما الـ query string فـ**بيتبعت**.

**تبادل HTTP.** المتصفح يكون حل الـ host بالـ DNS وفتح TLS على 8443.

1. \`GET /cart?id=7&lang=ar HTTP/1.1\` مع headers \`Host: shop.example.com\` و\`Accept: text/html\`.
2. السيرفر بيرد \`200 OK\` مع جسم HTML.

دلوقتي إجراء تاني: المستخدم بيسلّم أوردر:

3. \`POST /orders\` وبيانات الأوردر في الـ **body**.
4. السيرفر بيرد **201 Created** مع header \`Location\` للأوردر الجديد.
5. المستخدم بيعمل refresh: المتصفح بيحذّر من إعادة الإرسال، لأن **POST مش idempotent** — إرسال تاني ممكن يعمل أوردر مكرر.

حالات الخطأ:

- طلب \`/missing\` → **404** (العميل طلب resource مش موجود).
- طلب \`/admin\` من غير تسجيل دخول → **401**؛ ومسجل دخول لكن مش admin → **403**.
- قاعدة البيانات واقعة → **500** (فشل سيرفر، مش غلطة العميل).`,
      },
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

كل عناصر القوائم بتستخدم **li** (ما عدا description lists اللي بتستخدم dt وdd).

## 8. تخطيط الجدول خطوة بخطوة

الجدول شبكة؛ والـ \`colspan\` و\`rowspan\` بيخلوا خلية تشغل أكتر من خانة. والمهارة إنك تعدّ بحيث **كل صف يكون بنفس عدد الأعمدة**.

    <table border="1">
      <caption>Course schedule</caption>
      <tr>
        <th rowspan="2">Day</th>
        <th colspan="3">Morning</th>
      </tr>
      <tr>
        <th>8–10</th><th>10–12</th><th>12–2</th>
      </tr>
      <tr>
        <td>Sat</td><td>Math</td><td>Web</td><td>—</td>
      </tr>
      <tr>
        <td>Sun</td><td>QA</td><td colspan="2">Lab</td>
      </tr>
    </table>

فحص الشبكة:

| الصف | الخلايا | الخانات المستخدمة |
|---|---|---|
| 1 | \`Day\` (rowspan=2) + \`Morning\` (colspan=3) | 1 + 3 = **4** |
| 2 | تلات \`th\` | **3** (خلية Day لسه مكملة من الصف 1) |
| 3 | أربع \`td\` | **4** |
| 4 | \`Sun\` و\`QA\` و\`Lab\` (colspan=2) | 1 + 1 + 2 = **4** |

فالجدول **4 أعمدة**، و\`Morning\` في الصف الأول بتاخد الأعمدة 2–4، والصف التاني بيسيب العمود الأول مشغول بالـ rowspan.

ليه الجداول أداة غلط للتخطيط: الجدول **بيانات جدولية دلاليًا**. استخدام جداول متداخلة لتحديد موضع الصفحة بيكسر تنقل قارئ الشاشة، ويصعّب الـ responsive design، واتعوّض بـ CSS layout. استخدم الجداول للبيانات، والـ CSS للتخطيط.

## 9. إرسال الفورم خطوة بخطوة

معطى:

    <form action="/register" method="post">
      <input name="user" value="ali">
      <input type="password" name="pass" value="1234">
      <input type="checkbox" name="lang" value="en" checked>
      <input type="checkbox" name="lang" value="ar">
    </form>

الضغط على submit بيبعت request لـ \`/register\` بأزواج **name=value** دي:

    user=ali&pass=1234&lang=en

تفصيلتين بيحددوا درجات كتير:

- بس الحقول اللي **ليها \`name\`** هي اللي بتتبعت. لو الـ name ناقص، القيمة تضيع.
- بس الـ checkboxes/radios الـ **المعلّمة** هي اللي بتتبعت؛ وغير المعلّمة مش بتبعت أي حاجة.
- في \`<select multiple>\`، كذا قيمة بتشترك في نفس الاسم.
- قيمة **زرار submit** بتتبعت بس لو الزرار ده هو اللي اتضغط؛ والـ \`reset\` مش بيبعت ولا بيسلّم حاجة.

الـ encoding بيختلف حسب نوع الفورم:

| Enctype | الاستخدام |
|---|---|
| \`application/x-www-form-urlencoded\` (الافتراضي) | بيانات نصية، والمسافات تبقى \`+\` أو \`%20\` |
| \`multipart/form-data\` | **مطلوب** لرفع الملفات |
| \`text/plain\` | للتشخيص بس، مش للاستخدام الحقيقي |

مع **GET**، نفس الأزواج بتروح في الـ URL: \`/register?user=ali&pass=1234&lang=en\`. وكده الباسورد بقى ظاهر في الـ history والـ logs — وده بالظبط سبب إن GET غلط للبيانات الحساسة.

## 10. الـ Constraint Validation خطوة بخطوة

HTML5 بيقدر يتحقق قبل ما الـ request يخرج من المتصفح:

    <input type="email" name="mail" required>
    <input type="number" name="age" min="18" max="60" step="1">
    <input type="text" name="user" minlength="3" maxlength="12" pattern="[A-Za-z]+">
    <input type="url" name="site">
    <input type="date" name="dob" min="2000-01-01">

- \`required\` بيمنع الحقل الفاضي.
- \`type="email"\` بيرفض عنوان مش صحيح؛ و\`type="url"\` بيرفض اللي مش URL.
- \`min\`/\`max\`/\`step\` بتقيد القيم الرقمية والتواريخ.
- \`pattern\` بيطبّق **regular expression** على القيمة كلها.
- \`maxlength\` بيمنع الكتابة أكتر من الحد؛ و\`minlength\` بيمنع القيم الأقصر وقت الإرسال.

**الـ client-side validation راحة، وعمرها ما تكون وسيلة أمان.** أي حد يقدر يشيل الـ attributes من developer tools أو يبعت request بـ \`curl\`. والسيرفر لازم يتحقق من كل حاجة تاني — فحص المتصفح بيحسّن التجربة بس.

\`novalidate\` على الفورم بيعطّل التحقق المدمج؛ و\`formnovalidate\` بيعملها لزرار submit واحد.

## 11. الفورمات المتاحة (Accessible forms)

فورم مش قابل للتشغيل بالكيبورد أو قارئ الشاشة يعتبر مكسور، مش بس غير مريح.

- \`<label for="email">Email</label><input id="email">\` — الـ \`for\` بيطابق \`id\` بتاع الحقل، فالضغط على الـ label بيركّز على الحقل وقارئ الشاشة بيعلن الاسم.
- لفّ الـ input جوه الـ label بيشتغل كمان ومش محتاج زوج \`for\`/\`id\`.
- \`<fieldset>\` + \`<legend>\` بيجمعوا حقول مرتبطة (مثلًا مجموعة radio) ويدّوا المجموعة اسم.
- **الـ placeholder مش label**: بيختفي وقت الكتابة ومش بيتعلن بشكل موثوق.
- حافظ على **tab order** منطقي؛ وما تستخدمش \`tabindex\` بقيمة أكبر من 0.
- الأخطاء لازم تتوصف في **نص**، مش بلون بس.

## 12. الـ Media والـ iframe والـ canvas

**audio / video** بيقبلوا أكتر من \`<source>\` عشان المتصفح يختار صيغة يدعمها:

    <video controls width="480" poster="cover.jpg">
      <source src="clip.mp4" type="video/mp4">
      <source src="clip.webm" type="video/webm">
      Your browser does not support video.
    </video>

- \`controls\` بتظهر واجهة التشغيل؛ من غيرها المستخدم مش شايف حاجة يضغطها.
- \`poster\` هي الصورة الثابتة قبل التشغيل.
- النص البديل بين الوسمين بيظهر بس لو العنصر مش مدعوم.
- \`autoplay\` بيتحظر كتير في المتصفحات إلا لو الفيديو صامت.

**iframe** بيدمج مستند HTML تاني في منطقة مستطيلة. بيستخدم للخرايط وwidgets الدفع وتضمين الفيديو. المخاطر: الصفحة المدمجة ممكن تكون بطيئة أو خبيثة، فاستخدم \`sandbox\` و\`allow\` لتقييدها، وخد بالك إن الصفحات الـ cross-origin مينفعش تتبرمج من الأب (same-origin policy).

**canvas** سطح رسم **bitmap** مفيش جواه DOM: الجافاسكربت بيرسم بكسلات، والنتيجة مش نص متاح أو قابل للتحديد. أما **SVG** فعكس ده: vector، وأشكاله عناصر DOM حقيقية ممكن تتنسّق وتتقرأ.

## 13. فخاخ الامتحان

- **\`colspan\` بتدمج أعمدة (أفقي)؛ و\`rowspan\` بتدمج صفوف (رأسي).** ما تبدلهمش.
- \`cellpadding\` **جوه** الخلية؛ و\`cellspacing\` **بين** الخلايا.
- \`th\` bold وcentred **افتراضيًا**، لكنها مش تنسيق بس — هي بتعلّم **header** للـ accessibility.
- بس الحقول اللي ليها **\`name\`** بتتبعت؛ والـ checkboxes غير المعلّمة مش بتبعت حاجة.
- **رفع الملفات محتاج \`method="post"\` و\`enctype="multipart/form-data"\`.**
- **GET بيحط البيانات في الـ URL**؛ وPOST في الـ body. وGET ممنوع للباسوردات.
- **\`readonly\` بيتبعت؛ و\`disabled\` مش بيتبعت.**
- الـ radio محتاج **نفس \`name\`** عشان يكون مجموعة واحدة؛ والأسماء المختلفة بتعمل مجموعات مستقلة.
- **الـ client-side validation مش أمان**؛ تحقق على السيرفر دايمًا.
- الـ \`placeholder\` تلميح، **مش** بديل عن \`<label>\`.
- \`<iframe>\` بيدمج مستند كامل؛ و\`<canvas>\` bitmap مرسوم بـ JS ومن غير نص متاح.
- الجداول للـ **بيانات**، مش لتخطيط الصفحة.
`,
    examples: [
      {
        title: 'What exactly gets submitted?',
        kind: 'problem',
        caption: 'Predict the payload from the form markup.',
        captionAr: 'توقّع الـ payload من كود الفورم.',
        solution: `Given:

    <form action="/save" method="post" enctype="multipart/form-data">
      <input name="title" value="Report">
      <input name="note" value="hi" disabled>
      <input name="ref" value="A1" readonly>
      <input type="checkbox" name="tags" value="urgent" checked>
      <input type="checkbox" name="tags" value="draft">
      <input type="file" name="attach">
      <button type="submit" name="act" value="save">Save</button>
      <button type="reset">Clear</button>
    </form>

**Included:**

| Field | Sent? | Value |
|---|---|---|
| title | yes | Report |
| note | **no** | disabled fields are not submitted |
| ref | yes | A1 (readonly **is** submitted) |
| tags | one value | \`urgent\` (unchecked \`draft\` sends nothing) |
| attach | yes | the chosen file |
| act | yes | \`save\`, because this submit button was used |

**Excluded:** \`note\` because it is disabled; \`draft\` because it is unchecked; the Clear button because reset never submits.

**Encoding:** the file input forces \`multipart/form-data\`. With the default \`application/x-www-form-urlencoded\` the file contents would not be transmitted correctly. If the method were GET, the same pairs would appear in the URL and the file could not be sent at all.

**Server-side note:** the server must still validate \`title\`, \`ref\` and the file. Disabling a field in HTML is a UI choice, not a security measure — an attacker can send \`note=...\` anyway.`,
        solutionAr: `المعطى:

    <form action="/save" method="post" enctype="multipart/form-data">
      <input name="title" value="Report">
      <input name="note" value="hi" disabled>
      <input name="ref" value="A1" readonly>
      <input type="checkbox" name="tags" value="urgent" checked>
      <input type="checkbox" name="tags" value="draft">
      <input type="file" name="attach">
      <button type="submit" name="act" value="save">Save</button>
      <button type="reset">Clear</button>
    </form>

**اللي بيتضمن:**

| الحقل | بيتبعت؟ | القيمة |
|---|---|---|
| title | أيوه | Report |
| note | **لأ** | الحقول الـ disabled مش بتتبعت |
| ref | أيوه | A1 (الـ readonly **بيتبعت**) |
| tags | قيمة واحدة | \`urgent\` (والـ \`draft\` غير المعلّم مش بيبعت حاجة) |
| attach | أيوه | الملف اللي اتختار |
| act | أيوه | \`save\`، لأن زرار الـ submit ده هو اللي اتضغط |

**المستبعد:** \`note\` لأنه disabled؛ و\`draft\` لأنه مش معلّم؛ وزرار Clear لأن الـ reset عمره ما بيسلّم.

**الـ Encoding:** حقل الملف بيفرض \`multipart/form-data\`. ومع الافتراضي \`application/x-www-form-urlencoded\` محتوى الملف مش هينتقل صح. ولو الـ method كانت GET، نفس الأزواج هتظهر في الـ URL والملف مش هيتحمل خالص.

**ملاحظة سيرفر:** السيرفر لازم يتحقق من \`title\` و\`ref\` والملف برضه. تعطيل حقل في HTML خيار واجهة، مش إجراء أمان — المهاجم يقدر يبعت \`note=...\` برضه.`,
      },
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
- الوحدات: **px** (مطلقة)، **%**، **em** (نسبة لخط الـ parent)، **rem** (نسبة لخط الـ root)، **vw/vh** (الـ viewport).

## 11. الـ Specificity خطوة بخطوة

احسب الفايز لعنصر \`<p id="intro" class="lead">\`:

| القاعدة | الـ Specificity | النقاط |
|---|---|---|
| \`p { color: black }\` | (0,0,1) | 1 |
| \`.lead { color: blue }\` | (0,1,0) | 10 |
| \`#intro { color: green }\` | (1,0,0) | 100 |
| \`p.lead { color: red }\` | (0,1,1) | 11 |
| \`body p.lead { color: orange }\` | (0,1,2) | 12 |

قاعدة الـ **id بتفوز** → green. وإضافة element selectors أكتر (\`body p.lead\`) عمرها ما تغلب id، لأن الـ specificity بتتقارن **عمود بعمود**، مش بالجمع: 100 > 12 رغم إن القاعدة الخاسرة فيها أجزاء أكتر.

الـ inline styles بتغلب كل الـ selectors (\`1,0,0,0\`). و\`!important\` واحدة بتغلب كل الـ declarations العادية، وبعدين الـ \`!important\` بتتقارن مع بعضها بالـ specificity.

**نصيحة عملية:** خلي الـ specificity منخفضة. نسّق بالـ classes، وابعد عن الـ ids في التنسيق، وابعد عن \`!important\` — لأنها بتجبر المطور اللي بعدك إنه يزوّد \`!important\` تانية.

**Inheritance مقابل specificity.** خصائص النص زي \`color\` و\`font-family\` و\`line-height\` **بتتوارث**؛ وخصائص الصندوق زي \`margin\` و\`padding\` و\`border\` **ما بتتوارثش**. والقيمة الموروثة بتخسر لأي قاعدة بتستهدف العنصر مباشرة، حتى لو specificity منخفضة.

## 12. الـ Box Model خطوة بخطوة

معطى:

    .box {
      width: 300px;
      padding: 20px;
      border: 5px solid black;
      margin: 10px;
      box-sizing: content-box;
    }

مع الـ \`content-box\` الافتراضي:

    rendered width  = 300 + 20 + 20 + 5 + 5 = 350px
    rendered height = height + نفس الـ padding والـ border
    space on page   = 350 + 10 + 10 = 370px

مع \`box-sizing: border-box\`:

    rendered width = 300px  (الـ padding والـ border داخلين)
    content width  = 300 − 40 − 10 = 250px

وعشان كده الـ reset الشهير:

    *, *::before, *::after { box-sizing: border-box; }

بيخلي \`width: 100%\` معناها 100% فعلًا، مش 100% + padding + border اللي بيطفح من الأب.

**انهيار الهامش الرأسي (vertical margin collapse)** فخ مرتبط: الهوامش الرأسية المتجاورة ما بتتجمعش، هي **بتنهار** للأكبر. فقرة \`margin-bottom: 20px\` بعدها فقرة \`margin-top: 30px\` المسافة بينهم 30px، مش 50px.

## 13. Flexbox وGrid خطوة بخطوة

**Flexbox** بيوزّع العناصر على محور واحد:

    .nav {
      display: flex;
      justify-content: space-between;  /* main axis */
      align-items: center;             /* cross axis */
      gap: 16px;
    }

- \`justify-content\` بتشتغل على الـ **main axis**؛ و\`align-items\` على الـ **cross axis**.
- \`flex-direction: row\` (الافتراضي) بتخلي الـ main axis أفقي؛ و\`column\` بتخليها رأسي، وساعتها الخاصيتين بيتبادلوا أدوارهم.
- \`flex: 1\` بتخلي العناصر تكبر وتقسّم المساحة الحرة بالتساوي.
- \`gap\` بتعوّض حيل الـ margin بين العناصر.

**Grid** بتتحكم في الصفوف والأعمدة في نفس الوقت:

    .gallery {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
    }

\`repeat(3, 1fr)\` بتعمل تلات أعمدة متساوية؛ و\`1fr\` جزء واحد من المساحة الحرة. ومعرض متجاوب كتير بيحتاجش media query خالص:

    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));

كل عمود على الأقل 200px وبيشارك الباقي؛ والمتصفح بيحط أكبر عدد ممكن في الصف.

قاعدة سريعة: **بُعد واحد → Flexbox؛ بُعدين → Grid.** استخدام Grid لصف أزرار بسيط جائز لكنه أتقل من اللازم؛ واستخدام Flexbox لتخطيط صفحة كاملة بصفوف وأعمدة متحاذية متعب.

## 14. التصميم المتجاوب خطوة بخطوة

ستايلشيت mobile-first بيبدأ بالتخطيط الصغير ويحسّن لفوق:

    .cards { display: grid; grid-template-columns: 1fr; gap: 16px; }

    @media (min-width: 600px) {
      .cards { grid-template-columns: repeat(2, 1fr); }
    }

    @media (min-width: 1000px) {
      .cards { grid-template-columns: repeat(3, 1fr); }
    }

- **Mobile-first** بتستخدم استعلامات \`min-width\`؛ والـ desktop-first بتستخدم \`max-width\`. خلط الاتنين بيعمل فجوات ومفاجآت.
- تاج \`<meta name="viewport" content="width=device-width, initial-scale=1">\` **ضروري**؛ من غيره الموبايلات بتتظاهر إنها بعرض 980px وكل حاجة بتصغر.
- الـ \`rem\` نسبة لحجم خط الـ **root**، فبتحترم إعداد المتصفح بتاع المستخدم. أما \`em\` فنسبة للـ **parent**، فبتتراكم: \`1.2em\` متداخلة ممكن تتضخم. فضّل \`rem\` للـ typography.
- \`max-width: 100%\` على الصور بيمنع الطفح؛ و\`height: auto\` بيحافظ على نسبة الأبعاد.
- استخدم **وحدات نسبية** (\`%\`، \`rem\`، \`vw\`) للعروض والمسافات عشان التخطيطات تتكيف.

**أنهي breakpoint؟** اختار المكان اللي **المحتوى** بيتكسر عنده، مش المكان اللي موبايل معين واقف عنده. الـ breakpoints المبنية على الأجهزة بتقدم بسرعة.

## 15. فخاخ الامتحان

- **Inline CSS بتغلب internal وexternal** (من غير \`!important\`)؛ لكن external أفضل ممارسة للصيانة.
- **الـ class قابلة لإعادة الاستخدام؛ والـ id لازم يكون فريد** في الصفحة.
- الـ specificity بتتقارن **عمود بعمود**، مش بجمع الأرقام.
- **الخصائص الموروثة بتخسر لأي قاعدة مباشرة.** \`color\` بتتوارث؛ و\`margin\` لأ.
- مع \`content-box\`، الـ \`width\` **ما بتشملش** الـ padding والـ border؛ ومع \`border-box\` **بتشملهم**.
- \`display: none\` بتشيل العنصر من التخطيط؛ و\`visibility: hidden\` بتحتفظ بمساحته.
- \`position: absolute\` بتتحسب بالنسبة لأقرب **positioned** ancestor، مش بالضرورة الأب المباشر.
- \`position: fixed\` بالنسبة للـ **viewport**، فبتفضل ثابتة عند الـ scroll.
- \`justify-content\` = الـ **main** axis؛ و\`align-items\` = الـ **cross** axis. وفي اتجاه \`column\` بيتبادلوا.
- Flexbox **1D**؛ وGrid **2D**.
- \`em\` بتتراكم مع التداخل؛ و\`rem\` دايمًا نسبة للـ root.
- الهوامش الرأسية **بتنهار**؛ ما بتتجمعش.
`,
    examples: [
      {
        title: 'Box model arithmetic',
        kind: 'problem',
        caption: 'Compute rendered size under both box-sizing values.',
        captionAr: 'احسب الحجم المرسوم تحت قيمتي box-sizing.',
        solution: `Given:

    .card {
      width: 200px;
      height: 100px;
      padding: 15px;
      border: 2px solid #000;
      margin: 8px;
    }

**With \`content-box\` (default):**

    rendered width  = 200 + 15 + 15 + 2 + 2 = 234px
    rendered height = 100 + 15 + 15 + 2 + 2 = 134px
    horizontal space = 234 + 8 + 8 = 250px

The declared \`width\` applies to the **content** only; padding and border are added on top.

**With \`box-sizing: border-box\`:**

    rendered width  = 200px
    rendered height = 100px
    content width   = 200 − 30 − 4 = 166px
    content height  = 100 − 30 − 4 = 66px

Now the declared width is the **final** box width, and padding/border eat into the content.

**Why it matters.** Three cards with \`width: 33.33%\` in a row:

- with \`content-box\`, each is 33.33% **plus** 30px of padding and 4px of border, so the row overflows and cards wrap;
- with \`border-box\`, each is exactly 33.33% and they fit.

That is why the universal reset \`* { box-sizing: border-box; }\` is standard practice.

**Margins do not collapse here** because the cards sit side by side horizontally; vertical margin collapsing only happens between adjacent vertical margins in normal flow.`,
        solutionAr: `المعطى:

    .card {
      width: 200px;
      height: 100px;
      padding: 15px;
      border: 2px solid #000;
      margin: 8px;
    }

**مع \`content-box\` (الافتراضي):**

    rendered width  = 200 + 15 + 15 + 2 + 2 = 234px
    rendered height = 100 + 15 + 15 + 2 + 2 = 134px
    horizontal space = 234 + 8 + 8 = 250px

الـ \`width\` المعلنة بتطبق على الـ **content** بس؛ والـ padding والـ border بيتزادوا فوقها.

**مع \`box-sizing: border-box\`:**

    rendered width  = 200px
    rendered height = 100px
    content width   = 200 − 30 − 4 = 166px
    content height  = 100 − 30 − 4 = 66px

دلوقتي العرض المعلن هو عرض الصندوق **النهائي**، والـ padding/border بياكلوا من الـ content.

**ليه مهمة.** تلات كروت بـ \`width: 33.33%\` في صف واحد:

- مع \`content-box\`، كل واحد 33.33% **زائد** 30px padding و4px border، فالصف بيطفح والكروت بتلف؛
- مع \`border-box\`، كل واحد 33.33% بالظبط ويدخلوا.

وعشان كده الـ reset الشامل \`* { box-sizing: border-box; }\` ممارسة قياسية.

**الهوامش ما بتنهارش هنا** لأن الكروت جنب بعض أفقيًا؛ وانهيار الهامش الرأسي بيحصل بس بين هوامش رأسية متجاورة في التدفق الطبيعي.`,
      },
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
- **JSON.parse()** و**JSON.stringify()** — تحويل بين نص JSON والكائنات.

## 11. إزاي JavaScript بتشتغل

JavaScript **single-threaded** في المتصفح: **call stack** واحد بينفّذ حاجة واحدة في المرة. والـ asynchrony بتيجي من البيئة، مش من threads متوازية.

- الـ **call stack** بيشيل الدوال اللي بتتنفّذ دلوقتي.
- **Web APIs** (timers، network requests، DOM events) بتشتغل برّا الـ stack.
- لما عملية async تخلص، الـ callback بتاعها بيروح لـ **task queue** (أو microtask queue للـ promises).
- الـ **event loop** بينقل الـ callback من الطابور للـ stack **بس لما الـ stack يبقى فاضي**.

وده بيدّي نتيجة كلاسيكية في الامتحان:

    console.log("A");
    setTimeout(() => console.log("B"), 0);
    console.log("C");

الناتج: **A, C, B** — حتى بتأخير \`0\`، الـ timer callback بيستنى الـ stack الحالي يفضى.

أي loop متزامن طويل **بيجمّد** الصفحة: الكليكات والرسم والـ timers كلهم بيستنوا. والكود الـ async مش بيخلّي الـ CPU أسرع؛ هو بس بيمنع الحجب وقت انتظار الـ I/O.

## 12. الـ Scope والـ Hoisting والـ Closures

- \`var\` **function-scoped** و**بيتعمل لها hoisting** (تتعلن في الأول وتتهيّأ \`undefined\`).
- \`let\` و\`const\` **block-scoped** وبيتعمل لهم hoisting لكن في **temporal dead zone** — استخدامهم قبل التعريف بيرمي \`ReferenceError\`.
- \`const\` بتمنع **إعادة إسناد** الـ binding، مش تعديل الكائن: \`const arr = []; arr.push(1)\` قانوني.

الـ **closure** دالة بتفتكر المتغيرات من الـ scope اللي اتخلقت فيه، حتى بعد ما الـ scope ده يرجع:

    function counter() {
      let count = 0;
      return function () {
        count += 1;
        return count;
      };
    }

    const next = counter();
    next(); // 1
    next(); // 2

كل نداء لـ \`counter()\` بيعمل \`count\` مستقلة. وده أساس الحالة الخاصة (private state) ونمط الـ modules. والـ closures كمان بتفسّر غلطة الـ loop الكلاسيكية مع \`var\`:

    for (var i = 0; i < 3; i++) {
      setTimeout(() => console.log(i), 0);
    }

دي بتطبع **3, 3, 3**، لأن التلات callbacks بيشاركوا نفس \`i\` الـ function-scoped اللي وصلت 3. واستخدام \`let\` بيعمل binding جديد لكل تكرار ويطبع **0, 1, 2**.

## 13. الـ DOM manipulation خطوة بخطوة

معطى:

    <ul id="list">
      <li class="item">HTML</li>
      <li class="item">CSS</li>
    </ul>

ضيف عنصر تالت وميّز الأول:

    const list = document.querySelector("#list");

    const li = document.createElement("li");   // create
    li.className = "item";                     // set class
    li.textContent = "JavaScript";             // set text
    list.appendChild(li);                      // insert

    const first = document.querySelector(".item");
    first.classList.add("active");             // add a class
    first.style.color = "crimson";             // inline style

قواعد الاختيار اللي تستاهل الحفظ:

- \`getElementById\` بترجع **عنصر واحد**؛ و\`getElementsByClassName\` و\`getElementsByTagName\` بيرجعوا **HTMLCollections حية (live)**.
- \`querySelector\` بترجع **أول** تطابق؛ و\`querySelectorAll\` بترجع **NodeList ثابتة (static)**.
- الـ NodeList من \`querySelectorAll\` بتدعم \`forEach\` لكنها **مش array**؛ حوّلها بـ \`Array.from(...)\` لو محتاج \`map\`/\`filter\`.

الـ \`innerHTML\` بيحلل HTML وممكن يكون **خطر أمني** (XSS) لو النص فيه input من المستخدم. أما \`textContent\` فبيحط نص عادي بأمان. فضّل \`textContent\` إلا لو محتاج markup عن قصد.

## 14. الـ Events والـ Bubbling والـ Delegation

الأحداث بتنتشر على تلات مراحل: **capture** (من الجذر لتحت)، ثم **target**، ثم **bubble** (لفوق للجذر). وافتراضيًا الـ handlers بتشتغل في مرحلة الـ **bubbling**.

    document.querySelector("#list").addEventListener("click", (e) => {
      if (e.target.matches("li")) {
        console.log("clicked", e.target.textContent);
      }
    });

وده **event delegation**: listener واحد على الأب بيتعامل مع الكليكات على أي ابن حالي أو مستقبلي. أكفأ من ربط listener بكل عنصر، وبيفضل شغال للعناصر اللي تتضاف بعدين.

- \`e.target\` — العنصر اللي أطلق الحدث.
- \`e.currentTarget\` — العنصر اللي الـ listener بتاعه شغال (الأب هنا).
- \`e.preventDefault()\` — بيمنع الإجراء الافتراضي (اتباع لينك، إرسال فورم).
- \`e.stopPropagation()\` — بيمنع الحدث من الـ bubbling.
- \`addEventListener\` بتسمح بـ **أكتر من** handler؛ و\`onclick\` attribute بتسمح بـ **واحد** بس.

مثال submit:

    form.addEventListener("submit", (e) => {
      if (!form.checkValidity()) {
        e.preventDefault();
        showErrors();
      }
    });

## 15. JSON وfetch

الـ APIs بتبادل نص **JSON**. الـ \`JSON.stringify\` بيحوّل الكائن لنص؛ و\`JSON.parse\` بيرجّع النص كائن. مفاتيح JSON لازم تكون **بين double quotes**، والدوال و\`undefined\` بيتشالوا.

    async function loadUser(id) {
      try {
        const res = await fetch(\`/api/users/\${id}\`);
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        const data = await res.json();
        return data;
      } catch (err) {
        console.error("Failed:", err.message);
        return null;
      }
    }

- \`fetch\` بترجع **promise**؛ و\`await\` بيوقف الدالة، مش الصفحة كلها.
- **\`fetch\` مش بترفض على 404 أو 500** — بترفض على فشل الشبكة بس. ولازم تفحص \`res.ok\` بنفسك. وده فخ امتحان مفضل.
- \`res.json()\` كمان async وبترجع promise.
- دوال \`async\` دايمًا بترجع promise؛ والأخطاء تبقى promises مرفوضة إلا لو اتلقطت.

## 16. فخاخ الامتحان

- **\`==\` بتحوّل الأنواع؛ و\`===\` بتقارن القيمة والنوع.** \`"5" == 5\` صحيح؛ \`"5" === 5\` غلط.
- \`typeof null\` بترجع \`"object"\` — bug تاريخي، مش كائن حقيقي.
- **\`setTimeout(fn, 0)\` مش بتشتغل فورًا**؛ بتشتغل بعد ما الـ stack الحالي يفضى.
- \`var\` function-scoped وبتتعمل لها hoisting؛ و\`let\`/\`const\` block-scoped مع temporal dead zone.
- **\`const\` مش بتخلّي الكائنات غير قابلة للتغيير**، بس الـ binding.
- الـ closures بتلتقط **المتغيرات**، مش القيم؛ وloop الـ \`var\` بيطبع القيمة النهائية.
- \`querySelectorAll\` بترجع NodeList **ثابتة**؛ و\`getElementsByClassName\` بترجع collection **حية**.
- **\`innerHTML\` ممكن يسبب XSS**؛ و\`textContent\` آمن للنص غير الموثوق.
- \`e.target\` هو العنصر اللي اتضغط؛ و\`e.currentTarget\` هو العنصر اللي عليه الـ listener.
- **\`fetch\` بتنجح حتى على 404/500**؛ افحص \`res.ok\`.
- **التحقق من جهة العميل مش أمان**؛ السيرفر لازم يتحقق تاني.
- JavaScript في المتصفح **single-threaded**؛ والـ async مش معناها توازي.
`,
    examples: [
      {
        title: 'Predict the output order',
        kind: 'problem',
        caption: 'Trace the call stack, microtasks and timers.',
        captionAr: 'تتبع الـ call stack والـ microtasks والـ timers.',
        solution: `    console.log("1");

    setTimeout(() => console.log("2"), 0);

    Promise.resolve().then(() => console.log("3"));

    console.log("4");

**Output: 1, 4, 3, 2.**

Trace:

1. \`console.log("1")\` runs synchronously on the call stack → **1**.
2. \`setTimeout(..., 0)\` registers a callback in the **timer/macrotask queue**; it does not run now.
3. \`Promise.resolve().then(...)\` registers a callback in the **microtask queue**; it also does not run now.
4. \`console.log("4")\` runs → **4**.
5. The stack is empty. The event loop drains **all microtasks first** → **3**.
6. Only then does it take the next **macrotask** → **2**.

So the rule is: **synchronous code → microtasks → macrotasks**. A promise callback always beats a timer, even a timer with delay 0.

A follow-up: add

    setTimeout(() => console.log("5"), 0);

after the promise. The timers run in registration order, so the output becomes **1, 4, 3, 2, 5**.

And if the timer callback itself schedules a microtask, that microtask runs before the **next** timer, because the queue is drained after every macrotask.

One more trap: a long synchronous loop delays **everything**, including the 0 ms timer, because the stack never empties. Async code is not faster; it just does not block.`,
        solutionAr: `    console.log("1");

    setTimeout(() => console.log("2"), 0);

    Promise.resolve().then(() => console.log("3"));

    console.log("4");

**الناتج: 1, 4, 3, 2.**

التتبع:

1. \`console.log("1")\` بيتنفّذ متزامن على الـ call stack → **1**.
2. \`setTimeout(..., 0)\` بيسجّل callback في **timer/macrotask queue**؛ مش بيتنفّذ دلوقتي.
3. \`Promise.resolve().then(...)\` بيسجّل callback في **microtask queue**؛ وكمان مش بيتنفّذ دلوقتي.
4. \`console.log("4")\` بيتنفّذ → **4**.
5. الـ stack فضى. الـ event loop بيفرّغ **كل الـ microtasks الأول** → **3**.
6. وبعدين بس بياخد الـ **macrotask** اللي بعده → **2**.

فالقاعدة: **كود متزامن → microtasks → macrotasks**. وcallback الـ promise دايمًا بيسبق الـ timer، حتى timer بتأخير 0.

سؤال تكميلي: ضيف

    setTimeout(() => console.log("5"), 0);

بعد الـ promise. الـ timers بتشتغل بترتيب التسجيل، فالناتج يبقى **1, 4, 3, 2, 5**.

ولو callback الـ timer نفسه جدول microtask، فالـ microtask دي بتشتغل قبل الـ **timer** اللي بعدها، لأن الطابور بيتفرّغ بعد كل macrotask.

فخ تاني: أي loop متزامن طويل بيأخّر **كل حاجة**، بما فيها timer الـ 0 ms، لأن الـ stack عمره ما بيفضى. الكود الـ async مش أسرع؛ هو بس مش بيحجب.`,
      },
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
