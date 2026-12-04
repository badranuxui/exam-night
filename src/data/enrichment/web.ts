import type { ChapterExtra } from '../../types'

export const webExtras: Record<string, ChapterExtra> = {
  'web/c1': {
    summaryAr: `
# أساسيات الويب و HTML

## 1. طبقة التطبيقات
**HTTP** بروتوكول request/response بين الـ client (browser) والـ server. **HTTPS** هو HTTP + **TLS** للتشفير.
- المنافذ: HTTP **80**، HTTPS **443**.
- أهم الـ methods: **GET** (بيجيب بيانات) و **POST** (بيبعت بيانات).

## 2. DNS
**Domain Name System** بيحوّل الاسم (example.com) لـ **IP address**.
- **TLD**: \`.com\`, \`.org\`, \`.eg\`.
- **Domain name**: \`example\`.
- **Subdomain**: \`www\` أو \`mail\`.

## 3. URL
\`https://www.example.com:443/path/page.html?q=html#top\`
- **Scheme**: https.
- **Host**: www.example.com.
- **Port**: 443.
- **Path**: /path/page.html.
- **Query string**: q=html.
- **Fragment**: #top.

## 4. HTML
**HyperText Markup Language** — لغة **structure** مش لغة برمجة.
- **Tag**: \`<p>\`.
- **Element**: \`<p>text</p>\`.
- **Attribute**: \`<img src="a.png" alt="a">\`.
- **Empty element**: \`<br>\`, \`<img>\`, \`<hr>\`, \`<input>\`.

## 5. هيكل الصفحة
\`<!DOCTYPE html>\`, \`<html>\`, \`<head>\` (metadata, title, links), \`<body>\` (المحتوى).

## 6. وسوم مهمة
- \`<h1>…<h6>\` للعناوين.
- \`<p>\` للفقرات.
- \`<a href="…">\` للروابط.
- \`<img src="…" alt="…">\` للصور.
- \`<ul>/<ol>/<li>\` للقوائم.
- \`<div>\` block container، \`<span>\` inline container.

## 7. Block vs Inline
- **Block**: بياخد العرض كله ويبدأ سطر جديد (div, p, h1).
- **Inline**: بياخد قد المحتوى بس (span, a, img).

## 8. link tag
\`<link rel="stylesheet" href="style.css">\` بيربط ملف CSS خارجي.

> **Exam focus:** اعرف أجزاء الـ URL، افرق بين block و inline، واكتب document صحيح.
`,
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
# الجداول والنماذج والوسائط

## 1. الجداول
- \`<table>\` الجدول.
- \`<tr>\` صف.
- \`<th>\` خلية heading.
- \`<td>\` خلية بيانات.
- \`<caption>\` عنوان الجدول.
- \`<thead>/<tbody>/<tfoot>\` تقسيم الأجزاء.

**الدمج**
- \`colspan="n"\` بيدمج **أعمدة**.
- \`rowspan="n"\` بيدمج **صفوف**.

**التباعد**
- \`cellpadding\` مسافة داخل الخلية.
- \`cellspacing\` مسافة بين الخلايا.

## 2. النماذج (Forms)
\`<form action="url" method="get|post">\`
- **GET**: البيانات في الـ URL، مناسبة للبحث.
- **POST**: البيانات في الـ body، مناسبة للبيانات الحساسة.

## 3. عناصر النموذج
- \`<input type="text|password|email|number|date|radio|checkbox|file|submit">\`
- \`<textarea>\` نص طويل.
- \`<select><option>\` قائمة منسدلة.
- \`<button>\` زر.
- \`<label for="id">\` بيربط النص بالحقل.

**Radio vs Checkbox**
- **Radio**: نفس الـ \`name\` → اختيار **واحد**.
- **Checkbox**: اختيار **أكتر من واحد**.

## 4. Attributes
- \`required\`, \`placeholder\`, \`maxlength\`, \`min/max\`, \`pattern\`.
- \`readonly\`: مقروء ومش بيتعدل، لكن **بيتبعت** مع الفورم.
- \`disabled\`: مش بيتعدل و**مش بيتبعت**.

## 5. Semantic HTML
\`<header>\`, \`<nav>\`, \`<main>\`, \`<section>\`, \`<article>\`, \`<aside>\`, \`<footer>\` — معنى واضح للـ browser والـ SEO.

## 6. الوسائط
\`<audio controls>\`, \`<video controls>\`, \`<source>\`, \`<track>\`.

> **Exam focus:** اكتب جدول بـ colspan/rowspan، وفرّق بين GET/POST و radio/checkbox و readonly/disabled.
`,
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
# CSS

## 1. يعني إيه CSS
**Cascading Style Sheets** — بتتحكم في **الشكل** (الألوان، الخطوط، المسافات، الـ layout) بعيد عن الـ HTML.

## 2. طرق الإضافة
1. **Inline**: \`style="color:red"\` (أعلى specificity).
2. **Internal**: \`<style>\` في الـ head.
3. **External**: ملف \`.css\` عن طريق \`<link>\` (الأفضل).

## 3. الصيغة
\`selector { property: value; }\`

## 4. Selectors
- **Element**: \`p\`.
- **Class**: \`.card\`.
- **ID**: \`#header\`.
- **Descendant**: \`div p\`.
- **Child**: \`div > p\`.
- **Pseudo-class**: \`:hover\`, \`:focus\`.
- **Pseudo-element**: \`::before\`.

## 5. Specificity
الترتيب من الأقوى للأضعف:
1. **Inline**.
2. **ID**.
3. **Class / attribute / pseudo-class**.
4. **Element / pseudo-element**.
لو التساوي → **الأحدث** في الترتيب بيفوز (cascade).

## 6. Box model
\`content → padding → border → margin\`.
- \`box-sizing: content-box\` → العرض = content فقط.
- \`box-sizing: border-box\` → العرض شامل padding + border (الأسهل).

## 7. Display و positioning
- \`block\`, \`inline\`, \`inline-block\`, \`none\`.
- \`static, relative, absolute, fixed, sticky\`.

## 8. Flexbox و Grid
- **Flexbox**: توزيع عناصر في اتجاه واحد (\`display:flex\`).
- **Grid**: شبكة صفوف وأعمدة (\`display:grid\`).

## 9. Responsive
\`@media (max-width: 768px) { … }\` — تعديل التصميم حسب حجم الشاشة. Mobile-first بيبدأ بالصغير.

> **Exam focus:** احسب الـ specificity، اشرح box model، واكتب flex/grid بسيط.
`,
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

## 1. JavaScript
لغة **برمجة** بتشتغل في الـ browser (**client-side**) أو على السيرفر (**Node.js**).

## 2. Client-side vs Server-side
- **Client-side**: بتشتغل في المتصفح، بتتفاعل مع المستخدم، ومش آمنة للأسرار.
- **Server-side**: بتشتغل على السيرفر، بتتعامل مع قواعد البيانات والمنطق الحساس.

## 3. الإضافة
- **Inline**: \`onclick="..."\`.
- **Internal**: \`<script>…</script>\`.
- **External**: \`<script src="app.js"></script>\` (الأفضل).

## 4. المتغيرات والأنواع
- \`let\` (متغير), \`const\` (ثابت), \`var\` (قديم).
- الأنواع: \`string\`, \`number\`, \`boolean\`, \`null\`, \`undefined\`, \`object\`, \`array\`.

## 5. العمليات والتحكم
\`+ - * / %\`, \`===\` (strict) vs \`==\` (loose), \`&&\`, \`||\`, \`!\`.
\`if/else\`, \`for\`, \`while\`, \`switch\`.

## 6. الدوال
\`function name(params) { ... }\` أو arrow: \`const f = (x) => x * 2\`.

## 7. الـ DOM
**Document Object Model** — تمثيل شجري للصفحة، وJavaScript بتعدله.
- \`document.getElementById("id")\`.
- \`document.querySelector("css")\`.
- \`element.textContent\` / \`innerHTML\`.
- \`element.classList.add/remove/toggle\`.
- \`element.style.property\`.

## 8. Events
\`element.addEventListener("click", handler)\`.
أحداث شائعة: click, submit, input, change, keydown, load.

## 9. Validation
- **Client-side**: سريع وتجربة أفضل، لكن **مش كافي** أمنيًا.
- **Server-side**: لازم دايًا.
- \`preventDefault()\` بتمنع السلوك الافتراضي (زي submit).

> **Exam focus:** افرق بين == و ===، اكتب DOM manipulation، واربط event listener.
`,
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
