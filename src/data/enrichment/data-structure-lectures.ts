import type { ChapterExtra } from '../../types'
import { dataStructureExtras as old } from './data-structure'

const overviewExample: ChapterExtra['examples'][number] = {
  title: 'Array or linked list?',
  kind: 'problem',
  caption: 'Choose the structure that matches the operations your program performs most often.',
  captionAr: 'اختار الهيكل اللي يناسب العمليات اللي برنامجك بيعملها أكتر.',
  solution: `A program stores 10,000 student records and mostly reads a record by its index.

- **Array:** access is O(1) because the address is computed directly, but inserting in the middle is O(n).
- **Linked list:** insertion is O(1) once you hold the position, but reading the k-th record is O(n).

**Decision:** use an **array** (or a dynamic array) because indexed reads dominate.`,
  solutionAr: `برنامج بيخزن 10,000 سجل طالب وأغلب الوقت بيقرأ سجل بالـ index.

- **Array:** الوصول O(1) لأن العنوان بيتحسب مباشرة، لكن الإدخال في النص O(n).
- **Linked list:** الإدخال O(1) لو ماسك المكان، لكن قراءة العنصر رقم k محتاجة مشي O(n).

**القرار:** استخدم **Array** (أو dynamic array) لأن القراءة بالـ index هي العملية الأكثر.`,
}

const treeExample: ChapterExtra['examples'][number] = {
  title: 'Traversal orders on a small tree',
  kind: 'problem',
  caption: 'Write the preorder, inorder and postorder sequences for the same tree.',
  captionAr: 'اكتب ترتيب preorder وinorder وpostorder لنفس الشجرة.',
  code: `        4
       / \\
      2   6
     / \\ / \\
    1  3 5  7`,
  solution: `- **Preorder** (Root → Left → Right): 4, 2, 1, 3, 6, 5, 7
- **Inorder** (Left → Root → Right): 1, 2, 3, 4, 5, 6, 7
- **Postorder** (Left → Right → Root): 1, 3, 2, 5, 7, 6, 4

Because this is a BST, the inorder sequence is sorted ascending.`,
  solutionAr: `- **Preorder** (Root → Left → Right): 4, 2, 1, 3, 6, 5, 7
- **Inorder** (Left → Root → Right): 1, 2, 3, 4, 5, 6, 7
- **Postorder** (Left → Right → Root): 1, 3, 2, 5, 7, 6, 4

وبما إنها BST، الـ inorder بيطلع القيم مرتبة تصاعديًا.`,
}

export const dataStructureLectureExtras: Record<string, ChapterExtra> = {
  'data-structure/overview': {
    summaryAr: `
# نظرة عامة على هياكل البيانات

## يعني إيه Data Structure؟
الـ **data structure** هي طريقة تنظيم البيانات في الميموري + القواعد اللي بتحدد إزاي نـ access ونعدّل البيانات دي. اختيار الهيكل الصح بيخلي العمليات المهمة أسرع وأرخص.

## التصنيفات المهمة

| التصنيف | المعنى | أمثلة |
|---|---|---|
| **Physical** | الشكل الحقيقي في الميموري | Array, Linked List |
| **Logical** | نموذج فوق التخزين الفيزيائي | Stack, Queue, Tree, Graph |
| **Linear** | عناصر في تسلسل واحد | Array, Linked List, Stack, Queue |
| **Non-linear** | هرم أو شبكة | Tree, Graph |
| **Static** | الحجم ثابت من البداية | Array |
| **Dynamic** | الحجم بيكبر ويصغر وقت التشغيل | Linked List |

## Data Types
- **Primitive types** زي **int, char, float, double, bool** — مبنية جوه اللغة.
- **Composite / derived types** زي **array, struct, class, pointer** — مبنية من الأنواع الأساسية.

## ADT
الـ **Abstract Data Type** بيوصف العمليات والسلوك (push, pop, enqueue...) من غير ما يحدد التنفيذ. الـ **Stack** والـ **Queue** أمثلة كلاسيكية.

## Classes في C++
- أعضاء الـ **class** تكون **private** افتراضيًا.
- الـ **public** متاح لكل المستخدمين.
- الـ **protected** متاح للكلاس والكلاسات المشتقة.
- الـ **class** بتحقق **encapsulation**: تخفي التفاصيل وتظهر الواجهة.

## إزاي تختار Structure؟
- قراءة بالـ index كتير → **Array**.
- إدخال وحذف كتير في النص وحجم متغير → **Linked List**.
- آخر واحد يدخل أول واحد يخرج → **Stack**.
- أول واحد يدخل أول واحد يخرج → **Queue**.
- علاقات هرمية → **Tree**، وعلاقات شبكية → **Graph**.
`,
    examples: [overviewExample],
  },

  'data-structure/pointers': {
    summaryAr: `
# المؤشرات والمصفوفات (Pointers and Arrays)

> المصفوفة بتديك وصول مباشر؛ والمؤشر (pointer) بيديك العنوان اللي بيخلي الوصول ده ممكن.

## 3. المصفوفات (Arrays)

المصفوفة عبارة عن بلوك ذاكرة **ثابت الحجم ومتواصل (contiguous)** بيحمل عناصر من **نفس النوع**.

- الـ indexing بيبدأ من **0** وينتهي عند **n − 1**.
- الوصول للـ index **n** (أو أي index خارج 0 … n − 1) يعتبر **خطأ** — C++ مش بتفحص الحدود (bounds) بدالك.
- بما إن العناصر متواصلة، أي عنصر ممكن توصله مباشرة في زمن **O(1)**: address = base + index × element size.

**قواعد التهيئة (Initialisation)**

- int arr[5] = {10, 20}; → أول عنصرين بيبقوا 10 و20، و**التلاتة الباقيين بيبقوا 0**.
- int arr[5] = {0}; → **الخمسة كلهم** بيبقوا 0.
- المصفوفة المحلية (local) من غير initialiser بتحتوي على **قيم عشوائية (garbage)**.

**العمليات وتكلفتها**

| العملية | التكلفة | ليه |
|---|---|---|
| الوصول بالـ index | **O(1)** | حساب العنوان مباشرة |
| البحث (في مصفوفة غير مرتبة) | O(n) | لازم تفحص عنصر عنصر |
| الإدخال في الآخر | O(1) | لو فيه مساحة متاحة |
| الإدخال أو الحذف في النص | **O(n)** | لازم تنقل العناصر (shift) |

**المصفوفات ثنائية الأبعاد (2D arrays)** بتتخزن **صف صف** (row-major order): كل صف 0 الأول، وبعده صف 1، وهكذا.

## 4. المؤشرات (Pointers)

الـ **pointer** بيخزن **عنوان في الذاكرة (memory address)**.

- **&** هو عامل *address-of*: p = &x; بيحط عنوان x جوه p.
- عامل **dereference** (indirect reference): التعبير \`*p\` بيقرأ أو يكتب القيمة المخزنة في العنوان ده.
- العاملان **عكسان لبعض**: *(&x) هو ببساطة x.

**اسم المصفوفة بيتصرف كأنه pointer لأول عنصر فيها**. عشان كده المصفوفة اللي بتتبعت لدالة بتتبعت فعلياً بالعنوان، وعشان كده الدالة تقدر تغيّر العناصر الأصلية.

## 5. الدوال: pass by value مقابل pass by reference

- **Pass by value** — الدالة بتستقبل **نسخة (copy)**. أي تغيير جوه الدالة **مش** بيأثر على المتغير الأصلي.
- **Pass by reference** — الـ parameter بيبقى **alias** للمتغير الأصلي (بيتعرّف بـ &). التغيير **بيأثر** على الأصل.

لو بعتّ مصفوفة كبيرة by value، ده هينسخ البلوك كله، وده بطيء؛ عشان كده C++ بتبعت المصفوفات كعنوان.`,
    examples: old['data-structure/c1']?.examples ?? [],
  },

  'data-structure/linked-lists': {
    summaryAr: `
# القوائم المترابطة (Linked Lists)

## 1. الفكرة

الـ **linked list** هي قائمة من العناصر اسمها **nodes**. ترتيب الـ nodes مش بيتحدد بموقعها في الذاكرة، لكن بـ **pointer links** متخزنة جوه كل node.

- القائمة بتتaccessed من خلال pointer لأول node، واسمه الـ **head** (أو first).
- كل node بتخزن **عنوان الـ node اللي بعدها**.
- بالاتفاق، **link بتاع آخر node بيكون NULL**، وده بيعلم نهاية القائمة.
- الـ nodes بتتعمل **ديناميكياً** وقت الحاجة، وعادةً **مش متواصلة** في الذاكرة.

## 2. هيكل الـ Node

الـ singly linked node فيه جزئين:

| الجزء | الغرض |
|---|---|
| **data** | بيخزن القيمة الفعلية (أي نوع، حتى object) |
| **next / link** | بيخزن عنوان الـ node اللي بعدها |

في C++:

    class Node {
    public:
        int data;
        Node* next;
    };

## 3. Linked list مقابل Array

| العملية | Array | Linked list |
|---|---|---|
| الحجم | ثابت وقت الـ compile | ديناميكي — بيكبر ويصغر |
| تخطيط الذاكرة | متواصل (contiguous) | مبعتر؛ ومترابط بالـ pointers |
| الوصول بالـ index | **O(1)** مباشر | **O(n)** — لازم تمشي على العناصر |
| الإدخال في البداية | O(n) — نقل كل العناصر | **O(1)** |
| الإدخال/الحذف في النص (والـ pointer معروف) | O(n) — نقل | **O(1)** |
| البحث | O(n) | O(n) |
| ذاكرة إضافية | لا يوجد | pointer واحد لكل node |

**امتى تستخدم إيه**

- استخدم **array** لما عدد العناصر معروف والوصول المباشر مهم.
- استخدم **linked list** لما العدد غير متوقع والإدخال/الحذف متكرر — خصوصاً في قائمة مرتبة.

## 4. العمليات الأساسية

**Traversal** — ابدأ من الـ head واتبع next لحد ما توصل NULL.

    Node* p = head;
    while (p != NULL) {
        // visit p->data
        p = p->next;
    }

**الإدخال في البداية** — O(1):

1. اعمل node جديدة.
2. خلي newNode->next = head.
3. خلي head = newNode.

**الإدخال في الآخر** — امشي لحد آخر node (O(n))، وبعدين خلي last->next = newNode و newNode->next = NULL.

**الإدخال بعد node معينة** — O(1) لو معاك pointer الـ node دي بالفعل:

1. newNode->next = p->next;
2. p->next = newNode;

**حذف أول node** — O(1):

1. احفظ الـ head في pointer مؤقت.
2. head = head->next.
3. اعمل delete للـ node المحفوظة.

**حذف node في النص** — لاقي الـ node اللي قبلها (O(n))، وبعدين عدّيها:

    prev->next = target->next;
    delete target;

## 5. الأنواع (Variants)

- **Singly linked list** — link واحد، للأمام بس.
- **Doubly linked list** — linkين (prev و next)، فتقدر تتحرك في الاتجاهين؛ بس بتكلف pointer إضافي لكل node.
- **Circular linked list** — آخر node بتشير للأول بدل NULL؛ مفيدة في round-robin scheduling.

## 6. ملخص التعقيد (Complexity)

| العملية | Singly linked list |
|---|---|
| الوصول / البحث | O(n) |
| الإدخال في الـ head | O(1) |
| الإدخال في الـ tail (مع tail pointer) | O(1) |
| الإدخال في الـ tail (بـ head بس) | O(n) |
| الحذف من الـ head | O(1) |
| الحذف بعد node معروفة | O(1) |
| المرور على القائمة كلها | O(n) |

> **فخ الامتحان:** الإدخال في linked list بيكون O(1) بس لما المكان يكون معروف بالفعل. إيجاد المكان ده عادةً O(n)، فـ "insert at position k" كاملة بتكون O(n).`,
    examples: old['data-structure/c2'].examples,
  },

  'data-structure/stacks': {
    summaryAr: `
# الـ Stacks

> الـ stack هيكل من طرف واحد: آخر عنصر دخل (pushed) هو أول عنصر يخرج (popped).

## 1. Stack — LIFO

الـ **stack** مجموعة مرتبة من عناصر متجانسة (homogeneous)، الإدخال والحذف فيها بيحصلوا **من طرف واحد بس**، واسمه الـ **top**.

- المبدأ: **Last-In, First-Out (LIFO)**.
- أحدث عنصر اتضاف هو أول واحد بيتشال.

### العمليات (Operations)

| العملية | معناها |
|---|---|
| **push(x)** | ضيف x في الـ top |
| **pop()** | شيل وأرجع عنصر الـ top |
| **peek() / top()** | أرجع عنصر الـ top من غير ما تشيله |
| **isEmpty()** | بترجع True لما ميكونش فيه عناصر |
| **isFull()** | بترجع True لما الـ stack ثابت الحجم ومبقاش فيه مكان |
| **display()** | اطبع الـ stack من الـ top للأسفل |

### التنفيذ بـ Array

- الـ top بيبدأ بـ **−1** (فاضي).
- push: زوّد top، وبعدين خزّن القيمة. **Overflow** بيحصل لما top == size − 1.
- pop: رجّع القيمة، وبعدين قلّل top. **Underflow** بيحصل لما top == −1.
- peek: رجّع stack[top] من غير ما تغيّر top.

### التنفيذ بـ Linked list

- الـ **top pointer** بيلعب دور الـ head.
- push بيضيف في الـ head؛ وpop بيشيل الـ head.
- الـ linked stack **ديناميكي ومبيتملاش أبداً** (إلا لو الذاكرة خلصت)، فمفيش overflow.

## 2. تطبيقات الـ Stacks

1. **Function calls and recursion** — النظام بيحتفظ بعناوين الرجوع (return addresses) والـ parameters والمتغيرات المحلية في call stack.
2. **Reversing a string** — اضغط كل حرف (push) وبعدين شيلهم (pop)؛ الترتيب بيتعكس.
3. **Evaluating arithmetic expressions** — تحويل وتقييم الصور infix وprefix وpostfix.
4. **Checking balanced parentheses** — اضغط الأقواس الفاتحة، واعمل pop عند الأقواس القافلة.
5. **Undo operations** في المحررات، و**back** navigation في المتصفحات.

## 3. Infix وPrefix وPostfix

| الصيغة | الشكل | مثال |
|---|---|---|
| **Infix** | operand operator operand | A + B |
| **Prefix** | operator قبل الـ operands | + A B |
| **Postfix** | operator بعد الـ operands | A B + |

- الـ Prefix والـ Postfix **مش محتاجين أقواس** ولا قواعد precedence.
- لتقييم postfix بالـ stack: اقرأ من الشمال لليمين. اضغط الـ operands. لما يظهر operator، اعمل **pop لقيمة1 وبعدين قيمة2** واحسب **قيمة2 op قيمة1** (الترتيب مهم في − و /). اضغط الناتج.`,
    examples: (old['data-structure/c3']?.examples ?? []).slice(0, 2),
  },

  'data-structure/queue': {
    summaryAr: `
# Queue

## الفكرة
الـ **queue** هيكل خطي **مفتوح من الطرفين**:

- الإدخال (**enqueue**) من الـ **rear / back**.
- الحذف (**dequeue**) من الـ **front**.
- المبدأ: **FIFO** — First-In, First-Out.

## العمليات
| العملية | المعنى |
|---|---|
| **enqueue(x)** | ضيف في الآخر |
| **dequeue()** | شيل من الأول |
| **peek() / front()** | اقرأ أول عنصر |
| **getRear()** | اقرأ آخر عنصر |
| **isEmpty() / isFull()** | افحص حالة الـ queue |
| **clear()** | شيل كل العناصر |

## التنفيذ
- **Array queue**: خزّن front وrear. الـ shifting بيعمل dequeue O(n)، لكن الـ **circular queue** بيلف بالـ indices ويخليها O(1).
- **Linked queue**: خزّن front وrear pointers. enqueue من الآخر وdequeue من الأول الاتنين **O(1)**. لما آخر node تتشال: **front = rear = NULL**.

## Circular queue
- تقدّم الـ front: \`front = (front + 1) % size\`.
- الشرط الشائع إنها مليانة: \`(rear + 1) % size == front\`.

## التطبيقات
1. CPU scheduling.
2. Printer spooling.
3. **BFS** في الـ graphs.
4. Keyboard buffers وI/O buffering.
5. محاكاة صفوف الانتظار.

## Stack vs Queue
| Feature | Stack | Queue |
|---|---|---|
| Order | LIFO | FIFO |
| Insert | top | rear |
| Delete | top | front |
| Ends used | one | two |
| Typical use | recursion, undo, expressions | scheduling, BFS, buffers |
`,
    examples: (old['data-structure/c3']?.examples ?? []).slice(2),
  },

  'data-structure/trees': {
    summaryAr: `
# الأشجار (Trees)

> الشجرة هيكل هرمي: جذر واحد، بدون cycles، وكل node ما عدا الجذر لها parent واحد بالظبط.

## 1. مصطلحات الشجرة (Tree terminology)

الـ **tree** هيكل بيانات **هرمي (non-linear)** بينظّم عناصر البيانات، اللي اسمها **nodes**، ويربط بينها بـ links اسمها **edges** (أو branches).

| المصطلح | المعنى |
|---|---|
| **Root** | الـ node الوحيدة اللي ملهاش parent |
| **Parent / child** | node فوق / تحت node تانية مباشرة |
| **Sibling** | nodes لهم نفس الـ parent |
| **Leaf** | node ملهاش children |
| **Internal node** | node لها child واحد على الأقل |
| **Subtree** | node مع كل الـ descendants بتاعتها |
| **Height of a tree** | طول **أطول مسار (longest path)** من الـ root للـ leaf (بالـ edges) |
| **Depth of a node** | عدد الـ edges من الـ root نازل لحد الـ node دي |
| **Degree of a node** | عدد الـ children اللي عندها |

> شجرة فيها **node واحدة height بتاعها 0**. الـ height بيتحسب بالـ **edges** مش بالـ nodes.

## 2. General tree مقابل Binary tree

| General tree | Binary tree |
|---|---|
| أي عدد من الـ children لكل node | **2 كحد أقصى** children لكل node |
| ممكن يكون فيها multiple roots في بعض التعريفات | **root واحدة بالظبط** |
| مفيش شرط ترتيب | الـ left والـ right children مختلفين |
| — | — |

عشان كده node الشجرة الثنائية فيها تلات حقول: **left** و**data** و**right**.

حدود مفيدة لشجرة ثنائية height بتاعها h:

- أقصى عدد nodes في المستوى l: **2^l**
- أقصى إجمالي nodes: **2^(h+1) − 1**
- أقل height لـ n node: حوالي **log2(n)**

## 3. Binary tree traversals

الـ traversal بيمر على كل node مرة واحدة بالظبط. التلات ترتيبات depth-first بيختلفوا بس في **امتى يتم زيارة الـ root**:

| Traversal | الترتيب | مساعدة الحفظ |
|---|---|---|
| **Preorder** | Root → Left → Right | الـ Root الأول |
| **Inorder** | Left → Root → Right | الـ Root في النص |
| **Postorder** | Left → Right → Root | الـ Root الآخر |

للشجرة:

    a
   / \\
  b   c
 / \\   \\
d   e   f

- Preorder: **a b d e c f**
- Inorder: **d b e a c f**
- Postorder: **d e b f c a**

التلاتة كلهم بياخدوا زمن **O(n)** ومساحة stack **O(h)** في الـ recursion.

> **حقيقة مهمة:** الـ inorder traversal لأي **BST** بيمر على القيم بترتيب **مرتب تصاعدي (sorted ascending)**.

## 6. التطبيقات (Applications)

- **Expression trees** — لتقييم التعبيرات الحسابية.
- **File systems** — الفولدرات والملفات بتكوّن شجرة.
- **Database indexes** — الـ B-trees والـ B+ trees بتسرّع البحث.
- **Decision trees** وsyntax trees وHuffman coding trees.`,
    examples: [treeExample],
  },

  'data-structure/bst': {
    summaryAr: `
# أشجار البحث الثنائية (Binary Search Trees)

> في الـ BST، كل descendant على الشمال أصغر، وكل descendant على اليمين أكبر من أو يساوي الـ node.

## 4. Binary Search Tree (BST)

الـ **BST** شجرة ثنائية فيها خاصية الترتيب:

- كل قيمة في الـ **left subtree** **أصغر** من الـ node.
- كل قيمة في الـ **right subtree** **أكبر من أو تساوي** الـ node.
- الخاصية دي بتنطبق على **كل** node، مش الـ root بس.

### ليه نستخدم BST؟

- البحث بيكون موجّه: عند كل node بتعرف أنهي subtree ممكن تحتوي على المفتاح.
- الإدخال والحذف أسرع من sorted array أو linked list، في المتوسط.

### العمليات (Operations)

**Insert** — قارن بالـ node الحالية؛ اروح شمال لو أصغر، ويمين غير كده؛ كرر لحد ما تلاقي child بـ NULL، وبعدين اربط الـ node الجديدة.

**Search** — نفس المشي: أصغر → شمال، أكبر → يمين، يساوي → لقيت. لو وصلت NULL، المفتاح غير موجود.

**Minimum** — اتبع pointers الـ **left** لحد ما ميكونش فيه left child.
**Maximum** — اتبع pointers الـ **right** لحد ما ميكونش فيه right child.

**Delete** — تلات حالات:

1. **Leaf** — شيلها ببساطة (خلي link بتاع الـ parent = NULL).
2. **One child** — استبدل الـ node بالـ child الوحيد بتاعها.
3. **Two children** — استبدل قيمة الـ node بـ **maximum في الـ left subtree** (predecessor) أو **minimum في الـ right subtree** (successor)، وبعدين احذف node الاستبدال دي من الـ subtree. ده بيحافظ على خاصية الـ BST.

## 5. التعقيد (Complexity)

| العملية | Average (balanced) | Worst (skewed) |
|---|---|---|
| Search | O(log n) | **O(n)** |
| Insert | O(log n) | O(n) |
| Delete | O(log n) | O(n) |
| Traversal | O(n) | O(n) |
| Min / Max | O(h) | O(n) |

الـ BST المبنية من input مرتب بالفعل بتتحول لـ **linked list** (height = n − 1)، وعشان كده فيه أشجار متوازنة زي AVL وRed-Black trees.`,
    examples: old['data-structure/c4']?.examples ?? [],
  },

  'data-structure/graphs': {
    summaryAr: `
# الجرافات (Graphs)

## 1. التعريف والمصطلحات

الـ **graph** G = (V, E) هو زوج فيه:

- **V** مجموعة محدودة وغير فارغة من **vertices** (nodes).
- **E** مجموعة من **edges** (links)، وكل edge بيربط بين vertexين.

| المصطلح | المعنى |
|---|---|
| **Directed graph (digraph)** | الـ edges أزواج مرتبة (u → v)؛ الاتجاه مهم |
| **Undirected graph** | الـ edges أزواج غير مرتبة {u, v}؛ الاتجاه مش مهم |
| **Weighted graph** | كل edge بيحمل قيمة (cost أو distance أو time) |
| **Path** | تسلسل من vertices كل زوج متتالي فيه edge |
| **Path length** | **عدد الـ edges** على المسار (N − 1 لـ N من الـ vertices) |
| **Cycle** | مسار بيبدأ وينتهي عند نفس الـ vertex |
| **Connected graph** | فيه path بين أي زوج vertices |
| **Degree** | عدد الـ edges المتصلة بـ vertex (في الـ digraph: in-degree وout-degree) |
| **Adjacent** | اتنين vertices متصلين بـ edge |

**أقصى عدد من الـ edges**

- Undirected simple graph: **n(n − 1) / 2**
- Directed simple graph: **n(n − 1)**

## 2. تمثيلات الجراف (Graph representations)

### Adjacency matrix

مصفوفة ثنائية الأبعاد **V × V**. الخانة A[u][v] = 1 لو فيه edge من u إلى v، وغير كده 0. في الـ weighted graphs بتخزن الوزن بدل 1، وباستخدام sentinel (∞) للـ edges غير الموجودة.

| القوة | الضعف |
|---|---|
| فحص وجود edge بـ **O(1)** | بتستخدم ذاكرة **O(V²)** حتى للـ sparse graphs |
| بسيطة في التنفيذ | المرور على neighbours بيكلف O(V) لكل vertex |
| المصفوفة للـ undirected بتكون **symmetric** | إهدار لما E أصغر بكتير من V² |

### Adjacency list

**Array of linked lists**: الـ index i بيحمل قائمة الـ vertices المجاورة للـ vertex i.

| القوة | الضعف |
|---|---|
| بتستخدم ذاكرة **O(V + E)** | فحص وجود edge بـ O(degree) |
| كفاءة عالية في الـ **sparse** graphs | تنفيذها أعقد شوية |
| المرور على neighbours سريع | محتاجة تخزين pointers إضافية |

### Incidence matrix

مصفوفة **V × E**: الصفوف vertices والأعمدة edges. القيم:

- **1** — الـ vertex هو مصدر الـ edge (الطرف الخارج)
- **−1** — الـ vertex هو هدف الـ edge (الطرف الداخل)
- **0** — الـ vertex مش متصل بالـ edge دي

جراف فيه 4 vertices و6 edges بيستخدم مصفوفة 4 × 6.

## 3. المرور على الجراف (Graph traversal)

الـ traversal بيمر على كل vertex مرة واحدة بالظبط **من غير ما يعلق في loop**، عشان كده لازم **visited** marker.

### Depth-First Search (DFS)

- بيمشي **لأعمق نقطة ممكنة** قبل ما يرجع (backtracking).
- بيستخدم **stack** (صريح أو recursion stack).
- بينتج **spanning tree** كنتيجة نهائية.
- حجم الـ stack بيكون على الأكثر عدد الـ vertices.

الخوارزمية:

1. اختار start vertex، علّمها visited، واضغطها (push).
2. زور neighbour غير متزار للـ top vertex واضغطه.
3. كرر لحد ما الـ top ميبقاش له neighbours غير متزارة.
4. **Backtrack** بعمل pop، وكمّل.
5. اتوقف لما الـ stack يفضى.

### Breadth-First Search (BFS)

- بيستكشف **مستوى مستوى**: كل الـ neighbours الأول، وبعدين neighbours بتوعهم.
- بيستخدم **queue**.
- بيلاقي **أقصر مسار في unweighted graph** (أقل عدد edges).

الخوارزمية:

1. علّم start vertex visited واعمل enqueue لها.
2. اعمل dequeue لـ vertex، زورها، واعمل enqueue لكل الـ neighbours غير المتزارة.
3. كرر لحد ما الـ queue يفضى.

### التعقيد (Complexity)

| التمثيل | الزمن |
|---|---|
| Adjacency list | **O(V + E)** |
| Adjacency matrix | **O(V²)** |

الـ DFS والـ BFS الاتنين بياخدوا O(V) مساحة إضافية للـ visited array (بالإضافة للـ stack/queue).

## 4. التطبيقات (Applications)

- **Maps and navigation** — أقصر الطرق وشبكات الطرق.
- **Social networks** — الأصدقاء والمتابعين والتوصيات.
- **Web crawling** — الصفحات vertices والـ links edges.
- **Networking** — routing والاتصال.
- **Compilers** — dependency graphs وcontrol-flow graphs.
- **Scheduling** — ترتيب اعتماديات المهام (topological sort على DAG).

> الـ **tree** هي حالة خاصة من الـ graph: متصلة وبدون cycles. والـ **spanning tree** لجراف هي شجرة بتشمل كل الـ vertices وأقل مجموعة edges لازمة تخليها متصلة.`,
    examples: old['data-structure/c5'].examples,
  },
}
