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
# Pointers and Arrays

## Pointer
الـ **pointer** متغير بيخزن **memory address** مش القيمة نفسها.

- **&** = address-of: بتجيب عنوان المتغير.
- **\\*** = dereference: بتروح للعنوان وتقرأ أو تكتب القيمة.
- الاتنين عكس بعض: **\\*(&x) = x**.

## Array
الـ **array** بلوك متصل (contiguous) من عناصر من نفس النوع.

- الفهرس يبدأ من **0** وينتهي عند **n − 1**.
- الوصول لعنصر بالـ index **O(1)**: العنوان = base + index × element size.
- اسم الـ array بيتصرف زي pointer لأول عنصر.
- الإدخال أو الحذف في النص **O(n)** بسبب الـ shifting.

## التهيئة
- \`int arr[5] = {10, 20};\` → أول عنصرين 10 و20 والباقي **0**.
- \`int arr[5] = {0};\` → كل العناصر **0**.
- Array محلية من غير تهيئة → قيم **garbage**.

## 2D Array
بتتخزن **row-major**: كل صف ورا بعضه.

## Pass by value vs reference
- **Pass by value**: الدالة بتاخد **copy**، فالتعديل جواها مش بيأثر على الأصل.
- **Pass by reference**: الباراميتر **alias** للأصل، فالتعديل بيأثر عليه.
- الـ array بتتمرر كعنوان، عشان كده الدالة تقدر تعدّل عناصرها.
`,
    examples: old['data-structure/c1']?.examples ?? [],
  },

  'data-structure/linked-lists': {
    summaryAr: old['data-structure/c2'].summaryAr,
    examples: old['data-structure/c2'].examples,
  },

  'data-structure/stacks': {
    summaryAr: `
# Stacks

## الفكرة
الـ **stack** مجموعة عناصر مرتبة، الإدخال والحذف بيحصلوا من نهاية واحدة اسمها **top**.

- المبدأ: **LIFO** — Last-In, First-Out.
- آخر عنصر اتحط هو أول عنصر هيخرج.

## العمليات
| العملية | المعنى |
|---|---|
| **push(x)** | ضيف x فوق |
| **pop()** | شيل وارجّع العنصر اللي فوق |
| **peek() / top()** | اقرأ اللي فوق من غير ما تشيله |
| **isEmpty()** | true لو مفيش عناصر |
| **isFull()** | true لو الستاك مليان |
| **display()** | اطبع العناصر |

## التنفيذ بـ Array
- **top = −1** يعني الستاك فاضي.
- **push**: زوّد top وبعدين خزّن. لو top = size − 1 → **overflow**.
- **pop**: ارجّع القيمة وبعدين قلّل top. لو top = −1 → **underflow**.

## التنفيذ بـ Linked List
- الـ **top** بيلعب دور الـ head.
- push بيضيف في الأول، وpop بيشيل الأول.
- مفيش **overflow** ثابت (إلا لو الميموري خلصت).

## التطبيقات
1. استدعاء الدوال والـ recursion (call stack).
2. عكس string.
3. تقييم التعبيرات الحسابية.
4. التأكد من توازن الأقواس.
5. Undo في المحررات وBack في المتصفح.

## Infix / Prefix / Postfix
| Notation | الشكل | مثال |
|---|---|---|
| **Infix** | operand operator operand | A + B |
| **Prefix** | operator قبل المعاملات | + A B |
| **Postfix** | operator بعد المعاملات | A B + |

- Prefix وPostfix مش محتاجين أقواس.
- لتقييم postfix: اقرأ من الشمال لليمين. المعاملات تتحط في الستاك. لما تلاقي operator: اعمل **pop** مرتين، واحسب **value2 op value1**، وبعدين push الناتج.
`,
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
# Trees

## المصطلحات
- **Root**: أعلى node، ملهاش parent.
- **Leaf**: node ملهاش children.
- **Height**: عدد الـ edges في أطول مسار من الـ root لـ leaf.
- **Degree**: عدد children الـ node.
- **Edge**: الخط اللي بيوصل parent بـ child.
- **Ancestors**: الأب وأبوه لحد الـ root.
- **Descendants**: الأولاد وأولاد الأولاد لحد الـ leaves.

## Tree vs Binary Tree
- الـ **tree** العامة ممكن يكون لأي node أي عدد من children.
- الـ **binary tree** كل node ليها **at most two children** (left وright).

## Traversals
| Traversal | الترتيب |
|---|---|
| **Preorder** | Root → Left → Right |
| **Inorder** | Left → Root → Right |
| **Postorder** | Left → Right → Root |

- في الـ **BST**، الـ inorder بيطلع القيم **مرتبة تصاعديًا**.

## القوانين
- أقصى عدد nodes في مستوى l = **2^l** (المستويات تبدأ من 0).
- أقصى عدد nodes في binary tree ارتفاعها h = **2^(h+1) − 1**.

## التطبيقات
- Expression trees.
- File systems.
- Database indexes (B-trees / B+ trees).
- Decision trees وsyntax trees وHuffman coding.
`,
    examples: [treeExample],
  },

  'data-structure/bst': {
    summaryAr: `
# Binary Search Trees (BST)

## شرط الـ BST
شجرة ثنائية فيها لكل node:

- كل القيم في **left subtree** أصغر من الـ node.
- كل القيم في **right subtree** أكبر من أو تساوي الـ node.
- الشرط لازم يتحقق لكل node، مش للـ root بس.

## العمليات
- **Insert**: قارن بالـ node؛ أصغر → شمال، أكبر أو يساوي → يمين، لحد ما تلاقي مكان فاضي.
- **Search**: نفس المشي؛ لو وصلت لـ NULL يبقى العنصر مش موجود.
- **Minimum**: امشي على الـ left لحد الآخر.
- **Maximum**: امشي على الـ right لحد الآخر.

## الحذف — 3 حالات
1. **Leaf**: اشيلها مباشرة.
2. **One child**: بدّلها بالطفل الوحيد.
3. **Two children**: بدّلها بأكبر قيمة في الـ left subtree (**predecessor**) أو أصغر قيمة في الـ right subtree (**successor**)، وبعدين احذف الـ node اللي أخدت منها القيمة.

## Complexity
| Operation | Average (balanced) | Worst (skewed) |
|---|---|---|
| Search | O(log n) | **O(n)** |
| Insert | O(log n) | O(n) |
| Delete | O(log n) | O(n) |
| Traversal | O(n) | O(n) |

لو أدخلت القيم مرتبة (1, 2, 3, ...) الشجرة بتتحول لسلسلة، والبحث يبقى **O(n)**. عشان كده بنستخدم **AVL** و**Red-Black** trees.
`,
    examples: old['data-structure/c4']?.examples ?? [],
  },

  'data-structure/graphs': {
    summaryAr: old['data-structure/c5'].summaryAr,
    examples: old['data-structure/c5'].examples,
  },
}
