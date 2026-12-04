import type { ChapterExtra } from '../../types'

export const dataStructureExtras: Record<string, ChapterExtra> = {
  'data-structure/c1': {
    summaryAr: `
# الأساسيات و C++ والمصفوفات

## 1. يعني إيه Data Structure؟
**Data structure** هي طريقة تنظيم البيانات في الميموري + القواعد اللي بتحدد إزاي نـ access ونعدّل البيانات دي.

| التصنيف | المعنى | أمثلة |
|---|---|---|
| **Physical** | الشكل الفعلي في الميموري | Array، Linked list |
| **Logical** | نموذج فوق التخزين | Stack، Queue، Tree، Graph |
| **Linear** | عناصر في تسلسل واحد | Array، List، Stack، Queue |
| **Non-linear** | هرمي أو شبكة | Tree، Graph |
| **Static** | الحجم ثابت | Array |
| **Dynamic** | الحجم بيكبر ويصغر | Linked list |

> الـ **Stack** فكرة **logical**، لكن ممكن ننفذها بـ **array** أو **linked list**.

## 2. أنواع البيانات
- **Primitive types**: int, char, float, double, bool — نوع واحد وحجم ثابت.
- **Composite types**: array, struct, class, pointer — مبنية من primitive.
- **ADT (Abstract Data Type)**: بيوصف العمليات (push/pop) من غير ما يحدد التنفيذ.

## 3. المصفوفات (Arrays)
- **Fixed size**، **contiguous** في الميموري، وكل العناصر **same type**.
- الـ index يبدأ من **0** وينتهي عند **n − 1**.
- الوصول لأي عنصر **O(1)**: \`address = base + index × elementSize\`.
- الإدخال/الحذف في النص **O(n)** بسبب الـ shifting.

**Initialisation**
- \`int a[5] = {10, 20};\` → أول عنصرين 10 و20 والباقي **0**.
- \`int a[5] = {0};\` → كل العناصر **0**.
- مصفوفة محلية من غير initialiser → قيم **garbage**.

**2D arrays** بتتخزن **row-major**: صف صف.

## 4. المؤشرات (Pointers)
- **Pointer** بيخزن **address**.
- \`&\` = address-of، و \`*\` = dereference.
- \`*(&x) = x\` — الاتنين عكس بعض.
- اسم المصفوفة بيتعامل كـ pointer لأول عنصر.

## 5. Pass by value vs pass by reference
- **By value**: الدالة بتاخد **copy**، فالتغيير مش بيأثر على الأصل.
- **By reference**: الباراميتر **alias** للأصل، فالتغيير بيأثر عليه.

## 6. Classes
الـ **class** بيجمع البيانات والدوال، وأعضاؤه **private by default** — وده **encapsulation**.

> **Exam focus:** احسب عنوان عنصر في مصفوفة، افرق بين pass by value/reference، واعرف إن الـ array static والـ linked list dynamic.
`,
    examples: [
      {
        title: 'Array address calculation',
        kind: 'problem',
        caption: 'Find the address of an element in a 1D array.',
        captionAr: 'احسب عنوان عنصر في مصفوفة أحادية.',
        solution: `Given \`int a[10]\` with \`base = 1000\` and \`sizeof(int) = 4\`:

\`address(a[i]) = 1000 + i × 4\`

- \`a[0]\` → 1000
- \`a[3]\` → 1000 + 12 = **1012**
- \`a[9]\` → 1000 + 36 = **1036**

Access is **O(1)** because the address is computed directly; no scanning is needed.`,
        solutionAr: `لو عندنا \`int a[10]\` و \`base = 1000\` و \`sizeof(int) = 4\`:

\`address(a[i]) = 1000 + i × 4\`

- \`a[0]\` → 1000
- \`a[3]\` → 1000 + 12 = **1012**
- \`a[9]\` → 1000 + 36 = **1036**

الوصول **O(1)** لأن العنوان بيتحسب مباشرة من غير أي scanning.`,
      },
      {
        title: 'Pointers and pass by reference',
        kind: 'code',
        language: 'cpp',
        caption: 'Swap two values with and without references.',
        captionAr: 'بدّل قيمتين بـ reference وبدونها.',
        code: `#include <iostream>
using namespace std;

// pass by value: swaps only the local copies
void swapByValue(int a, int b) {
  int t = a; a = b; b = t;
}

// pass by reference: swaps the originals
void swapByRef(int &a, int &b) {
  int t = a; a = b; b = t;
}

int main() {
  int x = 3, y = 7;
  swapByValue(x, y);   // x = 3, y = 7  (unchanged)
  swapByRef(x, y);     // x = 7, y = 3  (changed)
  cout << x << " " << y;
  return 0;
}`,
        solution: `\`swapByValue\` receives **copies**, so the caller's variables keep their values. \`swapByRef\` receives **aliases** (\`int &\`), so it modifies \`x\` and \`y\` directly. Output: \`7 3\`.`,
        solutionAr: `\`swapByValue\` بتاخد **copies**، فمتغيرات الـ caller بتفضل زي ما هي. \`swapByRef\` بتاخد **aliases** (\`int &\`)، فبتعدّل \`x\` و\`y\` مباشرة. الناتج: \`7 3\`.`,
      },
    ],
  },

  'data-structure/c2': {
    summaryAr: `
# القوائم المترابطة (Linked Lists)

## 1. الفكرة
الـ **linked list** عبارة عن **nodes** متفرقة في الميموري، كل node فيها **data** و **link (next)** بيشير للـ node اللي بعدها. الترتيب بييجي من الـ pointers مش من مكان التخزين.

## 2. شكل الـ Node
\`\`\`cpp
struct Node {
  int data;
  Node* next;
};
\`\`\`
- **Head**: pointer لأول node.
- آخر node بيكون \`next = NULL\`.

## 3. Linked list vs Array
| العملية | Array | Linked list |
|---|---|---|
| Access بالـ index | **O(1)** | O(n) |
| Insert/Delete في الأول | O(n) | **O(1)** |
| Insert/Delete بعد pointer معروف | O(n) | **O(1)** |
| الحجم | ثابت | **ديناميكي** |
| الميموري | contiguous | متفرقة |

## 4. العمليات
- **Traverse**: امشي بـ pointer مؤقت من الـ head لحد NULL.
- **Insert at head**: node جديد → \`new->next = head\` → \`head = new\`.
- **Insert at tail**: امشي للآخر وبعدين اربط.
- **Delete**: عدّل الـ \`next\` بتاع اللي قبله واعمل \`delete\` للـ node.
- **Search**: O(n).

## 5. الأنواع
- **Singly**: link واحد للأمام.
- **Doubly**: \`prev\` و \`next\`.
- **Circular**: آخر node بيشير لأول node.

> **Exam focus:** اعرف تكلفة كل عملية، واكتب كود insert/delete صح، وافتكر إن الترتيب من الـ links مش من العناوين.
`,
    examples: [
      {
        title: 'Insert at head and traverse',
        kind: 'code',
        language: 'cpp',
        caption: 'Build a list by pushing to the front.',
        captionAr: 'ابنِ list بالإدخال في الأول.',
        code: `struct Node {
  int data;
  Node* next;
};

// insert a new node at the front: O(1)
Node* insertHead(Node* head, int value) {
  Node* n = new Node;
  n->data = value;
  n->next = head;
  return n;          // the new head
}

void print(Node* head) {
  for (Node* p = head; p != NULL; p = p->next)
    cout << p->data << " ";
}

int main() {
  Node* head = NULL;
  head = insertHead(head, 10);
  head = insertHead(head, 20);
  head = insertHead(head, 30);
  print(head);       // 30 20 10
}`,
        solution: `Each insertion makes the new node the **head**, so the list is built in reverse order: **30 → 20 → 10 → NULL**. Insertion is **O(1)** because no traversal is needed.`,
        solutionAr: `كل إدخال بيخلي الـ node الجديدة هي الـ **head**، فالليست بتتبني بالعكس: **30 → 20 → 10 → NULL**. الإدخال **O(1)** لأنه مش محتاج traversal.`,
      },
      {
        title: 'Delete a node by value',
        kind: 'code',
        language: 'cpp',
        caption: 'Handle the head case and the middle case.',
        captionAr: 'اعالج حالة الـ head والحالة الوسطى.',
        code: `Node* deleteValue(Node* head, int value) {
  if (head == NULL) return NULL;

  // case 1: delete the head
  if (head->data == value) {
    Node* temp = head;
    head = head->next;
    delete temp;
    return head;
  }

  // case 2: find the node before the target
  Node* p = head;
  while (p->next != NULL && p->next->data != value)
    p = p->next;

  if (p->next != NULL) {          // found
    Node* temp = p->next;
    p->next = temp->next;
    delete temp;
  }
  return head;
}`,
        solution: `Deleting the **head** is O(1). Deleting any other node needs a traversal to find its **predecessor**, so it is **O(n)**. Forgetting \`delete temp\` leaks memory.`,
        solutionAr: `حذف الـ **head** بـ O(1). حذف أي node تانية محتاج traversal لإيجاد الـ **predecessor**، فبيبقى **O(n)**. لو نسيت \`delete temp\` هيحصل memory leak.`,
      },
    ],
  },

  'data-structure/c3': {
    summaryAr: `
# الـ Stacks والـ Queues

## 1. Stack — LIFO
**Last In First Out**: آخر عنصر دخل هو أول واحد يخرج.
- **push**: إدخال في الـ top.
- **pop**: إزالة من الـ top.
- **peek/top**: قراءة الـ top من غير إزالة.
- **overflow**: المصفوفة اتملت.
- **underflow**: بنعمل pop والـ stack فاضي.

**Array implementation**: \`top\` يبدأ بـ **−1**؛ فاضي لما \`top == −1\`؛ ممتلئ لما \`top == size − 1\`.
**Linked-list implementation**: push/pop من الـ head، مفيش overflow (إلا لو الميموري خلصت).

## 2. استخدامات الـ Stack
- **Balanced parentheses**.
- **Undo** في المحررات.
- **Function calls** (call stack) و **recursion**.
- تحويل وتقييم التعبيرات: **infix → postfix**، و**postfix evaluation**.

## 3. Infix / Prefix / Postfix
- **Infix**: \`A + B\` (الـ operator في النص).
- **Prefix**: \`+ A B\` (قبل).
- **Postfix**: \`A B +\` (بعد).
في تقييم الـ postfix: لو رقم → push، ولو operator → pop اتنين واحسب: \`result = value2 op value1\`.

## 4. Queue — FIFO
**First In First Out**: أول واحد دخل هو أول واحد يخرج.
- **enqueue**: إدخال من الـ rear.
- **dequeue**: إخراج من الـ front.
- **Circular queue**: بتحل مشكلة الـ wasted space بعد الـ dequeue.

## 5. استخدامات الـ Queue
- **CPU scheduling** و **printer queue**.
- **BFS** في الـ graphs.
- **Buffers** و **message queues**.

> **Exam focus:** افرق بين LIFO و FIFO، اكتب push/pop/enqueue/dequeue، وقيّم تعبير postfix خطوة بخطوة.
`,
    examples: [
      {
        title: 'Array stack: push, pop and peek',
        kind: 'code',
        language: 'cpp',
        caption: 'A fixed-size stack with overflow and underflow checks.',
        captionAr: 'stack بحجم ثابت مع فحص overflow و underflow.',
        code: `const int SIZE = 5;
int stack[SIZE];
int top = -1;              // empty

bool isEmpty() { return top == -1; }
bool isFull()  { return top == SIZE - 1; }

void push(int x) {
  if (isFull()) { cout << "Overflow"; return; }
  stack[++top] = x;
}

int pop() {
  if (isEmpty()) { cout << "Underflow"; return -1; }
  return stack[top--];
}

int peek() {
  if (isEmpty()) return -1;
  return stack[top];
}`,
        solution: `\`push\` increments \`top\` before storing, so the first element sits at index 0. \`pop\` returns \`stack[top]\` then decrements. Both are **O(1)**.`,
        solutionAr: `\`push\` بتزوّد \`top\` قبل التخزين، فأول عنصر بيقعد على index 0. \`pop\` بترجع \`stack[top]\` وبعدين تنقص. الاتنين **O(1)**.`,
      },
      {
        title: 'Evaluate a postfix expression',
        kind: 'problem',
        caption: 'Trace the stack for 5 3 + 8 2 − ×.',
        captionAr: 'تتبع الـ stack للتعبير 5 3 + 8 2 − ×.',
        solution: `Expression: \`5 3 + 8 2 − *\`

| Token | Action | Stack |
|---|---|---|
| 5 | push | 5 |
| 3 | push | 5, 3 |
| + | pop 3, 5 → 5+3=8 | 8 |
| 8 | push | 8, 8 |
| 2 | push | 8, 8, 2 |
| − | pop 2, 8 → 8−2=6 | 8, 6 |
| * | pop 6, 8 → 8×6=48 | 48 |

Result = **48**. For a non-commutative operator, the **second popped value** is the left operand.`,
        solutionAr: `التعبير: \`5 3 + 8 2 − *\`

| Token | العملية | Stack |
|---|---|---|
| 5 | push | 5 |
| 3 | push | 5, 3 |
| + | pop 3 و5 → 5+3=8 | 8 |
| 8 | push | 8, 8 |
| 2 | push | 8, 8, 2 |
| − | pop 2 و8 → 8−2=6 | 8, 6 |
| * | pop 6 و8 → 8×6=48 | 48 |

الناتج = **48**. في العمليات غير التبادلية، **تاني قيمة pop** هي الـ left operand.`,
      },
      {
        title: 'Circular queue',
        kind: 'code',
        language: 'cpp',
        caption: 'Reuse freed slots with modulo arithmetic.',
        captionAr: 'استخدم الأماكن الفاضية بالـ modulo.',
        code: `const int SIZE = 5;
int q[SIZE];
int front = 0, rear = -1, count = 0;

void enqueue(int x) {
  if (count == SIZE) { cout << "Full"; return; }
  rear = (rear + 1) % SIZE;
  q[rear] = x;
  count++;
}

int dequeue() {
  if (count == 0) { cout << "Empty"; return -1; }
  int x = q[front];
  front = (front + 1) % SIZE;
  count--;
  return x;
}`,
        solution: `\`rear = (rear + 1) % SIZE\` wraps around, so slots freed by \`dequeue\` are reused. \`count\` distinguishes a full queue from an empty one. Both operations are **O(1)**.`,
        solutionAr: `\`rear = (rear + 1) % SIZE\` بيلف حول المصفوفة، فالأماكن اللي اتحررت من \`dequeue\` بتتعاد استخدامها. \`count\` بيفرق بين الـ queue المليانة والفاضية. العمليتين **O(1)**.`,
      },
    ],
  },

  'data-structure/c4': {
    summaryAr: `
# الأشجار و BST

## 1. مصطلحات الشجرة
- **Root**: أعلى node.
- **Parent / Child**: العلاقة بين المستويات.
- **Leaf**: node من غير children.
- **Degree**: عدد الـ children.
- **Height**: أطول مسار من node لأبعد leaf.
- **Depth**: المسافة من الـ root للـ node.
- **Ancestors**: الأب وأبوه… لحد الـ root. **Descendants**: كل اللي تحت الـ node.

## 2. General tree vs Binary tree
الـ **binary tree** كل node فيها **على الأكثر** child يمين وchild شمال. الـ **general tree** ممكن يكون فيها أي عدد.

## 3. Traversals
- **Preorder**: Root → Left → Right.
- **Inorder**: Left → Root → Right (بتطلع الـ BST **sorted**).
- **Postorder**: Left → Right → Root.

## 4. BST
الـ **Binary Search Tree**: كل قيمة في الشمال **أصغر** من الـ root، وكل قيمة في اليمين **أكبر** (أو تساوي حسب التعريف).
- **Search / Insert / Delete**: متوسط **O(log n)** لو الشجرة balanced، وأسوأ **O(n)** لو **skewed**.

## 5. القوانين
- أقصى عدد nodes في level \`l\` = **2^l** (لو الـ root level 0).
- أقصى عدد nodes في binary tree بارتفاع \`h\` = **2^(h+1) − 1**.
- أقل ارتفاع لشجرة فيها \`n\` node ≈ **log₂(n+1) − 1**.

## 6. الاستخدامات
- **Searching** سريع.
- **Expression trees**.
- **File systems** و **databases indexes**.

> **Exam focus:** ارسم الشجرة بعد insert، واكتب الـ three traversals، واحسب الـ height والـ complexity.
`,
    examples: [
      {
        title: 'Build a BST and traverse it',
        kind: 'code',
        language: 'cpp',
        caption: 'Insert 50, 30, 70, 20, 40, 60, 80.',
        captionAr: 'أدخل 50, 30, 70, 20, 40, 60, 80.',
        code: `struct Node {
  int key;
  Node *left, *right;
};

Node* insert(Node* root, int key) {
  if (root == NULL) {
    Node* n = new Node{key, NULL, NULL};
    return n;
  }
  if (key < root->key)
    root->left = insert(root->left, key);
  else
    root->right = insert(root->right, key);
  return root;
}

void inorder(Node* root) {
  if (root == NULL) return;
  inorder(root->left);
  cout << root->key << " ";
  inorder(root->right);
}`,
        solution: `Inserting \`50, 30, 70, 20, 40, 60, 80\` gives:

\`\`\`
        50
       /  \\
     30    70
    / \\   / \\
  20  40 60  80
\`\`\`

- **Preorder**: 50 30 20 40 70 60 80
- **Inorder**: 20 30 40 50 60 70 80 (**sorted**)
- **Postorder**: 20 40 30 60 80 70 50

Height = 2, so search is **O(log n)** here.`,
        solutionAr: `إدخال \`50, 30, 70, 20, 40, 60, 80\` بيدي:

\`\`\`
        50
       /  \\
     30    70
    / \\   / \\
  20  40 60  80
\`\`\`

- **Preorder**: 50 30 20 40 70 60 80
- **Inorder**: 20 30 40 50 60 70 80 (**مرتبة**)
- **Postorder**: 20 40 30 60 80 70 50

الارتفاع = 2، فالبحث **O(log n)** في الحالة دي.`,
      },
      {
        title: 'Skewed tree worst case',
        kind: 'problem',
        caption: 'Why insertion order matters.',
        captionAr: 'ليه ترتيب الإدخال مهم؟',
        solution: `Insert \`10, 20, 30, 40, 50\` into a BST in that order. Every new key is larger than the previous one, so each node becomes the **right child** of the last:

\`\`\`
10
 \\
  20
   \\
    30
     \\
      40
       \\
        50
\`\`\`

The tree is **skewed** and behaves like a linked list: search, insert and delete become **O(n)** instead of O(log n). A balanced tree (AVL / Red-Black) prevents this.`,
        solutionAr: `لو أدخلت \`10, 20, 30, 40, 50\` بالترتيب في BST، كل مفتاح جديد أكبر من اللي قبله، فكل node بتبقى **right child** للي قبلها:

\`\`\`
10
 \\
  20
   \\
    30
     \\
      40
       \\
        50
\`\`\`

الشجرة بتبقى **skewed** وبتتصرف زي linked list: البحث والإدخال والحذف بيبقوا **O(n)** بدل O(log n). الشجرة المتوازنة (AVL / Red-Black) بتمنع ده.`,
      },
    ],
  },

  'data-structure/c5': {
    summaryAr: `
# الجرافات (Graphs)

## 1. التعريف
**Graph** = \`G = (V, E)\`: مجموعة **vertices** (nodes) ومجموعة **edges** بتربطهم.
- **Directed**: الـ edge لها اتجاه.
- **Undirected**: الاتجاه مش موجود.
- **Weighted**: لكل edge **weight** (تكلفة/مسافة).
- **Degree**: عدد الـ edges المتصلة بالـ vertex.

## 2. التمثيل
- **Adjacency matrix**: مصفوفة \`V × V\`؛ المساحة **O(V²)**، وفحص وجود edge **O(1)**.
- **Adjacency list**: لكل vertex list بجيرانه؛ المساحة **O(V + E)**، وفحص الـ edge **O(degree)**.
- **Incidence matrix**: صفوف = vertices، أعمدة = edges.

## 3. الـ Traversal
- **DFS (Depth-First Search)**: يغوص لأعمق نقطة الأول، بيستخدم **stack** (أو recursion).
- **BFS (Breadth-First Search)**: بيزور كل الجيران على نفس المستوى الأول، بيستخدم **queue**.

الاتنين **O(V + E)** لو التمثيل adjacency list.

## 4. Spanning tree
شجرة فرعية بتربط كل الـ vertices من غير cycles، وعدد edges = **V − 1**. الـ **minimum spanning tree** بيقلل مجموع الأوزان.

## 5. القوانين
- أقصى عدد edges في undirected graph = **n(n − 1) / 2**.
- أقصى عدد edges في directed graph = **n(n − 1)**.

## 6. الاستخدامات
- **Social networks** و **maps** و **routing**.
- **Web crawling**.
- **Dependency graphs**.

> **Exam focus:** ارسم adjacency matrix/list، واكتب ترتيب زيارة DFS وBFS، واحسب عدد الـ edges الأقصى.
`,
    examples: [
      {
        title: 'Adjacency matrix vs adjacency list',
        kind: 'code',
        language: 'cpp',
        caption: 'Represent the same graph two ways.',
        captionAr: 'مثّل نفس الـ graph بطريقتين.',
        code: `// vertices: 0, 1, 2, 3
// edges: (0,1) (0,2) (1,3) (2,3)

// Adjacency matrix: O(V^2) space
int adj[4][4] = {
  {0, 1, 1, 0},
  {1, 0, 0, 1},
  {1, 0, 0, 1},
  {0, 1, 1, 0}
};

// Adjacency list: O(V + E) space
vector<int> list[4];
void addEdge(int u, int v) {
  list[u].push_back(v);
  list[v].push_back(u);   // undirected
}
// list[0] = {1, 2}
// list[1] = {0, 3}
// list[2] = {0, 3}
// list[3] = {1, 2}`,
        solution: `The matrix answers "is there an edge?" in **O(1)** but wastes space on sparse graphs. The list uses **O(V + E)** and is better when the graph has few edges. The matrix for this graph has 4×4 = 16 cells, while the list stores only 8 directed entries (4 undirected edges × 2).`,
        solutionAr: `الـ matrix بترد على سؤال "فيه edge؟" في **O(1)** لكن بتهدر مساحة في الـ sparse graphs. الـ list بتستخدم **O(V + E)** وبتكون أفضل لما الـ edges قليلة. الـ matrix هنا 4×4 = 16 خلية، بينما الـ list بتخزن 8 entries بس (4 edges × 2).`,
      },
      {
        title: 'DFS and BFS order',
        kind: 'problem',
        caption: 'Trace both traversals from vertex 0.',
        captionAr: 'تتبع الـ traversal الاتنين من vertex 0.',
        solution: `Graph edges: \`0–1, 0–2, 1–3, 2–3\`.

**DFS** (stack / recursion, visit neighbours in ascending order):
\`0 → 1 → 3 → 2\`

**BFS** (queue):
- Start 0 → queue: 1, 2
- Visit 1 → add 3
- Visit 2 → 3 already seen
- Visit 3

Order: \`0 → 1 → 2 → 3\`

Both are **O(V + E)** with an adjacency list.`,
        solutionAr: `الـ edges: \`0–1, 0–2, 1–3, 2–3\`.

**DFS** (stack / recursion، وزيارة الجيران بالترتيب التصاعدي):
\`0 → 1 → 3 → 2\`

**BFS** (queue):
- نبدأ بـ 0 → queue: 1, 2
- نزور 1 → نضيف 3
- نزور 2 → 3 متزارة قبل كده
- نزور 3

الترتيب: \`0 → 1 → 2 → 3\`

الاتنين **O(V + E)** مع adjacency list.`,
      },
    ],
  },
}
