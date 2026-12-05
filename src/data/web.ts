import type { Subject } from '../types'

export const web: Subject = {
  id: 'web',
  name: 'Web Technology',
  nameAr: 'تقنيات الويب',
  code: 'WEB',
  tagline: 'HTTP, HTML, CSS, JavaScript and the DOM.',
  taglineAr: 'HTTP و HTML و CSS و JavaScript والـ DOM.',
  description:
    'How the web works from the ground up: application-layer protocols, URLs and DNS, HTML structure and forms, CSS selectors and the box model, then JavaScript and DOM manipulation — with exam-style questions and explanations.',
  descriptionAr:
    'إزاي الويب بيشتغل من الصفر: بروتوكولات الـ application layer والـ URLs والـ DNS وبنية HTML والفورم والـ CSS selectors والـ box model وبعدها JavaScript والـ DOM — مع أسئلة على نمط الامتحان وشرح لكل إجابة.',
  color: '#0e7490',
  soft: '#e2f3f7',
  icon: 'globe',
  status: 'ready',
  chapters: [
    /* ============================================================
       CHAPTER 1 — Web Fundamentals and HTML Basics
       ============================================================ */
    {
      id: 'c1',
      number: 1,
      title: 'Web Fundamentals and HTML Basics',
      subtitle: 'HTTP, DNS, URLs, document structure and core HTML tags',
      summary: `
# Web Fundamentals and HTML Basics

## 1. The application layer

The **application layer** is the layer closest to the end user. It acts as the **interface** between applications and the underlying network.

Application-layer protocols are implemented on **both** the source and the destination device, and they define how programs exchange data.

Key protocols:

| Protocol | Purpose |
|---|---|
| **HTTP / HTTPS** | Transfer hypermedia documents such as HTML between browsers and servers |
| **DNS** | Translate user-friendly domain names into IP addresses |
| **FTP** | File transfer |
| **SMTP / IMAP / POP3** | Sending and receiving email |

**HTTPS** is HTTP secured with **TLS/SSL** (encryption, integrity, authentication). It normally uses port **443**; HTTP uses port **80**.

## 2. DNS and domain names

**Domain names** exist to make server addresses **user-friendly**. Humans remember google.com; computers route by **IP address**.

- **DNS (Domain Name System)** is the "phone book" of the internet: it maps a domain name to an IP address.
- A **domain name** is read right to left: top-level domain (.com, .org, .edu, .eg), then the registered domain, then subdomains.

## 3. Anatomy of a URL

A **URL (Uniform Resource Locator)** is the address of a unique resource on the web.

Example: https://www.example.com/courses/html/page.html?id=5

| Part | Example | Meaning |
|---|---|---|
| **Scheme** | https | The protocol the browser must use |
| **Subdomain** | www | A subdivision of the domain |
| **Domain name** | example | The registered owner name |
| **Top-level domain (TLD)** | .com | The category of registration |
| **Path** | /courses/html/page.html | Exact location of the resource |
| **Query string** | ?id=5 | Extra parameters sent to the server |

Common TLDs: .com (commercial), .org (organisation), .edu (education), .gov (government), .net (network).

## 4. What HTML is

**HTML = HyperText Markup Language.** It is a **markup** language, not a programming language: it **describes the structure and meaning** of content using **tags**.

An HTML **element** usually has:

    <tagname attribute="value">content</tagname>

- **Opening tag** — tagname in angle brackets.
- **Closing tag** — same name with a forward slash.
- **Attribute** — extra information in the opening tag (name="value").
- **Content** — text or nested elements.

Some elements are **empty** (void) and have no closing tag: br, hr, img, input, meta, link.

## 5. Document structure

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

| Part | Role |
|---|---|
| **DOCTYPE** | Tells the browser to use standards mode (HTML5) |
| **html** | Root element |
| **head** | Metadata not shown in the page: title, charset, links, scripts |
| **title** | Text shown in the browser tab |
| **body** | Everything visible in the page |

## 6. Core text and structure tags

| Tag | Purpose |
|---|---|
| **h1–h6** | Headings, h1 is the most important |
| **p** | Paragraph |
| **br** | Line break (empty element) |
| **hr** | Horizontal rule (empty element) |
| **strong** | Important text (bold, semantic) |
| **em** | Emphasised text (italic, semantic) |
| **div** | Generic block container |
| **span** | Generic inline container |
| **a** | Anchor / hyperlink |
| **img** | Image (empty element) |
| **ul / ol / li** | Unordered / ordered list and list items |

### The anchor tag

    <a href="https://example.com">Click here</a>

- **href** is the most important attribute: it gives the link destination.
- The **link text** is what the reader sees and clicks.
- Default browser styling: unvisited links are **blue and underlined**; visited links are **purple**.

### Images

    <img src="logo.png" alt="Company logo" width="120">

- **src** — the image path.
- **alt** — alternative text shown if the image fails and read by screen readers (accessibility).

## 7. Block vs inline elements

- **Block** elements start on a new line and take the full available width: div, p, h1, ul, table.
- **Inline** elements flow within text and take only the space they need: span, a, strong, em, img.

## 8. The link tag and external resources

    <link rel="stylesheet" type="text/css" href="css/style.css">

The **link** element (in the head) creates a relationship between the current document and an external resource — most commonly a stylesheet.
`,
      keyTerms: [
        { term: 'Application layer', definition: 'The network layer closest to the user, providing protocols that applications use to exchange data.' },
        { term: 'HTTP', definition: 'The application-layer protocol for transferring hypermedia documents such as HTML between browsers and servers.' },
        { term: 'HTTPS', definition: 'HTTP secured with TLS/SSL encryption, normally on port 443.' },
        { term: 'DNS', definition: 'Domain Name System — translates domain names into IP addresses.' },
        { term: 'URL', definition: 'Uniform Resource Locator — the address of a unique resource on the web.' },
        { term: 'TLD', definition: 'Top-level domain such as .com, .org, .edu or .eg.' },
        { term: 'HTML', definition: 'HyperText Markup Language — describes the structure and meaning of web content with tags.' },
        { term: 'Tag', definition: 'Markup that defines an element, usually with an opening and a closing tag.' },
        { term: 'Attribute', definition: 'Extra information inside an opening tag, written as name="value".' },
        { term: 'Empty element', definition: 'An element with no content or closing tag, such as br, hr, img or input.' },
        { term: 'DOCTYPE', definition: 'Declaration that tells the browser which HTML version and rendering mode to use.' },
        { term: 'Anchor tag', definition: 'The a element, which creates a hyperlink using the href attribute.' },
      ],
      formulas: [
        { label: 'Element form', expr: '<tag attribute="value">content</tag>' },
        { label: 'Anchor', expr: '<a href="url">link text</a>' },
        { label: 'Image', expr: '<img src="path" alt="text">' },
        { label: 'HTTP port', expr: '80 (HTTPS: 443)' },
      ],
      hintsAr: [
        { title: 'HTTP و HTTPS', body: 'HTTP بينقل صفحات HTML بين المتصفح والسيرفر. HTTPS هو نفس البروتوكول لكن مشفّر بـ TLS/SSL، وبيكون على بورت 443 بدل 80.' },
        { title: 'أجزاء الـ URL', body: 'Scheme (https) ثم subdomain (www) ثم domain (example) ثم TLD (.com) ثم path ثم query string. لو السؤال بيسأل عن نوع الدومين، .com تجاري و .edu تعليمي و .gov حكومي.' },
        { title: 'Empty elements', body: 'العناصر الفارغة مالهاش closing tag: br و hr و img و input و meta و link. أي عنصر تاني زي p أو h1 أو div لازم يتقفل.' },
      ],
      questions: [
        {
          id: 'web-c1-q1',
          type: 'mcq',
          prompt: 'The application layer is best described as:',
          options: [
            'The layer that routes packets between networks',
            'The layer closest to the end user, interfacing applications with the network',
            'The physical cabling layer',
            'The layer that encrypts all traffic',
          ],
          answer: 1,
          explanation: 'The application layer is closest to the user and provides protocols that applications use to exchange data.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'web-c1-q2',
          type: 'mcq',
          prompt: 'HTTP is an application-layer protocol designed mainly for:',
          options: [
            'Sending email',
            'Transferring hypermedia documents such as HTML',
            'Assigning IP addresses',
            'Compressing images',
          ],
          answer: 1,
          explanation: 'HTTP transfers hypermedia documents between browsers and web servers.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'web-c1-q3',
          type: 'mcq',
          prompt: 'The main purpose of DNS is to:',
          options: [
            'Encrypt web traffic',
            'Translate domain names into IP addresses',
            'Store HTML files',
            'Compress data before transmission',
          ],
          answer: 1,
          explanation: 'DNS is the internet phone book: it maps user-friendly domain names to numeric IP addresses.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'web-c1-q4',
          type: 'mcq',
          prompt: 'In the URL https://www.example.com/page.html, "https" is the:',
          options: ['Domain name', 'Subdomain', 'Scheme', 'Path'],
          answer: 2,
          explanation: 'The scheme is the first part of the URL and indicates the protocol to use.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'web-c1-q5',
          type: 'mcq',
          prompt: 'In the same URL, ".com" is the:',
          options: ['Subdomain', 'Top-level domain', 'File path', 'Query string'],
          answer: 1,
          explanation: '.com is the top-level domain, indicating the category of registration (commercial).',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'web-c1-q6',
          type: 'mcq',
          prompt: 'HTML stands for:',
          options: [
            'HyperText Markup Language',
            'High-Level Text Machine Language',
            'Hyperlink and Text Management Language',
            'Home Tool Markup Language',
          ],
          answer: 0,
          explanation: 'HTML = HyperText Markup Language. It is a markup language describing structure, not a programming language.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'web-c1-q7',
          type: 'mcq',
          prompt: 'Which element contains metadata such as the title and linked stylesheets?',
          options: ['body', 'head', 'main', 'footer'],
          answer: 1,
          explanation: 'The head holds metadata not rendered in the page body: title, charset, links and scripts.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'web-c1-q8',
          type: 'mcq',
          prompt: 'Which element shows text in the browser tab?',
          options: ['h1', 'title', 'header', 'meta'],
          answer: 1,
          explanation: 'The title element in the head supplies the tab and bookmark label.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'web-c1-q9',
          type: 'mcq',
          prompt: 'Which of the following is an empty (void) element?',
          options: ['<p>', '<div>', '<img>', '<h1>'],
          answer: 2,
          explanation: 'img has no content or closing tag; its source is given by the src attribute.',
          difficulty: 'medium',
          source: 'Lecture 1',
        },
        {
          id: 'web-c1-q10',
          type: 'mcq',
          prompt: 'Which attribute of the anchor tag specifies the link destination?',
          options: ['src', 'href', 'alt', 'target'],
          answer: 1,
          explanation: 'href holds the URL the link points to; the link text is what the user clicks.',
          difficulty: 'easy',
          source: 'Lecture 2',
        },
        {
          id: 'web-c1-q11',
          type: 'mcq',
          prompt: 'By default, an unvisited link appears:',
          options: [
            'Green and bold',
            'Blue and underlined',
            'Black and italic',
            'Red and struck through',
          ],
          answer: 1,
          explanation: 'Browsers default to blue underlined unvisited links and purple visited links.',
          difficulty: 'medium',
          source: 'Lecture 2',
        },
        {
          id: 'web-c1-q12',
          type: 'mcq',
          prompt: 'The alt attribute of an image is important because it:',
          options: [
            'Sets the image size',
            'Provides alternative text for accessibility and when the image fails',
            'Changes the image colour',
            'Links the image to a page',
          ],
          answer: 1,
          explanation: 'alt text is read by screen readers and displayed if the image cannot load.',
          difficulty: 'easy',
          source: 'Lecture 2',
        },
        {
          id: 'web-c1-q13',
          type: 'mcq',
          prompt: 'Which element is used to link an external CSS file?',
          options: ['<style>', '<script>', '<link>', '<meta>'],
          answer: 2,
          explanation: 'The link element in the head creates a relationship with an external resource such as a stylesheet.',
          difficulty: 'medium',
          source: 'Lecture 2',
        },
        {
          id: 'web-c1-q14',
          type: 'mcq',
          prompt: 'Which is a block-level element?',
          options: ['span', 'a', 'strong', 'div'],
          answer: 3,
          explanation: 'div is block-level and starts on a new line; span, a and strong are inline.',
          difficulty: 'medium',
          source: 'Lecture 2',
        },
        {
          id: 'web-c1-q15',
          type: 'tf',
          prompt: 'HTML is a programming language.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'HTML is a markup language that describes structure; it has no logic, loops or variables.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'web-c1-q16',
          type: 'tf',
          prompt: 'HTTPS is the encrypted version of HTTP.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'HTTPS wraps HTTP in TLS/SSL, providing encryption, integrity and authentication.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'web-c1-q17',
          type: 'tf',
          prompt: 'The DOCTYPE declaration tells the browser which HTML version and rendering mode to use.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'In HTML5 the short <!DOCTYPE html> switches the browser to standards mode.',
          difficulty: 'medium',
          source: 'Lecture 1',
        },
      ],
      flashcards: [
        { id: 'web-c1-f1', front: 'What does HTTP do?', back: 'Transfers hypermedia documents such as HTML between browsers and web servers.' },
        { id: 'web-c1-f2', front: 'What does DNS do?', back: 'Translates domain names into IP addresses.' },
        { id: 'web-c1-f3', front: 'Parts of a URL?', back: 'Scheme, subdomain, domain name, top-level domain, path and query string.' },
        { id: 'web-c1-f4', front: 'HTML stands for?', back: 'HyperText Markup Language — a markup language, not a programming language.' },
        { id: 'web-c1-f5', front: 'Role of head vs body?', back: 'head holds metadata (title, charset, links); body holds visible content.' },
        { id: 'web-c1-f6', front: 'Which attribute links an anchor?', back: 'href — it gives the destination URL.' },
        { id: 'web-c1-f7', front: 'Which elements are empty?', back: 'br, hr, img, input, meta, link — no content and no closing tag.' },
        { id: 'web-c1-f8', front: 'Block vs inline?', back: 'Block starts on a new line and fills width (div, p). Inline flows in text (span, a, strong).' },
        { id: 'web-c1-f9', front: 'Default link colours?', back: 'Unvisited: blue and underlined. Visited: purple.' },
      ],
    },

    /* ============================================================
       CHAPTER 2 — HTML Tables, Forms and Media
       ============================================================ */
    {
      id: 'c2',
      number: 2,
      title: 'HTML Tables, Forms and Media',
      subtitle: 'Table structure, form controls, input types and semantic HTML',
      summary: `
# HTML Tables, Forms and Media

## 1. Tables

A table is built **one row at a time** with the **tr** element.

| Tag | Purpose |
|---|---|
| **table** | The table container |
| **tr** | Table row |
| **td** | Data cell |
| **th** | Header cell (bold and centred by default) |
| **caption** | Table caption/title |
| **thead** | Header section |
| **tbody** | Main body section |
| **tfoot** | Footer section |

### Spanning cells

- **colspan="n"** — merge **n columns** into one cell.
- **rowspan="n"** — merge **n rows** into one cell.

### Spacing attributes

- **cellpadding** — space **inside** a cell, between the border and the content.
- **cellspacing** — space **between** adjacent cells.

> **Memory hook:** **padding** is inside, **spacing** is between.

## 2. Forms

A form collects user input and sends it to a server.

    <form action="/submit" method="post">
      ...
    </form>

| Attribute | Meaning |
|---|---|
| **action** | The URL that receives the data |
| **method** | **GET** (data in the URL, visible, limited) or **POST** (data in the request body, not shown in the URL) |
| **name** | Identifies the form data |
| **target** | Where to display the response |

**GET vs POST**

| GET | POST |
|---|---|
| Data appended to the URL | Data in the request body |
| Visible and bookmarkable | Not visible in the URL |
| Limited length | No practical length limit |
| Should not be used for passwords | Suitable for sensitive or large data |

## 3. Form controls

| Element | Purpose |
|---|---|
| **input** | Generic control; behaviour depends on type |
| **textarea** | Multi-line text |
| **select / option** | Dropdown list |
| **button** | Clickable button |
| **label** | Caption tied to a control (for attribute) |
| **fieldset / legend** | Group controls with a caption |

Common **input types**:

- **text** — single-line text
- **password** — masked characters
- **email** — validates an email format
- **number** — numeric input with min/max/step
- **checkbox** — multiple independent choices
- **radio** — exactly one choice per group (same **name** groups them)
- **file** — upload a file
- **submit** — submit the form
- **reset** — reset the fields
- **date**, **color**, **range**, **hidden**

**Radio vs checkbox:** radio buttons in the same **name** group are mutually exclusive; checkboxes allow several selections.

## 4. Input attributes

| Attribute | Meaning |
|---|---|
| **name** | Key sent with the value |
| **value** | Default or current value |
| **placeholder** | Hint shown inside an empty field |
| **required** | Field must be filled before submitting |
| **readonly** | Cannot be edited but is submitted |
| **disabled** | Cannot be edited and is not submitted |
| **maxlength / minlength** | Limits on characters |
| **min / max / step** | Limits for numeric and date inputs |

> **Exam trap:** **readonly** values are sent with the form; **disabled** values are not.

## 5. Semantic HTML

Semantic elements describe **meaning**, not just appearance:

| Element | Meaning |
|---|---|
| **header** | Introductory content or navigation |
| **nav** | Navigation links |
| **main** | The dominant content of the page |
| **section** | A thematic grouping |
| **article** | Self-contained content |
| **aside** | Tangential content (sidebar) |
| **footer** | Footer of a page or section |
| **figure / figcaption** | Media with a caption |

Benefits: better **accessibility**, better **SEO**, and clearer code.

## 6. Media elements

- **audio** — embeds sound, with controls and source.
- **video** — embeds video, with controls, width/height and source.
- **source** — specifies alternative media files.
- **iframe** — embeds another document (for example a map or video player).
- **canvas** — drawing surface controlled by JavaScript.

## 7. Lists

- **ul** — unordered (bulleted) list.
- **ol** — ordered (numbered) list.
- **dl / dt / dd** — description list, term and definition.

All list items use **li** (except description lists, which use dt and dd).
`,
      keyTerms: [
        { term: 'tr', definition: 'Table row element.' },
        { term: 'td / th', definition: 'Table data cell / table header cell.' },
        { term: 'colspan', definition: 'Attribute that merges a cell across several columns.' },
        { term: 'rowspan', definition: 'Attribute that merges a cell across several rows.' },
        { term: 'cellpadding', definition: 'Space between a cell border and its content.' },
        { term: 'cellspacing', definition: 'Space between adjacent table cells.' },
        { term: 'form action', definition: 'The URL that receives the submitted form data.' },
        { term: 'GET', definition: 'Form method that appends data to the URL; visible and length-limited.' },
        { term: 'POST', definition: 'Form method that sends data in the request body; not visible in the URL.' },
        { term: 'Radio button', definition: 'An input type where only one option per name group can be selected.' },
        { term: 'Checkbox', definition: 'An input type allowing multiple independent selections.' },
        { term: 'label', definition: 'Caption associated with a form control, improving accessibility.' },
        { term: 'readonly vs disabled', definition: 'Readonly values are submitted; disabled values are not.' },
        { term: 'Semantic HTML', definition: 'Elements such as header, nav, main and article that describe meaning.' },
      ],
      formulas: [
        { label: 'Table row', expr: '<tr><td>...</td></tr>' },
        { label: 'Merge columns', expr: 'colspan="n"' },
        { label: 'Merge rows', expr: 'rowspan="n"' },
        { label: 'Form', expr: '<form action="url" method="post">' },
        { label: 'Radio group', expr: 'same name attribute' },
      ],
      hintsAr: [
        { title: 'padding ولا spacing؟', body: 'cellpadding = المسافة جوه الخلية بين الحدود والمحتوى. cellspacing = المسافة بين الخلايا نفسها. افتكرها: padding جوه، spacing بين.' },
        { title: 'colspan و rowspan', body: 'colspan بندمج أعمدة (خلية واحدة بعرض أكتر من عمود). rowspan بندمج صفوف (خلية واحدة بطول أكتر من صف).' },
        { title: 'GET و POST', body: 'GET بيحط البيانات في الـ URL (ظاهرة ومحدودة الطول). POST بيحطها في جسم الطلب (مش ظاهرة ومناسبة للبيانات الحساسة والكبيرة).' },
        { title: 'radio و checkbox', body: 'الـ radio في نفس مجموعة الـ name بيسمح باختيار واحد بس. الـ checkbox بيسمح بأكتر من اختيار. و readonly بيتبعت مع الفورم، لكن disabled مبيتبعتش.' },
      ],
      questions: [
        {
          id: 'web-c2-q1',
          type: 'mcq',
          prompt: 'Which element creates a table row?',
          options: ['td', 'tr', 'th', 'table'],
          answer: 1,
          explanation: 'tr defines a table row; td and th define cells inside the row.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q2',
          type: 'mcq',
          prompt: 'Which element creates a table header cell?',
          options: ['td', 'th', 'tr', 'caption'],
          answer: 1,
          explanation: 'th marks a header cell, displayed bold and centred by default.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q3',
          type: 'mcq',
          prompt: 'The colspan attribute is used to:',
          options: [
            'Merge rows into one cell',
            'Merge columns into one cell',
            'Set the table border',
            'Add space between cells',
          ],
          answer: 1,
          explanation: 'colspan extends a cell across several columns; rowspan extends it across rows.',
          difficulty: 'medium',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q4',
          type: 'mcq',
          prompt: 'The cellspacing attribute defines:',
          options: [
            'Space between a cell border and its content',
            'Space between adjacent cells',
            'The table width',
            'The font size of cells',
          ],
          answer: 1,
          explanation: 'cellspacing is the gap between cells; cellpadding is the space inside a cell.',
          difficulty: 'medium',
          source: 'Lecture 3',
          hintAr: 'cellspacing = بين الخلايا. cellpadding = جوه الخلية بين الحدود والمحتوى. متلخبطهمش.',
        },
        {
          id: 'web-c2-q5',
          type: 'mcq',
          prompt: 'Which form method appends data to the URL?',
          options: ['POST', 'GET', 'PUT', 'DELETE'],
          answer: 1,
          explanation: 'GET places the data in the query string of the URL, making it visible and length-limited.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q6',
          type: 'mcq',
          prompt: 'Which form method should be used for sending a password?',
          options: ['GET', 'POST', 'HEAD', 'TRACE'],
          answer: 1,
          explanation: 'POST keeps data out of the URL and browser history, which is essential for sensitive information.',
          difficulty: 'medium',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q7',
          type: 'mcq',
          prompt: 'Which input type masks the characters typed by the user?',
          options: ['text', 'password', 'email', 'hidden'],
          answer: 1,
          explanation: 'The password input type displays dots or asterisks instead of the actual characters.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q8',
          type: 'mcq',
          prompt: 'To allow exactly one choice among several options, you should use:',
          options: ['Checkboxes with different names', 'Radio buttons with the same name', 'A text input', 'A submit button'],
          answer: 1,
          explanation: 'Radio buttons sharing the same name form one group where only a single option can be selected.',
          difficulty: 'medium',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q9',
          type: 'mcq',
          prompt: 'Which element provides a multi-line text input?',
          options: ['input type="text"', 'textarea', 'select', 'label'],
          answer: 1,
          explanation: 'textarea allows multiple lines; a text input is single-line.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q10',
          type: 'mcq',
          prompt: 'Which element creates a dropdown list?',
          options: ['select', 'textarea', 'input type="radio"', 'fieldset'],
          answer: 0,
          explanation: 'select contains option elements and renders as a dropdown or list box.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q11',
          type: 'mcq',
          prompt: 'A form control with the disabled attribute:',
          options: [
            'Is submitted but cannot be edited',
            'Is not submitted with the form',
            'Is submitted with a null value',
            'Behaves exactly like readonly',
          ],
          answer: 1,
          explanation: 'Disabled controls are skipped when the form is submitted; readonly controls are still submitted.',
          difficulty: 'hard',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q12',
          type: 'mcq',
          prompt: 'Which element groups related form controls with a caption?',
          options: ['label', 'fieldset with legend', 'div with title', 'form with name'],
          answer: 1,
          explanation: 'fieldset groups controls and legend supplies the group caption.',
          difficulty: 'medium',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q13',
          type: 'mcq',
          prompt: 'Which semantic element represents the dominant content of a page?',
          options: ['aside', 'main', 'footer', 'nav'],
          answer: 1,
          explanation: 'main wraps the primary content; nav is navigation, aside is tangential and footer is closing content.',
          difficulty: 'medium',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q14',
          type: 'mcq',
          prompt: 'Which element embeds an external document inside the current page?',
          options: ['iframe', 'canvas', 'video', 'source'],
          answer: 0,
          explanation: 'iframe creates an inline frame that loads another HTML document.',
          difficulty: 'medium',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q15',
          type: 'tf',
          prompt: 'The cellpadding attribute sets the space between adjacent cells.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'cellpadding is the space inside a cell; cellspacing is the space between cells.',
          difficulty: 'medium',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q16',
          type: 'tf',
          prompt: 'POST sends form data in the request body rather than the URL.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'POST keeps data out of the URL, so it is not visible in the address bar or history.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q17',
          type: 'tf',
          prompt: 'Semantic HTML improves accessibility and SEO.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Elements such as header, nav, main and article communicate structure to assistive technologies and search engines.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
      ],
      flashcards: [
        { id: 'web-c2-f1', front: 'Table structure tags?', back: 'table, tr (row), td (data), th (header), caption, thead, tbody, tfoot.' },
        { id: 'web-c2-f2', front: 'colspan vs rowspan?', back: 'colspan merges columns; rowspan merges rows.' },
        { id: 'web-c2-f3', front: 'cellpadding vs cellspacing?', back: 'cellpadding = space inside a cell; cellspacing = space between cells.' },
        { id: 'web-c2-f4', front: 'GET vs POST?', back: 'GET puts data in the URL (visible, limited). POST puts data in the body (hidden, suitable for sensitive data).' },
        { id: 'web-c2-f5', front: 'Radio vs checkbox?', back: 'Radio: one choice per name group. Checkbox: multiple independent choices.' },
        { id: 'web-c2-f6', front: 'readonly vs disabled?', back: 'Readonly is submitted; disabled is not submitted.' },
        { id: 'web-c2-f7', front: 'Which element makes a dropdown?', back: 'select with option children.' },
        { id: 'web-c2-f8', front: 'Semantic elements?', back: 'header, nav, main, section, article, aside, footer, figure.' },
        { id: 'web-c2-f9', front: 'How do you group form controls?', back: 'fieldset with a legend caption.' },
      ],
    },

    /* ============================================================
       CHAPTER 3 — CSS
       ============================================================ */
    {
      id: 'c3',
      number: 3,
      title: 'CSS — Cascading Style Sheets',
      subtitle: 'Selectors, the box model, specificity, layout and responsive design',
      summary: `
# CSS — Cascading Style Sheets

## 1. What CSS is

CSS handles the **look and feel** of a web page: colours, fonts, spacing, layout, backgrounds and effects.

**Advantages**

- **Saves time** — write once, reuse across many pages.
- **Faster pages** — less repeated markup.
- **Easy maintenance** — one change updates every page.
- **More styling power** than HTML attributes.
- **Multi-device compatibility** — the same HTML can be styled for screen, print and mobile.
- **Web standards** — HTML presentation attributes are deprecated in favour of CSS.

## 2. Three ways to add CSS

| Type | Where | Scope | Priority |
|---|---|---|---|
| **Inline** | style attribute on an element | One element | Highest (without !important) |
| **Internal** | style element in the head | One page | Medium |
| **External** | link to a .css file | Whole site | Lowest, but best practice |

    <h1 style="color: blue;">Inline</h1>

    <style> h1 { color: blue; } </style>

    <link rel="stylesheet" href="style.css">

External CSS is preferred because it separates content from presentation and is cached by the browser.

## 3. CSS syntax

    selector {
      property: value;
    }

Example:

    p {
      color: #333;
      font-size: 16px;
    }

## 4. Selectors

| Selector | Example | Selects |
|---|---|---|
| **Element (type)** | p | All p elements |
| **Class** | .card | All elements with class="card" |
| **ID** | #header | The single element with id="header" |
| **Universal** | * | Every element |
| **Grouping** | h1, h2, p | All listed elements |
| **Descendant** | div p | p inside div (any depth) |
| **Child** | div > p | p that is a direct child of div |
| **Adjacent sibling** | h1 + p | The p immediately after an h1 |
| **Attribute** | input[type="text"] | Inputs with that attribute |
| **Pseudo-class** | a:hover | Links while hovered |
| **Pseudo-element** | p::first-line | The first line of a paragraph |

- A **class** can be reused on many elements (written .name).
- An **id** must be unique on the page (written #name).

## 5. Specificity and the cascade

When rules conflict, the browser applies, in order:

1. **Importance** — !important wins.
2. **Specificity** — inline > id > class/attribute/pseudo-class > element.
3. **Source order** — the later rule wins when specificity is equal.

Specificity is often written as a triple:

    inline = (1,0,0,0)   id = (0,1,0,0)   class = (0,0,1,0)   element = (0,0,0,1)

**Inheritance:** some properties (colour, font) inherit from parent to child; layout properties (margin, border) do not.

## 6. The box model

Every element is a box made of four layers, from inside out:

    content → padding → border → margin

| Layer | Meaning |
|---|---|
| **Content** | The text or image |
| **Padding** | Space **inside** the border, around the content |
| **Border** | The edge around padding |
| **Margin** | Space **outside** the border, between elements |

**box-sizing:**

- **content-box** (default) — width applies to content only; padding and border add to the total.
- **border-box** — width includes padding and border; much easier for layout.

Total width with content-box:

    total = width + padding-left + padding-right + border-left + border-right

## 7. Display and positioning

- **display: block** — starts on a new line, full width.
- **display: inline** — flows in text, width/height ignored.
- **display: inline-block** — flows inline but accepts width and height.
- **display: none** — removes the element from layout.
- **visibility: hidden** — hides it but keeps its space.

**position:**

| Value | Behaviour |
|---|---|
| **static** | Default normal flow |
| **relative** | Offset from its normal position; space is kept |
| **absolute** | Positioned relative to the nearest positioned ancestor |
| **fixed** | Positioned relative to the viewport; stays on scroll |
| **sticky** | Relative until a scroll threshold, then fixed |

## 8. Flexbox and Grid

- **Flexbox** (display: flex) — one-dimensional layout along a main axis. Key properties: justify-content, align-items, flex-direction, gap.
- **CSS Grid** (display: grid) — two-dimensional layout with rows and columns. Key properties: grid-template-columns, grid-template-rows, gap.

## 9. Responsive design

- **Media queries** apply styles at certain screen sizes:

    @media (max-width: 768px) { ... }

- **Mobile-first** — design for small screens first, then enhance upward.
- **Relative units** — %, em, rem, vw, vh instead of fixed pixels.
- **Flexible images** — max-width: 100%.

## 10. Colours and units

- Colour formats: named, **hex** (#ff0000), **rgb()**, **rgba()**, **hsl()**.
- Units: **px** (absolute), **%**, **em** (relative to parent font), **rem** (relative to root font), **vw/vh** (viewport).
`,
      keyTerms: [
        { term: 'CSS', definition: 'Cascading Style Sheets — controls the presentation and layout of HTML.' },
        { term: 'Inline CSS', definition: 'Styles applied with the style attribute on a single element; highest priority.' },
        { term: 'Internal CSS', definition: 'Styles placed in a style element in the document head.' },
        { term: 'External CSS', definition: 'Styles in a separate .css file linked with the link element; best practice.' },
        { term: 'Class selector', definition: 'Selects elements by class using a dot, e.g. .card; reusable.' },
        { term: 'ID selector', definition: 'Selects the unique element with an id using #; should appear once per page.' },
        { term: 'Specificity', definition: 'The weight that decides which conflicting rule wins: inline > id > class > element.' },
        { term: 'Box model', definition: 'content → padding → border → margin, the four layers of every element box.' },
        { term: 'box-sizing', definition: 'Controls whether width includes padding and border (border-box) or not (content-box).' },
        { term: 'Flexbox', definition: 'A one-dimensional layout system along a main axis.' },
        { term: 'CSS Grid', definition: 'A two-dimensional layout system with rows and columns.' },
        { term: 'Media query', definition: 'A conditional block that applies styles at specified screen sizes or media types.' },
      ],
      formulas: [
        { label: 'Rule syntax', expr: 'selector { property: value; }' },
        { label: 'Class selector', expr: '.classname' },
        { label: 'ID selector', expr: '#idname' },
        { label: 'Box model', expr: 'content + padding + border + margin' },
        { label: 'content-box width', expr: 'width + padding + border' },
        { label: 'Media query', expr: '@media (max-width: 768px) { ... }' },
      ],
      hintsAr: [
        { title: 'الترتيب في الـ CSS', body: 'لو قواعد متعارضة: !important الأول، بعدين specificity (inline > id > class > element)، وأخيرًا ترتيب الكتابة (اللي بعد بيكسب لو التساوي).' },
        { title: 'الـ Box Model', body: 'من جوه لبره: content ثم padding ثم border ثم margin. وافتكر إن border-box بيخلي width شامل الـ padding والـ border، وده أسهل في التصميم.' },
        { title: 'Inline ولا External؟', body: 'الـ inline أعلى أولوية لكنه وحش للصيانة. الـ external أفضل ممارسة لأنه بيفصل المحتوى عن التنسيق وبيتخزن في الكاش. الـ internal للصفحة الواحدة.' },
      ],
      questions: [
        {
          id: 'web-c3-q1',
          type: 'mcq',
          prompt: 'CSS is mainly responsible for:',
          options: [
            'The structure of the page',
            'The look and feel of the page',
            'Server-side logic',
            'Database queries',
          ],
          answer: 1,
          explanation: 'CSS controls presentation: colours, fonts, spacing and layout. HTML provides structure.',
          difficulty: 'easy',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q2',
          type: 'mcq',
          prompt: 'Which is NOT an advantage of CSS?',
          options: [
            'Reusing one stylesheet across pages',
            'Easy global maintenance',
            'Executing logic on the server',
            'Optimising content for multiple devices',
          ],
          answer: 2,
          explanation: 'Server-side logic is not CSS. CSS is purely presentation.',
          difficulty: 'medium',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q3',
          type: 'mcq',
          prompt: 'Which method of adding CSS has the highest priority?',
          options: ['External stylesheet', 'Internal style element', 'Inline style attribute', 'Browser default'],
          answer: 2,
          explanation: 'Inline styles override internal and external rules unless !important is used.',
          difficulty: 'medium',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q4',
          type: 'mcq',
          prompt: 'Which method is considered best practice for a multi-page site?',
          options: ['Inline CSS', 'Internal CSS', 'External CSS', 'HTML attributes'],
          answer: 2,
          explanation: 'External CSS separates content from presentation and is cached and reused across all pages.',
          difficulty: 'easy',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q5',
          type: 'mcq',
          prompt: 'The selector .card targets:',
          options: [
            'An element with id="card"',
            'All elements with class="card"',
            'All card elements',
            'The first card element only',
          ],
          answer: 1,
          explanation: 'A dot prefix selects by class and applies to every element carrying that class.',
          difficulty: 'easy',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q6',
          type: 'mcq',
          prompt: 'The selector #header targets:',
          options: [
            'All elements with class header',
            'The element with id="header"',
            'Every header element',
            'The first child of header',
          ],
          answer: 1,
          explanation: 'The # prefix selects by id, which should be unique on the page.',
          difficulty: 'easy',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q7',
          type: 'mcq',
          prompt: 'Which selector has the highest specificity?',
          options: ['p', '.note', '#main', 'div p'],
          answer: 2,
          explanation: 'ID selectors outrank classes, which outrank element selectors.',
          difficulty: 'medium',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q8',
          type: 'mcq',
          prompt: 'The correct order of the box model from inside out is:',
          options: [
            'margin → border → padding → content',
            'content → padding → border → margin',
            'content → border → padding → margin',
            'padding → content → margin → border',
          ],
          answer: 1,
          explanation: 'Content is innermost, then padding, then the border, then the outer margin.',
          difficulty: 'medium',
          source: 'CSS Lecture',
          hintAr: 'من جوه لبره: content ثم padding ثم border ثم margin. لو حفظتها بالترتيب ده مش هتتلخبط.',
        },
        {
          id: 'web-c3-q9',
          type: 'mcq',
          prompt: 'With box-sizing: border-box, the declared width includes:',
          options: [
            'Content only',
            'Content plus padding plus border',
            'Margin only',
            'Padding only',
          ],
          answer: 1,
          explanation: 'border-box makes width and height include padding and border, simplifying layout maths.',
          difficulty: 'medium',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q10',
          type: 'mcq',
          prompt: 'Which display value removes an element from the layout entirely?',
          options: ['visibility: hidden', 'display: none', 'display: block', 'opacity: 0'],
          answer: 1,
          explanation: 'display: none removes the element and frees its space; visibility: hidden keeps the space.',
          difficulty: 'medium',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q11',
          type: 'mcq',
          prompt: 'position: fixed positions an element relative to:',
          options: [
            'Its parent element',
            'The viewport',
            'The nearest positioned ancestor',
            'Its normal flow position',
          ],
          answer: 1,
          explanation: 'Fixed elements stay in the same place in the viewport even when the page scrolls.',
          difficulty: 'medium',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q12',
          type: 'mcq',
          prompt: 'Which property creates a one-dimensional layout along a main axis?',
          options: ['display: grid', 'display: flex', 'float: left', 'position: absolute'],
          answer: 1,
          explanation: 'Flexbox arranges items in a single row or column; Grid handles two dimensions.',
          difficulty: 'medium',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q13',
          type: 'mcq',
          prompt: 'Which CSS feature applies styles only at certain screen sizes?',
          options: ['Pseudo-class', 'Media query', 'Keyframes', 'Variable'],
          answer: 1,
          explanation: 'Media queries such as @media (max-width: 768px) enable responsive design.',
          difficulty: 'easy',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q14',
          type: 'mcq',
          prompt: 'The rem unit is relative to:',
          options: [
            'The parent element font size',
            'The root element font size',
            'The viewport width',
            'The element width',
          ],
          answer: 1,
          explanation: 'rem is relative to the root (html) font size; em is relative to the parent font size.',
          difficulty: 'medium',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q15',
          type: 'tf',
          prompt: 'Inline CSS is the recommended approach for large websites.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Inline CSS is hard to maintain and duplicates rules; external stylesheets are recommended.',
          difficulty: 'easy',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q16',
          type: 'tf',
          prompt: 'An ID should be unique within an HTML page.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'IDs must be unique; classes can be reused on many elements.',
          difficulty: 'easy',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q17',
          type: 'tf',
          prompt: 'Padding is the space outside the border, while margin is the space inside it.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'It is the reverse: padding is inside the border, margin is outside it.',
          difficulty: 'medium',
          source: 'CSS Lecture',
        },
      ],
      flashcards: [
        { id: 'web-c3-f1', front: 'Three ways to add CSS?', back: 'Inline (style attribute), internal (style in head), external (linked .css file).' },
        { id: 'web-c3-f2', front: 'Which CSS method wins?', back: 'Inline > internal/external, unless !important is used.' },
        { id: 'web-c3-f3', front: 'Class vs ID selector?', back: '.class is reusable; #id is unique per page and more specific.' },
        { id: 'web-c3-f4', front: 'Specificity order?', back: 'Inline > ID > class/attribute/pseudo-class > element.' },
        { id: 'web-c3-f5', front: 'Box model layers?', back: 'content → padding → border → margin.' },
        { id: 'web-c3-f6', front: 'border-box vs content-box?', back: 'border-box includes padding and border in width; content-box does not.' },
        { id: 'web-c3-f7', front: 'display: none vs visibility: hidden?', back: 'none removes the element and its space; hidden keeps the space.' },
        { id: 'web-c3-f8', front: 'Flexbox vs Grid?', back: 'Flexbox is one-dimensional; Grid is two-dimensional.' },
        { id: 'web-c3-f9', front: 'What is a media query?', back: 'A conditional block that applies CSS at given screen sizes or media types.' },
        { id: 'web-c3-f10', front: 'em vs rem?', back: 'em is relative to the parent font size; rem is relative to the root font size.' },
      ],
    },

    /* ============================================================
       CHAPTER 4 — JavaScript and the DOM
       ============================================================ */
    {
      id: 'c4',
      number: 4,
      title: 'JavaScript and the DOM',
      subtitle: 'Variables, functions, events, DOM manipulation and form validation',
      summary: `
# JavaScript and the DOM

## 1. What JavaScript is

**JavaScript** is a programming language initially designed to interact with elements of web pages. It adds **interactivity**: form validation, interactive maps, animated charts, dynamic content.

When a page loads, after HTML and CSS are downloaded, the browser's **JavaScript engine** executes the code, which can then modify HTML and CSS to update the interface dynamically.

## 2. Client-side vs server-side

| Client-side JavaScript | Server-side JavaScript |
|---|---|
| Runs in the **browser** | Runs on the **server** |
| Manipulates the page, handles events | Accesses databases and the file system |
| Visible to the user | Hidden from the user |
| Environment: browser | Environment: **Node.js** |

## 3. Adding JavaScript

- **Internal** — inside a script element:

    <script>
      console.log("Hello");
    </script>

- **External** — linked file:

    <script src="app.js"></script>

Placing scripts at the **end of the body** (or using defer) lets the HTML render before the script runs.

## 4. Variables and data types

- **let** — block-scoped, can be reassigned.
- **const** — block-scoped, cannot be reassigned.
- **var** — function-scoped (older; avoid).

Data types: **number, string, boolean, null, undefined, object, symbol, bigint**.

    let age = 21;
    const name = "Sara";
    let isStudent = true;

## 5. Operators and control flow

- Arithmetic: + − * / % **
- Comparison: == (loose), === (strict), != , !== , < , > , <= , >=
- Logical: && (and), || (or), ! (not)

> **Exam trap:** == compares after type coercion; === compares value **and** type. Prefer ===.

Control flow:

    if (score >= 50) {
      console.log("Pass");
    } else {
      console.log("Fail");
    }

    for (let i = 0; i < 5; i++) { ... }
    while (condition) { ... }

## 6. Functions

    function add(a, b) {
      return a + b;
    }

    const add = (a, b) => a + b;   // arrow function

Functions can take parameters, return values, and be stored in variables (first-class functions).

## 7. The DOM

The **DOM (Document Object Model)** is a tree representation of the HTML document. JavaScript uses it to read and change the page.

    document.getElementById("demo").innerHTML = "Hello JavaScript";

Common methods:

| Method | Purpose |
|---|---|
| **getElementById(id)** | Select one element by id |
| **getElementsByClassName(name)** | Select a collection by class |
| **getElementsByTagName(tag)** | Select a collection by tag |
| **querySelector(selector)** | Select the first match of any CSS selector |
| **querySelectorAll(selector)** | Select all matches |

Common properties:

- **innerHTML** — HTML content inside an element.
- **textContent** — text content only.
- **value** — the current value of an input.
- **style** — inline style properties.
- **classList** — add, remove or toggle classes.

## 8. Events

An **event** is an action or occurrence the browser can detect: click, submit, change, input, mouseover, keydown, load.

    button.addEventListener("click", function () {
      alert("Clicked");
    });

Event handlers can be attached with addEventListener (preferred), or with HTML attributes such as onclick (not recommended).

## 9. Form validation

JavaScript can validate input **before** it is sent to the server, giving instant feedback and reducing server load.

    function validate() {
      const email = document.getElementById("email").value;
      if (email === "") {
        alert("Email is required");
        return false;
      }
      return true;
    }

    <form onsubmit="return validate()">

**Client-side validation is not a substitute for server-side validation**, because the user can disable or bypass JavaScript.

## 10. Useful built-ins

- **alert()**, **prompt()**, **confirm()** — simple dialogs.
- **console.log()** — debugging output.
- **parseInt()**, **parseFloat()**, **Number()** — convert strings to numbers.
- **setTimeout()**, **setInterval()** — delayed and repeated execution.
- **JSON.parse()**, **JSON.stringify()** — convert between JSON text and objects.
`,
      keyTerms: [
        { term: 'JavaScript', definition: 'A programming language that adds interactivity and dynamic behaviour to web pages.' },
        { term: 'Client-side JavaScript', definition: 'JavaScript executed in the browser, manipulating the page and responding to events.' },
        { term: 'Node.js', definition: 'A server-side JavaScript runtime that can access databases and the file system.' },
        { term: 'let', definition: 'Block-scoped variable that can be reassigned.' },
        { term: 'const', definition: 'Block-scoped variable that cannot be reassigned.' },
        { term: 'Strict equality', definition: 'The === operator, which compares both value and type without coercion.' },
        { term: 'DOM', definition: 'Document Object Model — a tree representation of the HTML document used by JavaScript.' },
        { term: 'getElementById', definition: 'DOM method that selects a single element by its id.' },
        { term: 'querySelector', definition: 'DOM method that returns the first element matching a CSS selector.' },
        { term: 'innerHTML', definition: 'Property that gets or sets the HTML content inside an element.' },
        { term: 'Event', definition: 'An action such as a click or submit that JavaScript can respond to.' },
        { term: 'addEventListener', definition: 'Method that attaches an event handler to an element.' },
        { term: 'Client-side validation', definition: 'Checking form input in the browser before submission; must be backed by server-side validation.' },
      ],
      formulas: [
        { label: 'Select by id', expr: 'document.getElementById("id")' },
        { label: 'Select first match', expr: 'document.querySelector("css")' },
        { label: 'Change content', expr: 'element.innerHTML = "text"' },
        { label: 'Attach event', expr: 'element.addEventListener("click", fn)' },
        { label: 'Strict equality', expr: 'a === b' },
      ],
      hintsAr: [
        { title: '== ولا ===؟', body: '== بتقارن بعد تحويل النوع (type coercion)، و === بتقارن القيمة والنوع مع بعض. الأفضل دايمًا تستخدم === عشان تتجنب نتائج غريبة زي "5" == 5.' },
        { title: 'الـ DOM', body: 'الـ DOM شجرة تمثل صفحة HTML. JavaScript بتستخدمها عشان تقرأ وتعدل الصفحة. أشهر الطرق: getElementById و querySelector و querySelectorAll.' },
        { title: 'Client-side validation', body: 'التحقق في المتصفح بييدي رد فعل سريع ويقلل الحمل على السيرفر، لكنه مش كافي لوحده لأن المستخدم يقدر يعطّل JavaScript. لازم يبقى معاه تحقق على السيرفر.' },
      ],
      questions: [
        {
          id: 'web-c4-q1',
          type: 'mcq',
          prompt: 'JavaScript was initially designed to:',
          options: [
            'Style web pages',
            'Interact with elements of web pages and add interactivity',
            'Store data in databases',
            'Define the structure of a page',
          ],
          answer: 1,
          explanation: 'JavaScript adds behaviour and interactivity; HTML gives structure and CSS gives style.',
          difficulty: 'easy',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q2',
          type: 'mcq',
          prompt: 'Client-side JavaScript runs:',
          options: [
            'On the web server',
            'In the web browser',
            'In the database engine',
            'In the operating system kernel',
          ],
          answer: 1,
          explanation: 'Client-side code executes in the browser; server-side code runs on the server (for example Node.js).',
          difficulty: 'easy',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q3',
          type: 'mcq',
          prompt: 'Which environment is commonly used for server-side JavaScript?',
          options: ['Apache', 'Node.js', 'MySQL', 'Nginx'],
          answer: 1,
          explanation: 'Node.js is a popular runtime that lets JavaScript run on the server with database and file access.',
          difficulty: 'easy',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q4',
          type: 'mcq',
          prompt: 'Which keyword declares a block-scoped variable that cannot be reassigned?',
          options: ['var', 'let', 'const', 'static'],
          answer: 2,
          explanation: 'const is block-scoped and cannot be reassigned after initialisation.',
          difficulty: 'easy',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q5',
          type: 'mcq',
          prompt: 'Which operator compares both value and type without coercion?',
          options: ['==', '=', '===', '!='],
          answer: 2,
          explanation: '=== is strict equality: both value and type must match. == performs type coercion.',
          difficulty: 'medium',
          source: 'JS Lecture',
          hintAr: '=== بتقارن القيمة والنوع. == بتعمل تحويل نوع الأول، عشان كده "5" == 5 بتطلع true لكن "5" === 5 بتطلع false.',
        },
        {
          id: 'web-c4-q6',
          type: 'mcq',
          prompt: 'The DOM is best described as:',
          options: [
            'A database of web pages',
            'A tree representation of the HTML document',
            'A CSS framework',
            'A server-side language',
          ],
          answer: 1,
          explanation: 'The Document Object Model represents the page as a tree of nodes that JavaScript can read and modify.',
          difficulty: 'medium',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q7',
          type: 'mcq',
          prompt: 'Which method selects a single element by its id?',
          options: ['querySelectorAll()', 'getElementById()', 'getElementsByClassName()', 'createElement()'],
          answer: 1,
          explanation: 'getElementById returns the element whose id matches the argument.',
          difficulty: 'easy',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q8',
          type: 'mcq',
          prompt: 'Which method returns the first element matching a CSS selector?',
          options: ['getElementById()', 'querySelector()', 'querySelectorAll()', 'getElementsByTagName()'],
          answer: 1,
          explanation: 'querySelector accepts any CSS selector and returns the first match; querySelectorAll returns all matches.',
          difficulty: 'medium',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q9',
          type: 'mcq',
          prompt: 'The statement document.getElementById("demo").innerHTML = "Hello" does what?',
          options: [
            'Creates a new element',
            'Changes the HTML content of the element with id demo',
            'Deletes the element',
            'Reads the value of an input',
          ],
          answer: 1,
          explanation: 'innerHTML sets the markup inside the selected element.',
          difficulty: 'easy',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q10',
          type: 'mcq',
          prompt: 'Which method attaches an event handler to an element?',
          options: ['addEventListener()', 'appendChild()', 'setAttribute()', 'createElement()'],
          answer: 0,
          explanation: 'addEventListener registers a function to run when the specified event occurs.',
          difficulty: 'easy',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q11',
          type: 'mcq',
          prompt: 'Which event fires when a form is submitted?',
          options: ['click', 'submit', 'change', 'load'],
          answer: 1,
          explanation: 'The submit event occurs when a form is sent, and it can be intercepted for validation.',
          difficulty: 'medium',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q12',
          type: 'mcq',
          prompt: 'Why is client-side validation alone insufficient?',
          options: [
            'It is too slow',
            'Users can disable or bypass JavaScript',
            'It cannot check empty fields',
            'It requires a database',
          ],
          answer: 1,
          explanation: 'Because the client is under the user’s control, server-side validation is always required as well.',
          difficulty: 'medium',
          source: 'JS Lecture',
          hintAr: 'التحقق في المتصفح ممكن المستخدم يعطّله أو يتخطاه. عشان كده لازم تحقق على السيرفر كمان — العميل مش موثوق.',
        },
        {
          id: 'web-c4-q13',
          type: 'mcq',
          prompt: 'Which function shows a simple popup message to the user?',
          options: ['console.log()', 'alert()', 'parseInt()', 'JSON.parse()'],
          answer: 1,
          explanation: 'alert() displays a modal dialog with a message; console.log() writes to the developer console.',
          difficulty: 'easy',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q14',
          type: 'mcq',
          prompt: 'JSON.stringify() is used to:',
          options: [
            'Convert a JSON string into an object',
            'Convert an object into a JSON string',
            'Validate a form',
            'Select a DOM element',
          ],
          answer: 1,
          explanation: 'JSON.stringify serialises an object to text; JSON.parse does the reverse.',
          difficulty: 'medium',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q15',
          type: 'mcq',
          prompt: 'Where should an external script usually be placed so the HTML renders first?',
          options: [
            'Inside the title element',
            'At the end of the body (or with defer)',
            'Inside the head before CSS',
            'Inside a meta tag',
          ],
          answer: 1,
          explanation: 'Placing scripts at the end of the body, or using defer, lets the browser parse the HTML before running the script.',
          difficulty: 'medium',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q16',
          type: 'tf',
          prompt: 'JavaScript can modify both the HTML and CSS of a page at runtime.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'JavaScript changes the DOM and inline styles, dynamically updating the interface.',
          difficulty: 'easy',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q17',
          type: 'tf',
          prompt: 'The == operator compares value and type without any conversion.',
          options: ['True', 'False'],
          answer: 1,
          explanation: '== performs type coercion. === is the strict comparison of value and type.',
          difficulty: 'medium',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q18',
          type: 'tf',
          prompt: 'Server-side validation is unnecessary if client-side validation is implemented.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Client-side checks can be bypassed, so server-side validation is always required.',
          difficulty: 'medium',
          source: 'JS Lecture',
        },
      ],
      flashcards: [
        { id: 'web-c4-f1', front: 'What does JavaScript add to a page?', back: 'Interactivity and dynamic behaviour — validation, maps, charts, live content updates.' },
        { id: 'web-c4-f2', front: 'Client-side vs server-side JS?', back: 'Client-side runs in the browser; server-side runs on a server such as Node.js with database access.' },
        { id: 'web-c4-f3', front: 'let vs const vs var?', back: 'let: block-scoped, reassignable. const: block-scoped, not reassignable. var: function-scoped (avoid).' },
        { id: 'web-c4-f4', front: '== vs ===?', back: '== coerces types; === compares value and type strictly.' },
        { id: 'web-c4-f5', front: 'What is the DOM?', back: 'A tree representation of the HTML document that JavaScript can read and modify.' },
        { id: 'web-c4-f6', front: 'Select one element by id?', back: 'document.getElementById("id").' },
        { id: 'web-c4-f7', front: 'Select the first CSS match?', back: 'document.querySelector("selector").' },
        { id: 'web-c4-f8', front: 'How do you attach an event?', back: 'element.addEventListener("click", handler).' },
        { id: 'web-c4-f9', front: 'Why is server-side validation still needed?', back: 'Client-side checks can be bypassed or disabled by the user.' },
        { id: 'web-c4-f10', front: 'JSON.parse vs JSON.stringify?', back: 'parse turns JSON text into an object; stringify turns an object into JSON text.' },
      ],
    },
  ],
  resources: [
    { label: 'Web Technology — HTML lectures', file: 'Web/Lectures/lecture 1_ web technology.pdf', kind: 'pdf' },
    { label: 'CSS lecture', file: 'Web/Lectures/Web Development-css.pdf', kind: 'pdf' },
    { label: 'JavaScript lecture', file: 'Web/Lectures/web Programming js_part 1.pdf', kind: 'pdf' },
  ],
}
