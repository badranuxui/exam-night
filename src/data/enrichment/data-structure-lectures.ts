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

const overviewMemoryExample: ChapterExtra['examples'][number] = {
  title: 'Memory cost: array vs linked list',
  kind: 'problem',
  caption: 'Estimate the storage needed for one million 32-bit integers in each structure.',
  captionAr: 'احسب الميموري اللازمة لمليون integer بحجم 32-bit في كل هيكل.',
  solution: `On a 64-bit machine, an int is 4 bytes and a pointer is 8 bytes.

- **Array:** 1,000,000 × 4 bytes = **4,000,000 bytes ≈ 4 MB**.
- **Singly linked list:** each node stores 4 bytes of data + 8 bytes for next = 12 bytes, so 1,000,000 × 12 = **12,000,000 bytes ≈ 12 MB**, before allocator overhead.

The linked list uses about **three times** the memory. It also loses cache locality because the nodes are scattered. The array wins when the size is known and reads dominate; the linked list wins when the size changes constantly and insertions/deletions at known positions dominate.`,
  solutionAr: `على جهاز 64-bit، الـ int = 4 bytes والـ pointer = 8 bytes.

- **Array:** 1,000,000 × 4 = **4,000,000 bytes ≈ 4 MB**.
- **Singly linked list:** كل node فيها 4 bytes بيانات + 8 bytes للـ next = 12 bytes، إذن 1,000,000 × 12 = **12,000,000 bytes ≈ 12 MB**، قبل allocator overhead.

الـ linked list بتاخد حوالي **تلات أضعاف** الميموري. وكمان بتفقد cache locality لأن الـ nodes متفرقة. الـ array بتكسب لما الحجم معروف والقراءات هي الأكثر؛ والـ linked list بتكسب لما الحجم يتغير باستمرار والإدخال/الحذف في أماكن معروفة هو الأكثر.`,
}

const pointerArithmeticExample: ChapterExtra['examples'][number] = {
  title: 'Pointer arithmetic on an int array',
  kind: 'code',
  caption: 'Trace every value printed by this program.',
  captionAr: 'اتبع كل قيمة بتطبعها البرنامج ده.',
  code: `int a[5] = {10, 20, 30, 40, 50};
int* p = a + 1;
cout << *p << endl;        // ?
cout << p[2] << endl;      // ?
cout << *(p - 1) << endl;  // ?
p = p + 3;
cout << *p << endl;        // ?`,
  solution: `- p = a + 1 points to a[1], so *p = **20**.
- p[2] = *(p + 2) points to a[3], so the value is **40**.
- p - 1 points to a[0], so *(p - 1) = **10**.
- p + 3 moves three ints forward from a[1] to a[4], so *p = **50**.

The key idea: pointer arithmetic is scaled by sizeof(int). p + 1 moves 4 bytes, not 1 byte.`,
  solutionAr: `- p = a + 1 بتشاور على a[1]، إذن *p = **20**.
- p[2] = *(p + 2) بتشاور على a[3]، فالقيمة **40**.
- p - 1 بتشاور على a[0]، إذن *(p - 1) = **10**.
- p + 3 بتتحرك تلات ints من a[1] لـ a[4]، إذن *p = **50**.

الفكرة الأساسية: حساب الـ pointer مقاس بـ sizeof(int). p + 1 بتتحرك 4 bytes، مش byte واحد.`,
}

const reverseListExample: ChapterExtra['examples'][number] = {
  title: 'Reverse a singly linked list',
  kind: 'code',
  caption: 'Reverse 1 -> 2 -> 3 -> NULL in one pass and O(1) extra space.',
  captionAr: 'اعكس 1 -> 2 -> 3 -> NULL في مرور واحد وبمساحة إضافية O(1).',
  code: `Node* prev = nullptr;
Node* curr = head;
while (curr != nullptr) {
    Node* next = curr->next;
    curr->next = prev;
    prev = curr;
    curr = next;
}
head = prev;`,
  solution: `Start: prev = NULL, curr = 1.

1. Save next = 2; set 1->next = NULL; prev = 1; curr = 2.
2. Save next = 3; set 2->next = 1; prev = 2; curr = 3.
3. Save next = NULL; set 3->next = 2; prev = 3; curr = NULL.
4. Loop ends. head = prev = 3.

Result: **3 -> 2 -> 1 -> NULL**. Time O(n), extra space O(1).`,
  solutionAr: `البداية: prev = NULL، curr = 1.

1. احفظ next = 2؛ خلي 1->next = NULL؛ prev = 1؛ curr = 2.
2. احفظ next = 3؛ خلي 2->next = 1؛ prev = 2؛ curr = 3.
3. احفظ next = NULL؛ خلي 3->next = 2؛ prev = 3؛ curr = NULL.
4. اللف يخلص. head = prev = 3.

الناتج: **3 -> 2 -> 1 -> NULL**. الزمن O(n)، والمساحة الإضافية O(1).`,
}

const balancedExample: ChapterExtra['examples'][number] = {
  title: 'Check balanced parentheses',
  kind: 'problem',
  caption: 'Use a stack to decide whether "{ [ ( ) ] }" and "([)]" are balanced.',
  captionAr: 'استخدم stack عشان تحدد إذا كان "{ [ ( ) ] }" و"([)]" متوازنين.',
  solution: `**"{ [ ( ) ] }"**

1. Push {, [, (.
2. Read ) — top is (, match, pop.
3. Read ] — top is [, match, pop.
4. Read } — top is {, match, pop.
5. Stack is empty → **balanced**.

**"([)]"**

1. Push (, [.
2. Read ) — top is [, not ( → **not balanced**.

Rule: on a closing bracket, the stack must be non-empty and its top must be the matching opener. At the end the stack must be empty.`,
  solutionAr: `**"{ [ ( ) ] }"**

1. اضغط {، [، (.
2. اقرأ ) — الـ top هو (، مطابق، pop.
3. اقرأ ] — الـ top هو [، مطابق، pop.
4. اقرأ } — الـ top هو {، مطابق، pop.
5. الـ stack فاضي → **متوازن**.

**"([)]"**

1. اضغط (، [.
2. اقرأ ) — الـ top هو [، مش ( → **مش متوازن**.

القاعدة: عند قوس قافل، الـ stack لازم يكون مش فاضي والـ top لازم يكون القوس الفاتح المطابق. وفي النهاية الـ stack لازم يكون فاضي.`,
}

const circularWrapExample: ChapterExtra['examples'][number] = {
  title: 'Circular queue wrap-around',
  kind: 'problem',
  caption: 'Trace front and rear for a circular queue of size 5.',
  captionAr: 'اتبع front وrear في circular queue سعتها 5.',
  solution: `Start: size = 5, front = 0, rear = 0.

1. enqueue A → rear = 1.
2. enqueue B → rear = 2.
3. enqueue C → rear = 3.
4. enqueue D → rear = 4.
5. dequeue → returns A, front = 1.
6. enqueue E → rear = (4 + 1) % 5 = 0 (wrapped).
7. enqueue F → isFull? (0 + 1) % 5 = 1 = front → **full**, reject F.

The queue now holds B, C, D, E. Advancing rear with modulo reuses the slot freed by dequeue instead of running past the array.`,
  solutionAr: `البداية: size = 5، front = 0، rear = 0.

1. enqueue A → rear = 1.
2. enqueue B → rear = 2.
3. enqueue C → rear = 3.
4. enqueue D → rear = 4.
5. dequeue → بيرجع A، front = 1.
6. enqueue E → rear = (4 + 1) % 5 = 0 (لفّت).
7. enqueue F → isFull؟ (0 + 1) % 5 = 1 = front → **مليان**، ارفض F.

الـ queue دلوقتي فيها B, C, D, E. تقديم rear بالـ modulo بيعيد استخدام الخانة اللي اتحررت من الـ dequeue بدل ما يتجاوز الـ array.`,
}

const reconstructExample: ChapterExtra['examples'][number] = {
  title: 'Rebuild a binary tree from traversals',
  kind: 'problem',
  caption: 'Given preorder = [4,2,1,3,6,5,7] and inorder = [1,2,3,4,5,6,7], rebuild the tree.',
  captionAr: 'بمعرفة preorder = [4,2,1,3,6,5,7] وinorder = [1,2,3,4,5,6,7]، أعد بناء الشجرة.',
  solution: `1. Preorder's first value is the root: **4**.
2. In inorder, everything left of 4 is the left subtree: **[1,2,3]**. Everything right is the right subtree: **[5,6,7]**.
3. Left subtree: preorder segment [2,1,3] → root 2; inorder [1,2,3] → left [1], right [3].
4. Right subtree: preorder segment [6,5,7] → root 6; inorder [5,6,7] → left [5], right [7].

Result:

        4
       / \\
      2   6
     / \\ / \\
    1  3 5  7

A preorder traversal alone cannot rebuild the tree because it does not show where the left subtree ends.`,
  solutionAr: `1. أول قيمة في preorder هي الـ root: **4**.
2. في inorder، كل اللي على شمال 4 هو الـ left subtree: **[1,2,3]**. وكل اللي على اليمين هو الـ right subtree: **[5,6,7]**.
3. الـ left subtree: مقطع preorder [2,1,3] → root 2؛ وinorder [1,2,3] → شمال [1] ويمين [3].
4. الـ right subtree: مقطع preorder [6,5,7] → root 6؛ وinorder [5,6,7] → شمال [5] ويمين [7].

الناتج:

        4
       / \\
      2   6
     / \\ / \\
    1  3 5  7

الـ preorder لوحده مش كفاية لإعادة بناء الشجرة لأنه مش بيوضح فين ينتهي الـ left subtree.`,
}

const bstDeleteExample: ChapterExtra['examples'][number] = {
  title: 'Delete a BST node with two children',
  kind: 'problem',
  caption: 'Delete 30 from the BST 50(30(20,40),70(60,80)).',
  captionAr: 'احذف 30 من الـ BST: 50(30(20,40),70(60,80)).',
  solution: `The tree:

            50
           /  \\
         30    70
        / \\   / \\
       20 40 60 80

Node 30 has two children, so it cannot be removed directly.

1. Find the **inorder successor**: the minimum of the right subtree of 30.
2. Right subtree is [40]; its minimum is **40** (no left child).
3. Copy 40 into the node that held 30.
4. Delete the original 40 node from the right subtree.

Result:

            50
           /  \\
         40    70
        /     / \\
       20    60 80

Check: inorder is 20, 40, 50, 60, 70, 80 — still sorted.`,
  solutionAr: `الشجرة:

            50
           /  \\
         30    70
        / \\   / \\
       20 40 60 80

الـ node 30 عندها طفلين، فمينفعش تتحذف مباشرة.

1. لاقي الـ **inorder successor**: أصغر عنصر في الـ right subtree بتاع 30.
2. الـ right subtree هي [40]؛ أصغر عنصر فيها **40** (ملهاش left child).
3. انسخ 40 في الـ node اللي كانت شايلة 30.
4. احذف node الـ 40 الأصلية من الـ right subtree.

الناتج:

            50
           /  \\
         40    70
        /     / \\
       20    60 80

تحقق: الـ inorder هو 20, 40, 50, 60, 70, 80 — لسه مرتب.`,
}

const topoExample: ChapterExtra['examples'][number] = {
  title: 'Topological order of a DAG',
  kind: 'problem',
  caption: 'Find a valid topological order for the edges 5→2, 5→0, 4→0, 4→1, 2→3, 3→1.',
  captionAr: 'لاقي ترتيب topological صحيح للـ edges: 5→2، 5→0، 4→0، 4→1، 2→3، 3→1.',
  solution: `Compute in-degrees:

| Vertex | In-degree |
|---|---|
| 5 | 0 |
| 4 | 0 |
| 2 | 1 (from 5) |
| 0 | 2 (from 5, 4) |
| 3 | 1 (from 2) |
| 1 | 2 (from 4, 3) |

Repeatedly remove a vertex with in-degree 0 and subtract 1 from its neighbours:

1. Remove 5 → 2 becomes 0; 0 becomes 1.
2. Remove 4 → 0 becomes 0; 1 becomes 1.
3. Remove 2 → 3 becomes 0.
4. Remove 3 → 1 becomes 0.
5. Remove 0 and 1 in any order.

One valid order: **5, 4, 2, 3, 0, 1**. Many orders can be valid; the only requirement is that every edge points forward. A cycle would leave no zero-in-degree vertex and make the sort impossible.`,
  solutionAr: `احسب الـ in-degrees:

| Vertex | In-degree |
|---|---|
| 5 | 0 |
| 4 | 0 |
| 2 | 1 (من 5) |
| 0 | 2 (من 5 و4) |
| 3 | 1 (من 2) |
| 1 | 2 (من 4 و3) |

كل مرة شيل vertex عندها in-degree = 0 وقلل 1 من جيرانها:

1. شيل 5 → 2 تبقى 0، و0 تبقى 1.
2. شيل 4 → 1 تبقى 1.
3. شيل 2 → 3 تبقى 0.
4. شيل 3 → 1 تبقى 0.
5. شيل 0 و1 بأي ترتيب.

ترتيب صحيح: **5, 4, 2, 3, 0, 1**. ممكن يكون فيه ترتيبات صحيحة كتير؛ الشرط الوحيد إن كل edge تتجه للأمام. لو فيه cycle مش هيبقى فيه vertex بـ in-degree 0 والترتيب يبقى مستحيل.`,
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

## 8. الـ Data Structure = تخزين + عقد (Contract)

التعريف فيه تلات أجزاء، والامتحان بيسأل في التلاتة:

1. **التخزين (Storage)** — العناصر متحطة في الميموري إزاي: بلوك متواصل، nodes متفرقة، ولا table.
2. **العلاقة (Relationship)** — اللي بيربط العناصر: تسلسل، هرم، ولا شبكة.
3. **العمليات (Operations)** — الأكشنز المسموحة وتكلفتها: insert, delete, search, traverse, access.

نفس الفكرة المنطقية ممكن تكلفتها تختلف جدًا حسب التنفيذ. الـ **Stack** لو متنفذ بـ **array** بيبقى push/pop بتاعه **O(1)** لكن السعة ثابتة؛ ولو متنفذ بـ **linked list** برضه **O(1)** لكن بيكبر وقت الحاجة ويدفع تكلفة pointers. اسم "Stack" بيوصف السلوك، مش الأداء.

الـ **Abstract Data Type (ADT)** هو العقد: مجموعة قيم + عمليات موصوفة بشكل مستقل عن اللغة والتنفيذ. أما الـ **data structure** فهي طريقة واحدة حقيقية لتحقيق العقد ده.

| ADT | القاعدة الأساسية | العمليات المعتادة |
|---|---|---|
| **List** | مجموعة مرتبة، التكرار مسموح | insert, delete, get, traverse |
| **Stack** | الإدخال والحذف من نهاية واحدة (LIFO) | push, pop, peek |
| **Queue** | إدخال من الخلف وحذف من الأمام (FIFO) | enqueue, dequeue, front |
| **Set** | مفيش تكرار، العضوية هي المهمة | add, remove, contains |
| **Map / dictionary** | بحث بمفتاح → قيمة | put, get, remove |

## 9. اختيار الـ Structure: طريقة مبنية على التكلفة

ماتختارش بالعادة. اسأل أربع أسئلة بالترتيب:

1. **أنهي عملية هي الأكثر؟** قراءة، كتابة، بحث، ولا مرور مرتب؟
2. **بتتكرر قد إيه؟** اختار الهيكل اللي بيخلي العملية **الأكثر تكرارًا** رخيصة.
3. **الحجم معروف وثابت؟** معروف وثابت → **Array**. مش معروف أو متغير → **Linked / dynamic structure**.
4. **الترتيب مهم؟** ترتيب الإدخال → stack/queue. ترتيب مفروز → BST أو sorted array. هرم → tree. علاقات حرة → graph.

**مقارنة محلولة.** برنامج بيخزن 50,000 سجل طالب، بيعمل 1,000,000 قراءة بالـ index في اليوم، وحوالي 20 إدخال في النص.

- **Array:** كل قراءة **O(1)**، فالقراءات بتكلف حوالي 1,000,000 خطوة. الإدخال في النص بيزح في المتوسط 25,000 عنصر، فـ 20 إدخال ≈ 500,000 خطوة. الإجمالي ≈ 1.5M خطوة.
- **Linked list:** كل قراءة **O(n)**، فـ 1,000,000 قراءة ممكن توصل 50,000,000,000 خطوة. الإدخال رخيص بعد ما تلاقي المكان، لكن إيجاد المكان نفسه **O(n)**. النتيجة أسوأ بمراحل.

**القرار:** **Array** (أو dynamic array) لأن القراءات هي الأكثر. لو الشغل كان 1,000,000 إدخال في الأول و20 قراءة بس، الـ **Linked list** هيكسب.

## 10. Static و Dynamic: معنى الكلمات بالظبط

- **Static** معناها **أقصى حجم ثابت وقت الإنشاء**. العناصر نفسها ممكن تتغير؛ اللي ثابت هو الـ capacity.
- **Dynamic** معناها الهيكل **بيحجز ويفرّج ميموري أثناء التشغيل**. مش لا نهائي: محدود بالميموري المتاحة وبـ allocator overhead.

| الخاصية | Array | Linked list |
|---|---|---|
| شكل الميموري | بلوك واحد متواصل | Nodes متفرقة في الـ heap |
| السعة | ثابتة من الإنشاء | بتكبر وتصغر node بـ node |
| ميموري إضافية للعنصر | مفيش | pointer أو اتنين |
| Cache behaviour | ممتاز (sequential) | ضعيف (pointer chasing) |
| الوصول بالـ index | O(1) | O(n) |
| Insert/delete في مكان معروف | O(n) بسبب الإزاحة | O(1) بتغيير pointers |

تقدير مفيد: على جهاز 64-bit الـ \`int\` = 4 bytes والـ pointer = 8 bytes. مليون int في **array** ≈ **4 MB**، لكن في **singly linked list** ≈ **12 MB** (4 بيانات + 8 pointer لكل node) قبل allocator overhead. المرونة مش ببلاش.

## 11. فخاخ الامتحان

- الـ **Tree** والـ **Graph** هما **non-linear** حتى لو فيهم مسارات.
- الـ **Stack** والـ **Queue** هما **logical** structures: ممكن تتبني فوق **array** أو **linked list**.
- الـ **Array** **static**، لكن الـ **dynamic array** اللي بتعيد الحجز تنفيذ مختلف.
- **Physical** مش معناها "متخزن على الديسك"؛ معناها ليه شكل حقيقي في الميموري.
- في C++ أعضاء الـ **class** **private by default**؛ أما الـ \`struct\` فأعضاؤها public by default.
- كلمة "أسرع" مالها معنى من غير تحديد **العملية** و**التنفيذ**. دايمًا قول أنهي operation وأنهي implementation.
`,
    examples: [overviewExample, overviewMemoryExample],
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

لو بعتّ مصفوفة كبيرة by value، ده هينسخ البلوك كله، وده بطيء؛ عشان كده C++ بتبعت المصفوفات كعنوان.

## 8. نموذج الذاكرة ورا الـ Pointers

تخيل الميموري كأنها **array طويلة من البايتات (bytes)**، كل بايت ليه **address** رقمي. المتغير بياخد بايت أو أكتر متواصلين، وعنوانه هو عنوان أول بايت فيه.

- \`&x\` بترجع عنوان \`x\`.
- \`int *p = &x;\` بتخزن العنوان ده في \`p\`.
- \`*p\` معناها "الكائن الموجود في العنوان اللي جوه \`p\`".
- \`*(&x)\` هي بالظبط \`x\`.

**نوع الـ pointer مهم**. \`int*\` بيقول للكومبايلر يقرأ كام بايت وقت الـ dereference، و\`p + 1\` تتحرك قد إيه. الـ pointer نفسه عادة **4 bytes على جهاز 32-bit و8 bytes على 64-bit**، بغض النظر عن اللي بيشاور عليه.

فيه إعلان بيضحك على الناس:

    int *p, q;     // p is int*, q is int
    int *p, *q;    // both are int*

الـ \`*\` بتخص الاسم اللي بعدها، مش نوع المتغير كله.

## 9. Pointer arithmetic و Array indexing

حساب الـ pointer **مقاس بحجم النوع اللي بيشاور عليه**:

    int a[5] = {10, 20, 30, 40, 50};
    int *p = a;          // same as &a[0]

- \`p\` بتشاور على \`a[0]\`.
- \`p + 1\` بتشاور على \`a[1]\`، أي بعد \`sizeof(int)\` بايت — مش بايت واحد.
- \`*(p + 3)\` هي \`a[3]\` يعني 40.
- \`p[2]\` معناها \`*(p + 2)\` يعني 30.

عشان كده القاعدتين دول صح دايمًا:

    a[i]  ==  *(a + i)
    &a[i] ==  a + i

اسم المصفوفة **بيتحول (decays)** لـ pointer لأول عنصر في معظم التعبيرات. لكنه مش متغير pointer قابل للتغيير: \`a = p;\` غير قانوني.

في مصفوفة 2D متخزنة row-major، عنوان \`a[r][c]\` هو:

    base + (r * number_of_columns + c) * element_size

**Trace محلول.** بالمصفوفة اللي فوق و\`int *p = a + 2;\`:

- \`*p\` → 30
- \`p[-1]\` → 20 (صح لأنه لسه جوه المصفوفة)
- \`p + 2\` → عنوان \`a[4]\`
- \`*(p + 2)\` → 50

الوصول لـ \`a + 4\` (واحد بعد آخر عنصر) مسموح لحساب العنوان بس؛ الـ dereference بتاعه **undefined behaviour**.

## 10. Pass by value و Pointer و Reference

| الطريقة | الدالة بتستقبل إيه | تقدر تغيّر متغير المتصل؟ | الشكل |
|---|---|---|---|
| **Pass by value** | نسخة من القيمة | لأ | \`void f(int x)\` |
| **Pass by pointer** | نسخة من العنوان | أيوه، عن طريق \`*p\` | \`void f(int* p)\` |
| **Pass by reference** | alias للكائن الأصلي | أيوه | \`void f(int& x)\` |

مثال الـ swap الشهير:

    void badSwap(int a, int b)  { int t = a; a = b; b = t; }   // no effect outside
    void goodSwap(int& a, int& b) { int t = a; a = b; b = t; } // works

الـ pass by pointer في الحقيقة **pass by value** على مستوى اللغة: الـ pointer بيتنسخ، لكن النسختين بيشاوروا على نفس الكائن. عشان كده الدالة تقدر تعدّل الكائن، لكن مش تقدر تخلي pointer المتصل يشاور على مكان تاني إلا لو بعتّ \`int**\`.

المصفوفات فعليًا بتتبعت بالعنوان. \`void f(int a[])\` بتستقبل pointer، فـ \`sizeof(a)\` جوه الدالة هو حجم pointer، **مش** حجم المصفوفة الأصلية.

## 11. Pointers خطيرة

| المشكلة | معناها | تتجنبها إزاي |
|---|---|---|
| **Null pointer** | بتشاور على address 0؛ dereference بيتعمل crash | افحص \`if (p != nullptr)\` |
| **Wild pointer** | pointer مش متinitialise وفيه garbage | دايمًا initialise بـ \`nullptr\` |
| **Dangling pointer** | بتشاور على ميموري اتحررت أو خرجت من scope | خليها \`nullptr\` بعد \`delete\`؛ ماترجعش عنوان local |
| **Memory leak** | ميموري متحجزة ومش بتتحرر | كل \`new\` لازم يقابله \`delete\`، أو smart pointers |
| **Double delete** | تحرير نفس البلوك مرتين | مالك واحد لكل allocation؛ صفّر بعد الحذف |

## 12. فخاخ الامتحان

- \`sizeof(array)\` = إجمالي بايتات المصفوفة؛ \`sizeof(pointer)\` = 4 أو 8. جوه دالة استقبلت array، معاك pointer بس.
- \`p + 1\` بتتحرك **عنصر واحد**، مش بايت واحد.
- \`a[i]\` و\`*(a + i)\` نفس الحاجة؛ \`&a[i]\` و\`a + i\` نفس الحاجة.
- اسم المصفوفة **مش قابل للإسناد** رغم أنه بيتحول لـ pointer.
- \`int *p, q;\` بتعرّف **pointer واحد وint واحد**.
- حذف pointer مش بيغيّر قيمته؛ يفضل dangling لحد ما تخليه \`nullptr\`.
`,
    examples: [...(old['data-structure/c1']?.examples ?? []), pointerArithmeticExample],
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

> **فخ الامتحان:** الإدخال في linked list بيكون O(1) بس لما المكان يكون معروف بالفعل. إيجاد المكان ده عادةً O(n)، فـ "insert at position k" كاملة بتكون O(n).

## 7. الـ Nodes عايشة في الميموري إزاي؟

الـ linked list **مش** بتحجز بلوك واحد كبير. كل node عبارة عن **allocation منفصلة في الـ heap**، بتتعمل وقت الحاجة:

    struct Node {
        int data;
        Node* next;
    };

الـ node فيها القيمة + عنوان الـ node اللي بعدها. والقائمة نفسها بتتوصل من خلال **head** بس. ده معناه تلات حاجات:

1. **لو ضاع الـ head، ضاعت القائمة.** لو مفيش pointer تاني جوه السلسلة، الـ nodes بتبقى unreachable وبتعمل leak.
2. **الترتيب منطقي مش فيزيائي.** الـ nodes المتتالية ممكن تكون بعيدة عن بعض في الميموري.
3. **الحجز node بـ node.** كل node بتكلف heap allocation؛ الـ array بتحجز مرة واحدة.

الصورة:

    head
     |
     v
    +------+------+    +------+------+    +------+------+
    | 10   |  *---+--->| 20   |  *---+--->| 30   | NULL |
    +------+------+    +------+------+    +------+------+

## 8. الإدخال والحذف من غير ما تضيّع القائمة

ترتيب إسناد الـ pointers مش شكل؛ الترتيب الغلط بيكسر السلسلة.

**الإدخال في الـ head — O(1):**

    Node* newNode = new Node{value, head};
    head = newNode;

الـ node الجديدة لازم تشاور على الـ head القديم **قبل** ما \`head\` يتغير. لو كتبت \`head = newNode\` الأول، هتضيّع باقي القائمة.

**الإدخال بعد node اسمها \`p\` — O(1):**

    Node* newNode = new Node{value, p->next};
    p->next = newNode;

برضه احفظ \`p->next\` في الـ node الجديدة قبل ما تغيّر \`p->next\`.

**حذف الـ head — O(1):**

    Node* temp = head;
    head = head->next;
    delete temp;

**حذف node في النص — O(n) للوصول وO(1) للفصل:**

    Node* prev = head;
    while (prev->next != target) prev = prev->next;
    prev->next = target->next;
    delete target;

**Trace محلول.** ابدأ بـ \`10 -> 20 -> 30\` وأدخل 15 بعد الـ node اللي فيها 10:

1. \`newNode->next = p->next\` → 15 بتشاور على 20.
2. \`p->next = newNode\` → 10 بتشاور على 15.
3. النتيجة: \`10 -> 15 -> 20 -> 30\`.

لو عملت الخطوة 2 الأول، 10 هتشاور على 15 و15 لسه مش شايرة على حاجة مفيدة، و20 هتضيع.

## 9. الأنواع وامتى تستخدم كل واحد

| النوع | Links لكل node | تقدر تتحرك لورا؟ | حذف بـ node pointer بس؟ | الاستخدام |
|---|---|---|---|---|
| **Singly linked** | \`next\` | لأ | لأ — محتاج اللي قبلها | Stacks وqueues بسيطة ومسح للأمام |
| **Doubly linked** | \`prev\`, \`next\` | أيوه | أيوه، في O(1) | Undo history وLRU caches ومحررات النصوص |
| **Circular singly** | \`next\` (آخر واحدة → الأولى) | لأ | لأ | Round-robin scheduling وcircular buffers |
| **Circular doubly** | \`prev\`, \`next\` | أيوه | أيوه | Playlists وcaches متقدمة |

في القائمة **circular** مفيش \`NULL\` تنهي بيها. شرط اللف بيبقى "قف لما ترجع للـ head"، وإلا الـ traversal مش هتخلص.

## 10. التعقيد: إيه اللي فعلاً O(1)

| العملية | التكلفة | السبب |
|---|---|---|
| الوصول للعنصر رقم k | **O(n)** | لازم تمشي k links |
| البحث عن قيمة | O(n) | مفيش random access |
| الإدخال في الـ head | **O(1)** | تغييرين pointers |
| الحذف من الـ head | **O(1)** | تغيير pointer واحد |
| الإدخال في الـ tail بـ head بس | O(n) | لازم تمشي لآخر node |
| الإدخال في الـ tail مع tail pointer | **O(1)** | وصول مباشر لآخر node |
| الإدخال بعد node معروفة | **O(1)** | إعادة ربط pointers |
| حذف node معروفة (singly) | O(n) | محتاج اللي قبلها |
| حذف node معروفة (doubly) | **O(1)** | الـ \`prev\` متاح |
| المرور على القائمة كلها | O(n) | زيارة كل node |

جملة "الإدخال في linked list هو O(1)" ناقصة. هو O(1) **بس لما تكون ماسك المكان**. إيجاد المكان عادة O(n)، فـ "insert at index k" هي O(n).

## 11. Trace محلول: بناء وtraverse وreverse

لو بنيت بالإدخال في الـ head بالقيم 1 و2 و3، الترتيب بيطلع معكوس:

    insert 1: 1
    insert 2: 2 -> 1
    insert 3: 3 -> 2 -> 1

الـ traversal بتطبع 3 و2 و1 وتقف لما الـ pointer يبقى \`NULL\`.

عكس singly linked list بيستخدم تلات pointers:

    Node* prev = nullptr;
    Node* curr = head;
    while (curr != nullptr) {
        Node* next = curr->next;  // save the rest
        curr->next = prev;        // reverse the link
        prev = curr;              // advance prev
        curr = next;              // advance curr
    }
    head = prev;

لـ \`1 -> 2 -> 3\`، بعد اللف القائمة بتبقى \`3 -> 2 -> 1\` و\`prev\` بتشاور على الـ head الجديد. اللف O(n) وقت وO(1) مساحة إضافية.

## 12. فخاخ الامتحان

- الـ linked-list nodes عادة **مش متواصلة** في الميموري.
- آخر node بتشاور على **NULL** في القائمة غير الـ circular.
- الإدخال في الـ head O(1)؛ الإدخال في position k هو O(n).
- حذف node في singly linked list محتاج **اللي قبلها**؛ في doubly مش محتاج.
- القائمة الـ circular ملهاش NULL terminator، فالـ traversal الغلط بيلف للأبد.
- الـ \`head\` مش dummy node؛ هو pointer لأول node حقيقية (إلا لو التنفيذ بيستخدم dummy header بشكل مقصود).
`,
    examples: [...old['data-structure/c2'].examples, reverseListExample],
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
- لتقييم postfix بالـ stack: اقرأ من الشمال لليمين. اضغط الـ operands. لما يظهر operator، اعمل **pop لقيمة1 وبعدين قيمة2** واحسب **قيمة2 op قيمة1** (الترتيب مهم في − و /). اضغط الناتج.

## 4. الـ Stack invariant وتنفيذيه

الـ Stack معرّف بقاعدة واحدة: **كل الإدخال والحذف من نفس النهاية**. النهاية دي اسمها الـ top. من القاعدة الواحدة دي الـ LIFO بيطلع تلقائي.

**تنفيذ الـ Array.** خلي عندك integer اسمه \`top\`:

- Stack فاضي: \`top = -1\`.
- Push: افحص إنه مليان، زوّد \`top\`، وبعدين خزّن في \`stack[top]\`.
- Pop: افحص إنه فاضي، اقرأ \`stack[top]\`، وبعدين قلّل \`top\`.
- Peek: اقرأ \`stack[top]\` من غير تغيير.
- Full لما \`top == capacity - 1\`؛ empty لما \`top == -1\`.

    push(x):
        if top == capacity - 1: error "overflow"
        top = top + 1
        stack[top] = x

    pop():
        if top == -1: error "underflow"
        x = stack[top]
        top = top - 1
        return x

**تنفيذ الـ Linked.** الـ top pointer هو head القائمة. الـ push بتحجز node وتربطها قبل الـ top القديم؛ والـ pop بتفصلها وتحررها. الاتنين O(1)، والـ stack **مش بيمتلي** إلا لو الـ heap خلص.

| الخاصية | Array stack | Linked stack |
|---|---|---|
| السعة | ثابتة من الإنشاء | بتكبر وقت الحاجة |
| Push / pop | O(1) | O(1) |
| Overflow ممكن؟ | أيوه | بس لما الميموري تخلص |
| ميموري إضافية | مفيش لكل عنصر | pointer لكل node |
| Cache behaviour | أحسن | أسوأ |
| الوصول تحت الـ top | ممنوع بالـ ADT | ممنوع بالـ ADT |

**Underflow مقابل Overflow.** الـ *Underflow* يعني pop/peek على stack فاضي. الـ *Overflow* يعني push على stack **ثابت الحجم** ومليان. الـ linked stack مابيعملش overflow بالمعنى ده، فأي اختيار بيقول "linked stack overflows when full" غلط.

## 5. Infix وPrefix وPostfix: إجراء كامل

| الصيغة | مكان الـ operator | مثال | محتاجة أقواس؟ |
|---|---|---|---|
| **Infix** | بين الـ operands | \`A + B * C\` | أيوه، لأن الـ precedence مهم |
| **Prefix** | قبل الـ operands | \`+ A * B C\` | لأ |
| **Postfix** | بعد الـ operands | \`A B C * +\` | لأ |

**تحويل infix لـ postfix بالـ stack.** اقرأ من الشمال لليمين:

1. Operand → ضيفه للـ output.
2. \`(\` → اضغطه.
3. \`)\` → اعمل pop وضيف للـ output لحد ما تلاقي \`(\`؛ ارمي الـ \`(\`.
4. Operator → طالما الـ top عنده **precedence أعلى أو مساوي**، اعمل pop للـ output؛ بعدين اضغط الـ operator.
5. نهاية الإدخال → اعمل pop لكل اللي فاضل.

الـ precedence: \`^\` الأعلى (right-associative)، بعده \`* /\`، بعده \`+ -\`. الأقواس بتتغلب على الكل.

**تحويل محلول: \`A + B * (C - D)\`**

| Token | Stack | Output |
|---|---|---|
| A | | A |
| + | + | A |
| B | + | A B |
| * | + * | A B |
| ( | + * ( | A B |
| C | + * ( | A B C |
| − | + * ( − | A B C |
| D | + * ( − | A B C D |
| ) | + * | A B C D − |
| end | | A B C D − * + |

الناتج: **\`A B C D - * +\`**، وده يطابق الـ prefix \`+ A * B - C D\`.

**تقييم postfix \`5 3 + 8 2 - *\`:**

| Token | الإجراء | Stack |
|---|---|---|
| 5 | push | 5 |
| 3 | push | 5 3 |
| + | pop 3، pop 5، push 5+3 | 8 |
| 8 | push | 8 8 |
| 2 | push | 8 8 2 |
| − | pop 2، pop 8، push 8−2 | 8 6 |
| * | pop 6، pop 8، push 8×6 | 48 |

الناتج: **48**. في \`−\` و\`/\`، **تاني قيمة بتتعملها pop هي الـ left operand**: \`8 - 2\` مش \`2 - 8\`.

**الأقواس المتوازنة.** اضغط كل قوس فاتح. عند قوس قافل، الـ stack لازم يكون مش فاضي والـ top لازم يكون القوس الفاتح المطابق؛ بعدين pop. في النهاية الـ stack لازم يكون فاضي. ده بيكشف \`(()\` (قوس فاتح متبقي) و\`())\` (قوس قافل والـ stack فاضي).

## 6. الـ Recursion والـ Call Stack

كل function call بتعمل **stack frame** فيه return address والـ parameters والمتغيرات المحلية. النداءات الـ recursive بتكدّس frames فوق بعض، والرجوع بيعمل pop بالعكس. عشان كده الـ recursion بطبيعتها LIFO، وعشان كده الـ infinite recursion بتعمل **stack overflow**.

أقصى عمق recursion محدود بميموري الـ stack، مش بعدد الخطوات المنطقية. أي خوارزمية recursive ممكن تتكتب iterative بـ stack صريح.

## 7. فخاخ الامتحان

- **Peek/top بتقرأ من غير حذف؛ pop بتحذف.** ماتخلطهمش.
- \`top = -1\` معناها فاضي في array stack؛ \`top = 0\` معناها فيه عنصر واحد.
- في تقييم postfix، **أول قيمة بتتعملها pop هي الـ right operand**.
- الـ Prefix والـ Postfix مش محتاجين أقواس، لكن الـ infix محتاج.
- الـ Stack **مش** FIFO، والـ Queue **مش** LIFO.
- الـ linked stack مالوش capacity ثابتة، فجملة "stack is full" تخص تنفيذ الـ array بس.
- Function calls وundo وback navigation وbracket matching كلها stack applications، مش queue.
`,
    examples: [...(old['data-structure/c3']?.examples ?? []).slice(0, 2), balancedExample],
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

## 7. الـ FIFO invariant

الـ Queue ليها **نهايتين ولكل واحدة شغل مختلف**:

- **rear / back** — المكان الوحيد اللي بيحصل فيه الإدخال.
- **front / head** — المكان الوحيد اللي بيحصل فيه الحذف.

عشان كده أول عنصر دخل هو أول عنصر هيخرج. دي مش تفصيلة تنفيذ؛ دي التعريف نفسه. أي هيكل بيدخل من الـ rear ويحذف من الـ front هو queue، سواء استخدم array أو linked list.

## 8. حساب الـ Circular Queue

في array queue ساذجة، \`front\` و\`rear\` الاتنين بيتحركوا للأمام. بعد حذف كتير، المساحة الفاضية في الأول مش بتتعاد استخدامها، فالـ queue بتبان مليانة وهي فاضية تقريبًا. الـ **circular queue** بتحل ده بالـ modulo.

خلي \`size\` هي السعة:

    enqueue(x):
        if isFull(): error "queue full"
        rear = (rear + 1) % size
        data[rear] = x

    dequeue():
        if isEmpty(): error "queue empty"
        x = data[front]
        front = (front + 1) % size
        return x

    isEmpty: front == rear        (when one slot is sacrificed)
    isFull:  (rear + 1) % size == front

طريقة الـ sacrificed slot بتسيب خانة واحدة مش مستخدمة عشان full وempty ما يبقوش الاتنين \`front == rear\`. البديل إنك تخزن \`count\` صريح: full لما \`count == size\`، وempty لما \`count == 0\`.

**Trace محلول** بـ \`size = 5\` و\`front = 0\` و\`rear = 0\`:

1. enqueue A → \`rear = 1\`، الخانات: A
2. enqueue B → \`rear = 2\`، الخانات: A B
3. enqueue C → \`rear = 3\`، الخانات: A B C
4. dequeue → بيرجع A، \`front = 1\`
5. enqueue D → \`rear = 4\`، الخانات: B C D
6. dequeue → بيرجع B، \`front = 2\`
7. enqueue E → \`rear = (4 + 1) % 5 = 0\`، الخانات: C D E (لفّت)

بعد الخطوة 7 الـ queue هي \`C D E\` والـ indices الاتنين لفّوا. من غير modulo، \`rear\` كان هيعدي آخر الـ array.

## 9. الـ Linked Queue

الـ linked queue بتحتفظ بـ **pointerين**:

- \`front\` بيشاور على الـ node اللي هتتحذف.
- \`rear\` بيشاور على الـ node اللي هيحصل عندها الإدخال الجاي.

    struct Node { int data; Node* next; };

    enqueue(x):
        Node* n = new Node{x, nullptr};
        if (rear == nullptr) front = rear = n;   // empty queue
        else { rear->next = n; rear = n; }

    dequeue():
        if (front == nullptr) error "queue empty"
        Node* t = front;
        front = front->next;
        if (front == nullptr) rear = nullptr;    // queue became empty
        delete t;

الاتنين **O(1)**. الحالة الخاصة بعد حذف آخر عنصر مهمة: لو \`rear\` ماتصفّرش لـ \`nullptr\`، الـ enqueue الجاي هيكتب في pointer محرر.

| التنفيذ | enqueue | dequeue | السعة | أكبر عيب |
|---|---|---|---|---|
| **Naive array** | O(1) | O(n) لو فيه shifting | ثابتة | مساحة مهدرة في الأول |
| **Circular array** | O(1) | O(1) | ثابتة | غموض full/empty لو مش متعالج |
| **Linked queue** | O(1) | O(1) | ديناميكية | Pointer overhead وallocations |

## 10. أنواع الـ Queue

- **Deque (double-ended queue)** — إدخال وحذف من **النهايتين**؛ الـ queue العادية بتسمح بنهاية واحدة لكل عملية.
- **Priority queue** — العنصر الأعلى أولوية هو اللي بيخرج، مش الأقدم؛ فهي **مش FIFO**.
- **Circular queue** — queue بتلف في الـ storage؛ لكنها لسه FIFO.
- **Input/output-restricted deque** — queue بنهاية مقفولة للإدخال أو للإخراج.

## 11. فخاخ الامتحان

- الـ Queue **FIFO**، مش LIFO.
- \`enqueue\` بتدخل في الـ **rear**؛ \`dequeue\` بتحذف من الـ **front**.
- في circular queue، حرّك الـ indices بالـ \`% size\`.
- بطريقة الـ sacrificed slot، الـ queue مليانة لما \`(rear + 1) % size == front\`، مش لما \`rear == size - 1\`.
- بعد حذف آخر node في linked queue، صفّر **\`front\` و\`rear\`** الاتنين لـ \`nullptr\`.
- الـ BFS بيستخدم **queue**؛ الـ DFS بيستخدم **stack** (أو recursion).
- الـ Priority queue مش FIFO، فهي مش queue عادية.
`,
    examples: [...(old['data-structure/c3']?.examples ?? []).slice(2), circularWrapExample],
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
- **Decision trees** وsyntax trees وHuffman coding trees.

## 4. التعريف الرسمي وقواعد العد

الـ **Tree** ممكن تتعرف بشكل recursive:

- الـ node الواحدة شجرة.
- لو \`T1, T2, …, Tk\` شجرات، فالـ root الجديد اللي بياخدهم كأطفال هو شجرة.

وبشكل مكافئ، الشجرة هي **graph متصل من غير cycles**. التعريفان بيدّوا أشهر حقائق العد في الامتحانات:

- الشجرة اللي فيها **n nodes** فيها بالظبط **n − 1 edges**.
- إضافة أي edge لشجرة بتعمل **cycle واحدة** بالظبط.
- حذف أي edge بيفصل الشجرة لجزئين.
- بين أي nodeين فيه **مسار بسيط واحد** بالظبط.

في **binary tree** ارتفاعها \`h\` (الارتفاع بالـ edges):

| الكمية | القانون | السبب |
|---|---|---|
| أقصى nodes في المستوى \`l\` | **2^l** | كل node ليها طفلين على الأكثر |
| أقصى nodes في شجرة ارتفاعها \`h\` | **2^(h+1) − 1** | مجموع 2^0 + 2^1 + … + 2^h |
| أقل nodes في شجرة ارتفاعها \`h\` | **h + 1** | سلسلة واحدة |
| أقل ارتفاع لـ \`n\` nodes | **⌊log2 n⌋** | أفضل حالة شجرة complete |
| عدد الـ edges | **n − 1** | كل node ما عدا الـ root ليها edge أب واحد |

في **full** binary tree (كل node عندها 0 أو 2 أطفال)، لو \`L\` عدد الـ leaves و\`I\` عدد الـ internal nodes:

    L = I + 1

## 5. Full وComplete وPerfect وSkewed

الكلمات دي مش مترادفة، والامتحانات بتحب تخلطهم.

| النوع | القاعدة بالظبط | الشكل |
|---|---|---|
| **Full** | كل node عندها **0 أو 2** أطفال؛ مفيش node بطفل واحد | تفريعات \`/\` في كل مكان |
| **Complete** | كل المستويات مليانة ما عدا الأخير، واللي فيه بيتملى **من الشمال لليمين** | شكل مناسب للـ array والـ heap |
| **Perfect** | كل internal node عندها طفلين **وكل الـ leaves في نفس العمق** | \`2^(h+1) − 1\` nodes |
| **Skewed** | كل node عندها طفل واحد بس (شمال أو يمين) | سلسلة، ارتفاعها n − 1 |
| **Balanced** | فرق ارتفاع الشجرة اليمين والشمال محدود بحد ثابت (في AVL = 1) | الارتفاع O(log n) |

الشجرة **perfect** دايمًا **full** و**complete**. أما **complete** مش شرط تكون full. والـ **full** مش شرط تكون complete. والـ **skewed** هي أسوأ حالة للبحث.

## 6. آلية الـ Traversal وإعادة البناء

التلات traversals الاتنين depth-first بيختلفوا بس في **امتى تعالج الـ root**:

- **Preorder:** الـ root، بعدين الشجرة الشمال، بعدين اليمين.
- **Inorder:** الشجرة الشمال، الـ root، بعدين اليمين.
- **Postorder:** الشمال، اليمين، بعدين الـ root.

**Trace خطوة بخطوة** للشجرة:

          4
         / \
        2   6
       / \ / \
      1  3 5  7

- Preorder: زور 4؛ حل الشمال (2, 1, 3)؛ حل اليمين (6, 5, 7) → **4 2 1 3 6 5 7**
- Inorder: حل الشمال (1, 2, 3)؛ زور 4؛ حل اليمين (5, 6, 7) → **1 2 3 4 5 6 7**
- Postorder: حل الشمال (1, 3, 2)؛ حل اليمين (5, 7, 6)؛ زور 4 → **1 3 2 5 7 6 4**

**إعادة البناء.** الـ Preorder بيديك الـ root الأول؛ والـ Inorder بيقولك أنهي nodes على شماله وأنهي على يمينه. بـ \`preorder = [4,2,1,3,6,5,7]\` و\`inorder = [1,2,3,4,5,6,7]\`، الـ root هو 4، والشمال فيه \`[1,2,3]\`، واليمين فيه \`[5,6,7]\`. كرر recursivly على كل جانب. **الـ Preorder لوحده مش كفاية** لإعادة بناء binary tree؛ محتاج inorder مع preorder أو postorder.

**Level-order traversal** بيمر مستوى مستوى باستخدام **queue**: اعمل enqueue للـ root، وبعدين كل مرة dequeue node، زورها، واعمل enqueue لأطفالها.

## 7. الارتفاع والعمق والتكلفة

- **Depth of a node** = عدد الـ edges من الـ root لحد الـ node. الـ root depth = 0.
- **Height of a tree** = أقصى depth بين الـ nodes = طول أطول مسار root-to-leaf بالـ edges.
- شجرة node واحدة ارتفاعها **0**؛ الشجرة الفاضية غالبًا ارتفاعها −1.
- الـ traversals كلها **O(n)** وقت لأن كل node بتتزار مرة واحدة.
- الـ recursive traversal بتستخدم **O(h)** مساحة stack؛ أسوأ حالة شجرة skewed بـ h = n − 1.

## 8. فخاخ الامتحان

- الارتفاع بيتحسب بالـ **edges**، مش بالـ nodes. شجرة node واحدة ارتفاعها 0.
- الـ **full** مش نفس الـ **complete**.
- الـ binary tree بتسمح بـ **طفلين على الأكثر**، مش لازم بالظبط اتنين.
- أقصى عدد nodes في المستوى \`l\` هو **2^l**، فالمستوى 0 فيه node واحدة.
- **Inorder لوحده** مش بيحدد شجرة وحيدة.
- الـ Preorder **root first**؛ الـ Postorder **root last**؛ والـ Inorder بيحط الـ root **بين** الشجرتين.
- الـ inorder traversal للـ **BST** بيطلع مرتب، لكن دي خاصية BST مش خاصية binary trees بشكل عام.
`,
    examples: [treeExample, reconstructExample],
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

الـ BST المبنية من input مرتب بالفعل بتتحول لـ **linked list** (height = n − 1)، وعشان كده فيه أشجار متوازنة زي AVL وRed-Black trees.

## 6. خاصية الترتيب بالظبط

الـ binary tree تكون **BST** لو لكل **node** \`x\`:

- كل مفتاح في **left subtree** بتاع \`x\` **أصغر من** \`x\`؛
- كل مفتاح في **right subtree** بتاع \`x\` **أكبر من أو يساوي** \`x\`.

جملة "كل مفتاح في الـ subtree" مهمة. مش كفاية إن الـ left child المباشر أصغر؛ **كل** الـ descendants على الشمال لازم يكونوا أصغر. شجرة كل فيها الأب والابن بس مطابقين للقاعدة ممكن تفضل **BST غير صحيحة**.

التكرار (duplicates) مسألة convention. الكورس ده بيحط المتساوي على الـ **يمين** (\`left < node ≤ right\`). تنفيذات تانية بتخزن count في الـ node أو ترفض التكرار. لو السؤال سأل، اذكر الـ convention.

## 7. Insert وSearch: مثال متتبع

أدخل \`50, 30, 70, 20, 40, 60, 80\` بالترتيب ده:

1. 50 تبقى الـ root.
2. 30 < 50 → left child للـ 50.
3. 70 > 50 → right child للـ 50.
4. 20 < 50 و20 < 30 → left child للـ 30.
5. 40 < 50 و40 > 30 → right child للـ 30.
6. 60 > 50 و60 < 70 → left child للـ 70.
7. 80 > 50 و80 > 70 → right child للـ 70.

الناتج:

            50
           /  \
         30    70
        / \   / \
       20 40 60 80

**البحث عن 40:** قارن بـ 50 (شمال)، قارن بـ 30 (يمين)، قارن بـ 40 (لقيت). طول المسار 3 edges، فالبحث أخد 3 مقارنات بعد الـ root — على الأكثر ارتفاع الشجرة.

**Minimum** بيتبع pointers الـ **left** لحد ما ميكونش فيه left child: \`50 → 30 → 20\`، فالأصغر 20. **Maximum** بيتبع الـ right: \`50 → 70 → 80\`، فالأكبر 80.

## 8. الحذف: التلات حالات

| الحالة | الموقف | الإجراء |
|---|---|---|
| **1. Leaf** | الـ node ملهاش أطفال | شيلها؛ خلي link بتاع الـ parent = NULL |
| **2. One child** | الـ node عندها طفل واحد | استبدلها بالطفل الوحيد |
| **3. Two children** | عندها الطفلين | استبدل مفتاحها بـ **inorder successor** (أصغر عنصر في الـ right subtree) أو predecessor، وبعدين احذف الـ successor من الـ subtree |

**ليه الـ successor بيشتغل.** أصغر عنصر في الـ right subtree أكبر من كل حاجة في الـ left subtree وأصغر من باقي الـ right subtree، فوضعه مكان الـ node المحذوفة بيحافظ على الترتيب.

**Trace: احذف 30 من الشجرة فوق.**

- 30 عندها طفلين (20 و40).
- أصغر عنصر في الـ right subtree بتاعها هو 40 (40 ملهاش left child).
- استبدل 30 بـ 40، وبعدين احذف node الـ 40 القديمة.
- النتيجة: left child بتاع 50 هو 40، وleft child بتاع 40 هو 20.

**Trace: احذف 50 (الـ root).** أصغر عنصر في الـ right subtree هو 60. استبدل 50 بـ 60 واحذف الـ 60 القديمة. لو اخترت الـ predecessor، أكبر عنصر في الـ left subtree هو 40، فـ 40 يحل محل 50.

## 9. التعقيد والتوازن

| العملية | Average (balanced) | Worst (skewed) |
|---|---|---|
| Search | O(log n) | **O(n)** |
| Insert | O(log n) | O(n) |
| Delete | O(log n) | O(n) |
| Minimum / maximum | O(log n) | O(n) |
| Inorder traversal | O(n) | O(n) |

كل عمليات مسار البحث بتكلف **O(h)**، حيث \`h\` ارتفاع الشجرة. الـ BST المتوازنة \`h ≈ log2 n\`؛ والـ skewed \`h = n − 1\`. إدخال مفاتيح مرتبة بالفعل بينتج الحالة الـ skewed بالظبط، وعشان كده فيه أشجار بتوازن نفسها (AVL وRed-Black) بتضيف rotations عشان تحافظ على \`h = O(log n)\`.

**خاصية مفتاحية:** الـ inorder traversal لأي BST صحيحة بتمر على المفاتيح بترتيب **تصاعدي مرتب**. دي أسرع طريقة تفحص بيها BST في الامتحان، لكنها لوحدها مش كفاية لإثبات الصحة في شجرة صغيرة — استخدم range check (كل node لازم تكون بين حد أدنى وحد أقصى).

## 10. فخاخ الامتحان

- خاصية الـ BST بتخص **الـ subtrees كلها**، مش الأطفال المباشرين بس.
- التكرار بيروح **يمين** في الكورس ده؛ اعرف الـ convention.
- حذف node عندها طفلين **مش** بيحذف الطفلين؛ بيستبدل المفتاح ويحذف الـ successor/predecessor بس.
- Average O(log n) بيفترض شجرة **متوازنة**؛ أسوأ حالة O(n).
- الـ Inorder مرتب **بس** في BST.
- الـ Minimum هو أقصى node على الشمال، مش left child بتاع الـ root.
`,
    examples: [...(old['data-structure/c4']?.examples ?? []), bstDeleteExample],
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

> الـ **tree** هي حالة خاصة من الـ graph: متصلة وبدون cycles. والـ **spanning tree** لجراف هي شجرة بتشمل كل الـ vertices وأقل مجموعة edges لازمة تخليها متصلة.

## 5. النموذج الرسمي وقواعد العد

الـ graph هو زوج **G = (V, E)**:

- **V** مجموعة منتهية غير فاضية من الـ vertices.
- **E** مجموعة edges، كل واحد بيربط vertexين.

الـ **simple** graph ملهاش self-loops ولا parallel edges. الـ **multigraph** بتسمح بـ parallel edges. الـ **weighted** graph بتحط رقم على كل edge.

**Handshake lemma** بتربط الـ degrees بالـ edges:

    sum of degrees = 2 × |E|   (undirected)

كل edge بتضيف 1 لدرجة كل طرف من طرفيها. في directed graph:

    sum of in-degrees = sum of out-degrees = |E|

**عد الـ edges:**

| نوع الـ Graph | أقصى عدد edges |
|---|---|
| Undirected simple graph بـ n vertices | **n(n − 1) / 2** |
| Directed simple graph بـ n vertices | **n(n − 1)** |
| Complete graph K_n | n(n − 1) / 2 undirected |

الـ **sparse** graph فيها \`E\` قريبة من \`V\`؛ والـ **dense** فيها \`E\` قريبة من \`V²\`. الـ **tree** هي graph متصلة فيها بالظبط \`V − 1\` edge وبدون cycles. الـ **DAG** هي directed graph بدون directed cycle.

## 6. اختيار التمثيل

| التمثيل | الميموري | فحص الـ edge | المرور على neighbours | الأفضل لـ |
|---|---|---|---|---|
| **Adjacency matrix** | O(V²) | **O(1)** | O(V) | Dense graphs وكثرة استعلامات الـ edge |
| **Adjacency list** | **O(V + E)** | O(degree) | **O(degree)** | Sparse graphs والـ traversal |
| **Incidence matrix** | O(V × E) | O(E) أو O(V) | O(E) | التحليل الرياضي وincidence |

الـ adjacency matrix للـ **undirected** graph بتكون **symmetric**: \`A[u][v] == A[v][u]\`. الـ directed مش كده. في weighted graph خزّن الوزن بدل 1 واستخدم ∞ (أو sentinel) لما مفيش edge.

**التحويل:** صف في المصفوفة فيه قيم غير صفرية يتحول لقائمة الـ neighbours؛ وعنصر \`(v, w)\` في القائمة بيحط \`A[u][v] = w\`.

## 7. DFS وBFS: ترتيب متتبع

استخدم الجراف ده:

    0 -- 1
    |    |
    2 -- 3 -- 4

Adjacency lists (مرتبة): \`0: 1,2\` · \`1: 0,3\` · \`2: 0,3\` · \`3: 1,2,4\` · \`4: 3\`.

**DFS من 0 (recursive، وأصغر neighbour الأول):**

1. زور 0، وروح لـ 1.
2. من 1، روح لـ 3 (0 متزارة).
3. من 3، روح لـ 2 (1 متزارة).
4. من 2، الـ neighbours 0 و3 متزارين؛ ارجع لـ 3.
5. من 3، روح لـ 4.
6. كل الـ neighbours متزارين؛ ارجع لورا للآخر.

ترتيب DFS: **0, 1, 3, 2, 4**. الـ recursion stack وصل عمق 4.

**BFS من 0:**

1. Queue: 0. زور 0، واعمل enqueue لـ 1 و2.
2. Dequeue 1، زورها، واعمل enqueue لـ 3.
3. Dequeue 2، زورها؛ 0 و3 اتزاروا قبل كده.
4. Dequeue 3، زورها، واعمل enqueue لـ 4.
5. Dequeue 4، زورها.

ترتيب BFS: **0, 1, 2, 3, 4** — مستوى مستوى.

| الخوارزمية | البيانات المستخدمة | الترتيب | بتلاقي أقصر مسار unweighted؟ |
|---|---|---|---|
| **DFS** | Stack / recursion | العمق الأول | لأ |
| **BFS** | Queue | مستوى مستوى | **أيوه** |

الاتنين **O(V + E)** مع adjacency list و**O(V²)** مع matrix، لأنك ممكن تفحص كل عنصر في المصفوفة.

## 8. الاتصال والـ Spanning Trees والـ DAGs

- الـ graph **connected** لو كل زوج vertices بينهم مسار.
- الـ **connected component** هي أقصى subgraph متصلة.
- الـ **spanning tree** لجراف متصلة هي subgraph شجرة وبتشمل كل الـ vertices. عدد edges بتاعها دايمًا **V − 1**.
- الـ **minimum spanning tree (MST)** هي spanning tree بأقل مجموع أوزان (Kruskal أو Prim).
- الـ **topological order** للـ DAG بترتب كل vertex قبل كل اللي بيشاور عليه. بتوجد **بس** لو مفيش directed cycle.

## 9. فخاخ الامتحان

- طول المسار هو **عدد الـ edges**، مش عدد الـ vertices. مسار عبر N vertices طوله N − 1.
- الـ undirected adjacency matrix **symmetric**؛ الـ directed مش كده.
- الـ BFS بيلاقي أقصر مسار بس لما الـ edges تكون **unweighted**.
- الـ DFS بيستخدم **stack**؛ والـ BFS بيستخدم **queue**.
- الـ Tree هي graph متصلة **بدون cycles** وفيها بالظبط V − 1 edge.
- الجراف اللي فيها V vertices بدون edges لسه graph صحيحة؛ بس فيها V components.
- الـ Topological sorting محتاج **DAG**؛ وجود cycle بيمنعه.
`,
    examples: [...old['data-structure/c5'].examples, topoExample],
  },
}
