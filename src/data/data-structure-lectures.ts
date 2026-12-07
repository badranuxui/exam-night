import type { ArabicHint, Chapter, Flashcard, KeyTerm, Question, Subject } from '../types'
import { dataStructure as base } from './data-structure'

const byId = (id: string) => {
  const chapter = base.chapters.find((c) => c.id === id)
  if (!chapter) throw new Error(`Missing base chapter ${id}`)
  return chapter
}

const c1 = byId('c1')
const c2 = byId('c2')
const c3 = byId('c3')
const c4 = byId('c4')
const c5 = byId('c5')

/** Pull selected `##` sections out of an existing markdown summary. */
function sections(summary: string, keys: string[]): string {
  const parts = summary.split(/\n(?=## )/)
  return keys
    .map((key) => {
      const k = key.toLowerCase()
      return parts.find((p) => p.startsWith('## ') && p.slice(0, 120).toLowerCase().includes(k))
    })
    .filter(Boolean)
    .join('\n\n')
}

function pickQuestions(chapter: Chapter, numbers: number[]): Question[] {
  return chapter.questions.filter((q) => {
    const m = q.id.match(/q(\d+)$/)
    return m ? numbers.includes(Number(m[1])) : false
  })
}

function renumber(questions: Question[], prefix: string): Question[] {
  return questions.map((q, i) => ({ ...q, id: `${prefix}-q${i + 1}` }))
}

function terms(chapter: Chapter, names: string[]): KeyTerm[] {
  return chapter.keyTerms.filter((t) => names.includes(t.term))
}

function cards(chapter: Chapter, numbers: number[], prefix: string): Flashcard[] {
  return chapter.flashcards
    .filter((f) => {
      const m = f.id.match(/f(\d+)$/)
      return m ? numbers.includes(Number(m[1])) : false
    })
    .map((f, i) => ({ ...f, id: `${prefix}-f${i + 1}` }))
}

const overviewHints: ArabicHint[] = [
  {
    title: 'Physical ولا Logical؟',
    body: 'الـ Physical data structure هي اللي ليها شكل حقيقي في الميموري زي الـ Array والـ Linked List. أما الـ Logical فهي نموذج فوقها زي الـ Stack والـ Queue والـ Tree والـ Graph — ممكن تنفّذها بأكتر من طريقة.',
  },
  {
    title: 'Static ولا Dynamic؟',
    body: 'الـ Static حجمه ثابت من أول ما البرنامج يبدأ (Array). الـ Dynamic بيكبر ويصغر أثناء التشغيل (Linked List) لأن الـ nodes بتتحجز وقت الحاجة.',
  },
  {
    title: 'ADT يعني إيه؟',
    body: 'الـ Abstract Data Type بيوصف العمليات والسلوك (push, pop, enqueue...) من غير ما يحدد طريقة التنفيذ. الـ Stack والـ Queue أمثلة كلاسيكية.',
  },
]

const pointerHints = c1.hintsAr.slice(0, 3)
const stackHints: ArabicHint[] = [
  {
    title: 'Stack = LIFO',
    body: 'الـ Stack زي رصة أطباق: آخر حاجة حطيتها هي أول حاجة هتشيلها. كل الـ push والـ pop بيحصلوا من نفس النهاية (top) بس.',
  },
  ...c3.hintsAr.slice(1, 3),
]
const queueHints: ArabicHint[] = [
  {
    title: 'Queue = FIFO',
    body: 'الـ Queue زي طابور العيش: أول واحد دخل هو أول واحد هيخرج. الإدخال (enqueue) من الـ rear والحذف (dequeue) من الـ front.',
  },
  c3.hintsAr[3],
]
const treeHints: ArabicHint[] = [
  {
    title: 'مصطلحات الشجرة',
    body: 'الـ Root ملهاش parent، والـ Leaf ملهاش children. الـ Height = عدد الـ edges في أطول مسار من الـ root لـ leaf. الـ Degree = عدد children الـ node.',
  },
  c4.hintsAr[0],
]
const bstHints = c4.hintsAr.slice(1, 3)

const overviewTerms: KeyTerm[] = [
  ...terms(c1, ['Data structure', 'ADT', 'Primitive type', 'Static structure', 'Dynamic structure']),
  { term: 'Linear', definition: 'Data arranged in one sequence: array, linked list, stack, queue.' },
  { term: 'Non-linear', definition: 'Data arranged in a hierarchy or network: tree, graph.' },
]

const pointerTerms = terms(c1, [
  'Contiguous',
  'Pointer',
  'Dereference',
  'Pass by value',
  'Pass by reference',
  'Row-major order',
])

const stackTerms = terms(c3, [
  'Stack',
  'LIFO',
  'Push',
  'Pop',
  'Peek',
  'Overflow',
  'Underflow',
  'Postfix',
])

const queueTerms = terms(c3, ['Queue', 'FIFO', 'Enqueue', 'Dequeue', 'Circular queue'])

const treeTerms = terms(c4, [
  'Root',
  'Leaf',
  'Height of a tree',
  'Degree',
  'Binary tree',
  'Preorder',
  'Inorder',
  'Postorder',
])

const bstTerms: KeyTerm[] = [
  ...terms(c4, ['BST', 'Skewed tree']),
  {
    term: 'Inorder predecessor',
    definition: 'The largest value in the left subtree; used as a replacement when deleting a node with two children.',
  },
  {
    term: 'Inorder successor',
    definition: 'The smallest value in the right subtree; the other valid replacement for a two-child deletion.',
  },
]

const overviewCards: Flashcard[] = [
  ...cards(c1, [1, 2], 'ds-overview'),
  { id: 'ds-overview-f3', front: 'What is an ADT?', back: 'A description of operations and behaviour, independent of the implementation.' },
  { id: 'ds-overview-f4', front: 'Static vs dynamic structure?', back: 'Static size is fixed at compile time; dynamic size changes during execution.' },
]

const pointerCards = cards(c1, [3, 4, 5, 6, 7, 8], 'ds-pointers')
const stackCards = cards(c3, [1, 3, 4, 5, 6, 7, 8], 'ds-stacks')
const queueCards: Flashcard[] = [
  ...cards(c3, [2, 9, 10], 'ds-queue'),
  { id: 'ds-queue-f4', front: 'Where are elements inserted and deleted in a queue?', back: 'Insert at the rear; delete at the front.' },
]
const treeCards: Flashcard[] = [
  ...cards(c4, [1, 2, 3, 9], 'ds-trees'),
  { id: 'ds-trees-f5', front: 'What is the degree of a node?', back: 'The number of children it has. A leaf has degree 0.' },
]
const bstCards = cards(c4, [4, 5, 6, 7, 8, 10], 'ds-bst')

export const dataStructureLectures: Subject = {
  ...base,
  chapters: [
    {
      id: 'overview',
      number: 1,
      title: 'Overview in Data Structures',
      subtitle: 'Definitions, classifications, data types, classes and how to choose a structure',
      summary: `# Overview in Data Structures

> A data structure is the shape you give data so the operations you need become cheap.

${sections(c1.summary, [
  'what is a data structure',
  'data types',
  'classes and access',
  'choosing a data structure',
])}

## 8. A data structure is storage **plus** a contract

The definition has three parts, and exams test all three:

1. **Storage** — how the elements are placed in memory (contiguous block, scattered nodes, table).
2. **Relationship** — what links the elements (sequence, hierarchy, network).
3. **Operations** — the allowed actions and their cost (insert, delete, search, traverse, access).

The same logical idea can have very different costs depending on the implementation. A **stack** implemented with an array has O(1) push/pop but a fixed capacity; a stack implemented with a linked list also has O(1) push/pop but grows on demand and pays pointer overhead. The *name* "stack" tells you the behaviour, not the performance.

An **Abstract Data Type (ADT)** is the contract: a set of values plus operations described independently of any language or implementation. A **data structure** is one concrete way to honour that contract.

| ADT | Defining rule | Typical operations |
|---|---|---|
| **List** | Ordered collection, duplicates allowed | insert, delete, get, traverse |
| **Stack** | Insert and delete at one end (LIFO) | push, pop, peek |
| **Queue** | Insert at rear, delete at front (FIFO) | enqueue, dequeue, front |
| **Set** | No duplicates, membership matters | add, remove, contains |
| **Map / dictionary** | Key → value lookup | put, get, remove |

## 9. Choosing a structure: a cost-driven method

Do not choose by habit. Ask four questions in this order:

1. **Which operation dominates?** Reads, writes, searches, or ordered traversal?
2. **How often does it happen?** Choose the structure that makes the *most frequent* operation cheap.
3. **Is the size known and stable?** Known and stable → array. Unknown or changing → linked/dynamic structure.
4. **Does order matter?** Insertion order → stack/queue. Sorted order → BST or sorted array. Hierarchy → tree. Arbitrary relationships → graph.

**Worked comparison.** A program stores 50,000 student records. It performs 1,000,000 reads by index per day and about 20 inserts in the middle.

- **Array:** each read is O(1), so reads cost about 1,000,000 steps. An insert in the middle shifts on average 25,000 elements, so 20 inserts cost about 500,000 steps. Total ≈ 1.5M steps.
- **Linked list:** each read is O(n), so 1,000,000 reads cost up to 50,000,000,000 steps. Inserts are cheap once the position is found, but finding it is O(n). The linked list is dramatically worse.

**Decision:** array (or a dynamic array), because reads dominate. If the workload were 1,000,000 inserts at the front and only 20 reads, the linked list would win instead.

## 10. Static vs dynamic: what the words really mean

- **Static** means the **maximum size is fixed when the structure is created**. The array can still have its elements changed; only its capacity is fixed.
- **Dynamic** means the structure **acquires and releases memory during execution**. It is not infinite: it is limited by available memory and by allocator overhead.

| Property | Array | Linked list |
|---|---|---|
| Memory layout | One contiguous block | Nodes scattered in the heap |
| Capacity | Fixed at creation | Grows and shrinks per node |
| Extra memory per element | None | One or two pointers |
| Cache behaviour | Excellent (sequential) | Poor (pointer chasing) |
| Access by index | O(1) | O(n) |
| Insert/delete at a known position | O(n) due to shifting | O(1) pointer rewiring |

A useful estimate: on a 64-bit machine an \`int\` is 4 bytes and a pointer is 8 bytes. One million integers cost about **4 MB** in an array, but about **12 MB** in a singly linked list (4 bytes data + 8 bytes pointer per node), before allocator overhead. Dynamic flexibility is never free.

## 11. Exam traps

- A **tree** and a **graph** are **non-linear**, even though they contain paths.
- A **stack** and a **queue** are **logical** structures: they can be built on top of an array or a linked list.
- An **array is static**, but a **dynamic array** that resizes is a different implementation.
- **Physical** does not mean "stored on disk"; it means the structure has a concrete memory layout.
- In C++, class members are **private by default**; in a \`struct\` they are public by default.
- "Faster" is meaningless without naming the operation. Always state **which operation** and **which implementation**.
`,
      keyTerms: overviewTerms,
      hintsAr: overviewHints,
      questions: renumber(
        [...pickQuestions(c1, [1, 2, 6, 7, 15, 18, 29, 30, 31, 32, 37, 41]), ...pickQuestions(c3, [27])],
        'ds-overview',
      ),
      flashcards: overviewCards,
    },
    {
      id: 'pointers',
      number: 2,
      title: 'Pointers and Arrays',
      subtitle: 'Addresses, dereferencing, arrays, 2D storage and parameter passing',
      summary: `# Pointers and Arrays

> An array gives you direct access; a pointer gives you the address that makes that access possible.

${sections(c1.summary, ['arrays', 'pointers', 'functions'])}

## 8. The memory model behind pointers

Think of memory as a long array of **bytes**, each with a numeric **address**. A variable occupies one or more consecutive bytes, and its address is the address of its first byte.

- \`&x\` returns the address of \`x\`.
- \`int *p = &x;\` stores that address in \`p\`.
- \`*p\` means "the object at the address stored in \`p\`".
- \`*(&x)\` is exactly \`x\`.

The **type of the pointer matters**. \`int*\` tells the compiler how many bytes to read when you dereference it and how far \`p + 1\` should move. A pointer itself is normally **4 bytes on a 32-bit machine and 8 bytes on a 64-bit machine**, regardless of what it points to.

A declaration can trick you:

    int *p, q;     // p is int*, q is int
    int *p, *q;    // both are int*

The \`*\` belongs to the declarator, not to the type name.

## 9. Pointer arithmetic and array indexing

Pointer arithmetic is **scaled by the size of the pointed-to type**:

    int a[5] = {10, 20, 30, 40, 50};
    int *p = a;          // same as &a[0]

- \`p\` points to \`a[0]\`.
- \`p + 1\` points to \`a[1]\`, which is \`sizeof(int)\` bytes later — not one byte later.
- \`*(p + 3)\` is \`a[3]\`, namely 40.
- \`p[2]\` is defined as \`*(p + 2)\`, namely 30.

This is why the two indexing identities hold:

    a[i]  ==  *(a + i)
    &a[i] ==  a + i

The name of an array **decays** to a pointer to its first element in most expressions. It is not a modifiable pointer variable, however: \`a = p;\` is illegal.

For a 2D array stored in row-major order, the address of \`a[r][c]\` is:

    base + (r * number_of_columns + c) * element_size

**Worked trace.** With the array above and \`int *p = a + 2;\`:

- \`*p\` → 30
- \`p[-1]\` → 20 (valid, because it is still inside the array)
- \`p + 2\` → address of \`a[4]\`
- \`*(p + 2)\` → 50

Going past \`a + 4\` (one past the last element) is allowed only for address computation; dereferencing it is undefined behaviour.

## 10. Pass by value, pointer, and reference

| Mechanism | What the function receives | Can it change the caller's variable? | Typical syntax |
|---|---|---|---|
| **Pass by value** | A copy of the value | No | \`void f(int x)\` |
| **Pass by pointer** | A copy of the address | Yes, through \`*p\` | \`void f(int* p)\` |
| **Pass by reference** | An alias for the original object | Yes | \`void f(int& x)\` |

A classic swap:

    void badSwap(int a, int b)  { int t = a; a = b; b = t; }   // no effect outside
    void goodSwap(int& a, int& b) { int t = a; a = b; b = t; } // works

Passing a pointer is still **pass by value** at the language level: the pointer is copied, but both copies point to the same object. That is why the function can modify the object but cannot make the caller's pointer point somewhere else unless you pass \`int**\`.

Arrays are effectively passed by address. \`void f(int a[])\` receives a pointer, so \`sizeof(a)\` inside the function is the size of a pointer, **not** the size of the original array.

## 11. Dangerous pointers

| Problem | What it means | How to avoid it |
|---|---|---|
| **Null pointer** | Points to address 0; dereferencing crashes | Check \`if (p != nullptr)\` |
| **Wild pointer** | Uninitialised pointer holding garbage | Always initialise to \`nullptr\` |
| **Dangling pointer** | Points to memory that was freed or went out of scope | Set to \`nullptr\` after \`delete\`; never return addresses of locals |
| **Memory leak** | Allocated memory is never freed | Pair every \`new\` with \`delete\`, or use smart pointers |
| **Double delete** | Freeing the same block twice | One owner per allocation; null after delete |

## 12. Exam traps

- \`sizeof(array)\` is the total bytes of the array; \`sizeof(pointer)\` is 4 or 8. Inside a function that received an array, you only have the pointer.
- \`p + 1\` moves by **one element**, not one byte.
- \`a[i]\` and \`*(a + i)\` are identical; \`&a[i]\` and \`a + i\` are identical.
- An array name is **not assignable**, even though it decays to a pointer.
- \`int *p, q;\` declares **one pointer and one integer**.
- Deleting a pointer does not change the pointer; it becomes dangling until you set it to \`nullptr\`.
`,
      keyTerms: pointerTerms,
      formulas: c1.formulas,
      hintsAr: pointerHints,
      questions: renumber(
        pickQuestions(c1, [
          3, 4, 5, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 33, 34, 35,
          36, 38, 39, 40, 42,
        ]),
        'ds-pointers',
      ),
      flashcards: pointerCards,
    },
    {
      ...c2,
      id: 'linked-lists',
      number: 3,
      title: 'Linked Lists',
      subtitle: 'Nodes, pointers, insertion, deletion and array comparison',
      summary: `${c2.summary}

## 7. How nodes actually live in memory

A linked list does **not** reserve one big block. Each node is a separate heap allocation, created when needed:

    struct Node {
        int data;
        Node* next;
    };

The node contains its value and the address of the next node. The list itself is reached only through the **head** pointer. This has three consequences:

1. **Losing the head loses the list.** If no other pointer points into the chain, the nodes become unreachable and leak.
2. **The order is logical, not physical.** Consecutive nodes can be far apart in memory.
3. **Allocation is per node.** Creating a node costs a heap allocation; an array allocates once.

A useful picture:

    head
     |
     v
    +------+------+    +------+------+    +------+------+
    | 10   |  *---+--->| 20   |  *---+--->| 30   | NULL |
    +------+------+    +------+------+    +------+------+

## 8. Insert and delete without losing the list

The order of pointer assignments is not cosmetic; the wrong order breaks the chain.

**Insert at the head — O(1):**

    Node* newNode = new Node{value, head};
    head = newNode;

The new node must point to the old head **before** \`head\` is overwritten. If you write \`head = newNode\` first, you lose the rest of the list.

**Insert after a node \`p\` — O(1):**

    Node* newNode = new Node{value, p->next};
    p->next = newNode;

Again, save \`p->next\` in the new node before overwriting \`p->next\`.

**Delete the head — O(1):**

    Node* temp = head;
    head = head->next;
    delete temp;

**Delete a middle node — O(n) to find it, O(1) to unlink:**

    Node* prev = head;
    while (prev->next != target) prev = prev->next;
    prev->next = target->next;
    delete target;

**Worked trace.** Start with \`10 -> 20 -> 30\`. Insert 15 after the node holding 10:

1. \`newNode->next = p->next\` → 15 points to 20.
2. \`p->next = newNode\` → 10 points to 15.
3. Result: \`10 -> 15 -> 20 -> 30\`.

If step 2 were done first, 10 would point to 15 while 15 still pointed nowhere useful, and 20 would be lost.

## 9. Variants and when to use them

| Variant | Links per node | Can move backward? | Delete with only a node pointer? | Typical use |
|---|---|---|---|---|
| **Singly linked** | \`next\` | No | No — need the predecessor | Simple stacks, queues, forward scans |
| **Doubly linked** | \`prev\`, \`next\` | Yes | Yes, in O(1) | Undo history, LRU caches, text editors |
| **Circular singly** | \`next\` (last → first) | No | No | Round-robin scheduling, circular buffers |
| **Circular doubly** | \`prev\`, \`next\` | Yes | Yes | Playlists, advanced caches |

In a **circular** list there is no \`NULL\` terminator. The loop condition becomes "stop when you return to the head", otherwise traversal never ends.

## 10. Complexity: what is actually O(1)

| Operation | Cost | Reason |
|---|---|---|
| Access the k-th element | **O(n)** | Must follow k links |
| Search for a value | O(n) | No random access |
| Insert at head | **O(1)** | Two pointer changes |
| Delete at head | **O(1)** | One pointer change |
| Insert at tail, head pointer only | O(n) | Must walk to the last node |
| Insert at tail with a tail pointer | **O(1)** | Direct access to the last node |
| Insert after a known node | **O(1)** | Pointer rewiring |
| Delete a known node (singly) | O(n) | Need the predecessor |
| Delete a known node (doubly) | **O(1)** | \`prev\` is available |
| Traverse the whole list | O(n) | Visit every node |

The phrase "insertion in a linked list is O(1)" is incomplete. It is O(1) **only when you already hold the position**. Finding the position is usually O(n), so "insert at index k" is O(n).

## 11. Worked trace: build, traverse, reverse

Building by inserting at the head with values 1, 2, 3 produces the reverse order:

    insert 1: 1
    insert 2: 2 -> 1
    insert 3: 3 -> 2 -> 1

Traversal prints 3, 2, 1 and stops when the pointer becomes \`NULL\`.

Reversing a singly linked list uses three pointers:

    Node* prev = nullptr;
    Node* curr = head;
    while (curr != nullptr) {
        Node* next = curr->next;  // save the rest
        curr->next = prev;        // reverse the link
        prev = curr;              // advance prev
        curr = next;              // advance curr
    }
    head = prev;

For \`1 -> 2 -> 3\`, after the loop the list is \`3 -> 2 -> 1\` and \`prev\` points to the new head. The loop is O(n) time and O(1) extra space.

## 12. Exam traps

- Linked-list nodes are normally **not contiguous** in memory.
- The last node points to **NULL** in a non-circular list.
- Insertion at the head is O(1); insertion at position k is O(n).
- Deleting a node in a singly linked list needs its **predecessor**; in a doubly linked list it does not.
- A circular list has no NULL terminator, so a careless traversal loops forever.
- \`head\` is not a dummy node; it is the pointer to the first real node (unless your implementation deliberately uses a dummy header).
`,
      questions: renumber(c2.questions, 'ds-linked-lists'),
      flashcards: cards(c2, [1, 2, 3, 4, 5, 6, 7, 8], 'ds-linked-lists'),
    },
    {
      id: 'stacks',
      number: 4,
      title: 'Stacks',
      subtitle: 'LIFO, array and linked implementations, applications and expressions',
      summary: `# Stacks

> A stack is a one-ended structure: the last item pushed is the first item popped.

${sections(c3.summary, ['stack — lifo', 'applications of stacks', 'infix, prefix and postfix'])}

## 4. The stack invariant and its two implementations

A stack is defined by one invariant: **all insertions and deletions happen at the same end**. The end is called the top. From that single rule, LIFO follows automatically.

**Array implementation.** Keep an integer \`top\`:

- Empty stack: \`top = -1\`.
- Push: check for full, increment \`top\`, then store at \`stack[top]\`.
- Pop: check for empty, read \`stack[top]\`, then decrement \`top\`.
- Peek: read \`stack[top]\` without changing it.
- Full when \`top == capacity - 1\`; empty when \`top == -1\`.

    push(x):
        if top == capacity - 1: error "overflow"
        top = top + 1
        stack[top] = x

    pop():
        if top == -1: error "underflow"
        x = stack[top]
        top = top - 1
        return x

**Linked implementation.** The top pointer is the head of a linked list. Push allocates a node and links it before the old top; pop unlinks and frees it. Both are O(1), and the stack is **never full** except when the heap is exhausted.

| Feature | Array stack | Linked stack |
|---|---|---|
| Capacity | Fixed at creation | Grows on demand |
| Push / pop | O(1) | O(1) |
| Overflow possible? | Yes | Only when memory runs out |
| Extra memory | None per element | One pointer per node |
| Cache behaviour | Better | Worse |
| Access below the top | Not allowed by the ADT | Not allowed by the ADT |

**Underflow vs overflow.** *Underflow* means pop/peek on an empty stack. *Overflow* means push on a full **fixed-size** stack. A linked stack cannot overflow in the array sense, so an exam option saying "a linked stack overflows when full" is wrong.

## 5. Infix, prefix and postfix: a complete procedure

| Notation | Operator position | Example | Needs parentheses? |
|---|---|---|---|
| **Infix** | Between operands | \`A + B * C\` | Yes, because precedence matters |
| **Prefix** | Before operands | \`+ A * B C\` | No |
| **Postfix** | After operands | \`A B C * +\` | No |

**Converting infix to postfix with a stack.** Scan left to right:

1. Operand → append to output.
2. \`(\` → push.
3. \`)\` → pop and append until \`(\`; discard the \`(\`.
4. Operator → while the stack top has **higher or equal precedence**, pop it to output; then push the operator.
5. End of input → pop everything remaining.

Precedence: \`^\` highest (right-associative), then \`* /\`, then \`+ -\`. Parentheses override everything.

**Worked conversion: \`A + B * (C - D)\`**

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

Result: **\`A B C D - * +\`**, which matches the prefix form \`+ A * B - C D\`.

**Evaluating postfix \`5 3 + 8 2 - *\`:**

| Token | Action | Stack |
|---|---|---|
| 5 | push | 5 |
| 3 | push | 5 3 |
| + | pop 3, pop 5, push 5+3 | 8 |
| 8 | push | 8 8 |
| 2 | push | 8 8 2 |
| − | pop 2, pop 8, push 8−2 | 8 6 |
| * | pop 6, pop 8, push 8×6 | 48 |

Result: **48**. For \`−\` and \`/\`, the **second popped value is the left operand**: \`8 - 2\`, not \`2 - 8\`.

**Balanced parentheses.** Push every opening bracket. On a closing bracket, the stack must be non-empty and the top must be the matching opening bracket; then pop. At the end the stack must be empty. This detects both \`(()\` (leftover opening) and \`())\` (closing with empty stack).

## 6. Recursion and the call stack

Every function call creates a **stack frame** holding the return address, parameters, and local variables. Recursive calls pile frames on top of one another; returns pop them in reverse order. That is why recursion is naturally LIFO and why infinite recursion produces a **stack overflow**.

The maximum recursion depth is therefore limited by stack memory, not by the number of logical steps. A recursive algorithm can always be rewritten iteratively with an explicit stack.

## 7. Exam traps

- **Peek/top reads without removing; pop removes.** Do not confuse them.
- \`top = -1\` means empty for an array stack; \`top = 0\` means one element is present.
- In postfix evaluation, the **first popped value is the right operand**.
- Prefix and postfix need no parentheses, but infix does.
- A stack is **not** FIFO, and a queue is **not** LIFO.
- A linked stack does not have a fixed capacity, so "stack is full" applies only to the array implementation.
- Function calls, undo, back navigation, and bracket matching are all stack applications, not queue applications.
`,
      keyTerms: stackTerms,
      formulas: c3.formulas?.slice(0, 3),
      hintsAr: stackHints,
      questions: renumber(
        pickQuestions(c3, [
          1, 3, 4, 5, 6, 7, 8, 9, 10, 16, 18, 19, 20, 21, 23, 24, 25, 26, 28, 30, 32, 33, 34, 35, 36,
          37, 38, 39, 40, 41, 42, 43, 44, 45, 46,
        ]),
        'ds-stacks',
      ),
      flashcards: stackCards,
    },
    {
      id: 'queue',
      number: 5,
      title: 'Queue',
      subtitle: 'FIFO, circular arrays, linked queues and applications',
      summary: `# Queue

> A queue is open at both ends: insert at the rear, delete at the front.

${sections(c3.summary, ['queue — fifo', 'applications of queues', 'stack vs queue'])}

## 7. The FIFO invariant

A queue has **two ends with two different jobs**:

- **rear / back** — the only place where insertion happens.
- **front / head** — the only place where deletion happens.

The first element inserted is therefore the first one removed. This is not a detail of the implementation; it is the definition. Any structure that inserts at the rear and deletes at the front is a queue, whether it uses an array or a linked list.

## 8. Circular queue arithmetic

In a naive array queue, \`front\` and \`rear\` both move forward. After many dequeues, the free space at the beginning cannot be reused, so the queue appears full even though it is mostly empty. The **circular queue** fixes this by wrapping indices with modulo.

Let \`size\` be the capacity:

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

The sacrificed-slot convention leaves one cell unused so that full and empty cannot both be \`front == rear\`. The alternative is to store an explicit \`count\`: full when \`count == size\`, empty when \`count == 0\`.

**Worked trace** with \`size = 5\`, \`front = 0\`, \`rear = 0\`:

1. enqueue A → \`rear = 1\`, slots: A
2. enqueue B → \`rear = 2\`, slots: A B
3. enqueue C → \`rear = 3\`, slots: A B C
4. dequeue → returns A, \`front = 1\`
5. enqueue D → \`rear = 4\`, slots: B C D
6. dequeue → returns B, \`front = 2\`
7. enqueue E → \`rear = (4 + 1) % 5 = 0\`, slots: C D E (wrapped)

After step 7 the queue is \`C D E\` and both indices have wrapped. Without modulo, \`rear\` would have run past the end of the array.

## 9. Linked queue

A linked queue keeps **two pointers**:

- \`front\` points to the node to be deleted.
- \`rear\` points to the node where the next insertion happens.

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

Both operations are **O(1)**. The special case after the last dequeue is essential: if \`rear\` is not reset to \`nullptr\`, the next enqueue writes through a freed pointer.

| Implementation | enqueue | dequeue | Capacity | Main weakness |
|---|---|---|---|---|
| **Naive array** | O(1) | O(n) if shifting | Fixed | Wasted space at the front |
| **Circular array** | O(1) | O(1) | Fixed | Full/empty ambiguity unless handled |
| **Linked queue** | O(1) | O(1) | Dynamic | Pointer overhead and allocations |

## 10. Queue variants

- **Deque (double-ended queue)** — insert and delete at **both** ends; a queue allows only one end for each operation.
- **Priority queue** — the element with the highest priority leaves first, not the oldest; it is **not FIFO**.
- **Circular queue** — a queue whose storage wraps around; still FIFO.
- **Double-ended queue with input/output restrictions** — a queue with one end locked for either input or output.

## 11. Exam traps

- A queue is **FIFO**, not LIFO.
- \`enqueue\` inserts at the **rear**; \`dequeue\` removes from the **front**.
- In a circular queue, advance both indices with \`% size\`.
- With the sacrificed-slot convention, the queue is full when \`(rear + 1) % size == front\`, not when \`rear == size - 1\`.
- After deleting the last node of a linked queue, set **both** \`front\` and \`rear\` to \`nullptr\`.
- BFS uses a **queue**; DFS uses a **stack** (or recursion).
- A priority queue is not FIFO, so it is not a plain queue.
`,
      keyTerms: queueTerms,
      formulas: [
        { label: 'Queue operations (linked)', expr: 'enqueue O(1) · dequeue O(1)' },
        { label: 'Circular queue advance', expr: 'front = (front + 1) % size' },
        { label: 'Circular queue full', expr: '(rear + 1) % size = front' },
      ],
      hintsAr: queueHints,
      questions: renumber(pickQuestions(c3, [2, 11, 12, 13, 14, 15, 17, 22, 29, 31]), 'ds-queue'),
      flashcards: queueCards,
    },
    {
      id: 'trees',
      number: 6,
      title: 'Trees',
      subtitle: 'Terminology, binary trees, traversals and applications',
      summary: `# Trees

> A tree is a hierarchical structure: one root, no cycles, and every node except the root has exactly one parent.

${sections(c4.summary, ['tree terminology', 'general tree vs binary tree', 'binary tree traversals', 'applications'])}

## 4. Formal definition and counting rules

A **tree** can be defined recursively:

- A single node is a tree.
- If \`T1, T2, …, Tk\` are trees, a new root with those trees as children is a tree.

Equivalently, a tree is a **connected graph with no cycles**. These two definitions imply the most tested counting facts:

- A tree with **n nodes has exactly n − 1 edges**.
- Adding any edge to a tree creates exactly one cycle.
- Removing any edge disconnects the tree into two components.
- Between any two nodes there is **exactly one simple path**.

For a **binary tree** of height \`h\` (height counted in edges):

| Quantity | Formula | Reason |
|---|---|---|
| Maximum nodes at level \`l\` | **2^l** | Each node has at most two children |
| Maximum nodes in a tree of height \`h\` | **2^(h+1) − 1** | Sum of 2^0 + 2^1 + … + 2^h |
| Minimum nodes in a tree of height \`h\` | **h + 1** | A single chain |
| Minimum height for \`n\` nodes | **⌊log2 n⌋** | Best case is a complete tree |
| Edges | **n − 1** | Every node except the root has one parent edge |

For a **full** binary tree (every node has 0 or 2 children), if \`L\` is the number of leaves and \`I\` the number of internal nodes, then:

    L = I + 1

## 5. Full, complete, perfect and skewed trees

These words are not interchangeable, and exams love to mix them.

| Type | Exact rule | Example shape |
|---|---|---|
| **Full** | Every node has **0 or 2** children; no node has exactly one child | A fork shape with no single-child nodes |
| **Complete** | All levels full except possibly the last, which is filled **left to right** | Array-friendly heap shape |
| **Perfect** | Every internal node has 2 children **and** all leaves are at the same depth | \`2^(h+1) − 1\` nodes |
| **Skewed** | Every node has only one child (left or right) | A chain, height n − 1 |
| **Balanced** | Left and right subtree heights differ by at most a fixed bound (for AVL, 1) | Height O(log n) |

A **perfect** tree is always **full** and **complete**. A **complete** tree is not necessarily full. A **full** tree is not necessarily complete. A **skewed** tree is the worst case for search.

## 6. Traversal mechanics and reconstruction

The three depth-first traversals differ only in **when the root is processed**:

- **Preorder:** root, then left subtree, then right subtree.
- **Inorder:** left subtree, root, then right subtree.
- **Postorder:** left subtree, right subtree, then root.

**Step-by-step trace** for:

          4
         / \
        2   6
       / \ / \
      1  3 5  7

- Preorder: visit 4; solve left (2, 1, 3); solve right (6, 5, 7) → **4 2 1 3 6 5 7**
- Inorder: solve left (1, 2, 3); visit 4; solve right (5, 6, 7) → **1 2 3 4 5 6 7**
- Postorder: solve left (1, 3, 2); solve right (5, 7, 6); visit 4 → **1 3 2 5 7 6 4**

**Reconstruction.** Preorder gives the root first; inorder tells you which nodes are on its left and right. With \`preorder = [4,2,1,3,6,5,7]\` and \`inorder = [1,2,3,4,5,6,7]\`, the root is 4, the left subtree contains \`[1,2,3]\`, and the right contains \`[5,6,7]\`. Recurse on each side. **Preorder alone is not enough** to rebuild a binary tree; you need inorder plus either preorder or postorder.

**Level-order traversal** visits level by level using a **queue**: enqueue the root, then repeatedly dequeue a node, visit it, and enqueue its children.

## 7. Height, depth and cost

- **Depth of a node** = number of edges from the root to that node. The root has depth 0.
- **Height of a tree** = maximum depth among its nodes = length of the longest root-to-leaf path in edges.
- A one-node tree has **height 0**; an empty tree is often defined as height −1.
- Traversals are **O(n)** time because each node is visited once.
- Recursive traversal uses **O(h)** stack space; the worst case is a skewed tree with h = n − 1.

## 8. Exam traps

- Height counted in **edges**, not nodes. A one-node tree has height 0.
- A **full** tree is not the same as a **complete** tree.
- A binary tree allows **at most two** children, not exactly two.
- The maximum number of nodes at level \`l\` is **2^l**, so level 0 has 1 node.
- **Inorder alone** does not identify a unique tree.
- Preorder is **root first**; postorder is **root last**; inorder puts the root **between** the subtrees.
- The inorder traversal of a **BST** is sorted, but that is a property of the BST, not of binary trees in general.
`,
      keyTerms: treeTerms,
      formulas: c4.formulas?.slice(0, 2),
      hintsAr: treeHints,
      questions: renumber(
        pickQuestions(c4, [1, 2, 3, 4, 5, 13, 14, 16, 18, 19, 20, 21, 22, 23, 24, 25]),
        'ds-trees',
      ),
      flashcards: treeCards,
    },
    {
      id: 'bst',
      number: 7,
      title: 'Binary Search Trees',
      subtitle: 'Ordering property, insert, search, delete and complexity',
      summary: `# Binary Search Trees

> In a BST, every left descendant is smaller and every right descendant is greater than or equal to the node.

${sections(c4.summary, ['binary search tree (bst)', 'complexity'])}

## 6. The ordering property, precisely

A binary tree is a **BST** if, for **every** node \`x\`:

- every key in the **left subtree** of \`x\` is **less than** \`x\`;
- every key in the **right subtree** of \`x\` is **greater than or equal to** \`x\`.

The words "every key in the subtree" matter. It is not enough for the immediate left child to be smaller; **all** descendants on the left must be smaller. A tree where only parent-child pairs satisfy the rule can still be an invalid BST.

Duplicates are a convention. This course stores equal keys on the **right** (\`left < node ≤ right\`). Other implementations store a count in each node or reject duplicates. State the convention if a question asks.

## 7. Insert and search: a traced example

Insert \`50, 30, 70, 20, 40, 60, 80\` in that order:

1. 50 becomes the root.
2. 30 < 50 → left child of 50.
3. 70 > 50 → right child of 50.
4. 20 < 50, 20 < 30 → left child of 30.
5. 40 < 50, 40 > 30 → right child of 30.
6. 60 > 50, 60 < 70 → left child of 70.
7. 80 > 50, 80 > 70 → right child of 70.

Result:

            50
           /  \
         30    70
        / \   / \
       20 40 60 80

**Search for 40:** compare with 50 (go left), compare with 30 (go right), compare with 40 (found). The path length is 3 edges, so the search took 3 comparisons after the root — at most the height of the tree.

**Minimum** follows left pointers until there is no left child: \`50 → 30 → 20\`, so the minimum is 20. **Maximum** follows right pointers: \`50 → 70 → 80\`, so the maximum is 80.

## 8. Delete: the three cases

| Case | Situation | Action |
|---|---|---|
| **1. Leaf** | The node has no children | Remove it; set the parent's link to NULL |
| **2. One child** | The node has exactly one child | Replace the node by its only child |
| **3. Two children** | The node has both children | Replace its key with the **inorder successor** (minimum of the right subtree) or predecessor, then delete that successor from the subtree |

**Why the successor works.** The minimum of the right subtree is greater than everything in the left subtree and smaller than everything else in the right subtree, so putting it in the deleted node's place preserves the ordering.

**Trace: delete 30 from the tree above.**

- 30 has two children (20 and 40).
- The minimum of its right subtree is 40 (40 has no left child).
- Replace 30 with 40, then remove the old 40 node.
- Result: 50's left child is 40, and 40's left child is 20.

**Trace: delete 50 (the root).** The minimum of the right subtree is 60. Replace 50 with 60 and delete the old 60. If instead you choose the predecessor, the maximum of the left subtree is 40, so 40 replaces 50.

## 9. Complexity and balance

| Operation | Average (balanced) | Worst (skewed) |
|---|---|---|
| Search | O(log n) | **O(n)** |
| Insert | O(log n) | O(n) |
| Delete | O(log n) | O(n) |
| Minimum / maximum | O(log n) | O(n) |
| Inorder traversal | O(n) | O(n) |

All search-path operations cost **O(h)**, where \`h\` is the height. A balanced BST has \`h ≈ log2 n\`; a skewed BST has \`h = n − 1\`. Inserting already-sorted keys produces exactly the skewed case, which is why self-balancing trees (AVL, Red-Black) exist. They add rotations to keep \`h = O(log n)\`.

**Key property:** an inorder traversal of a valid BST visits keys in **ascending sorted order**. This is the fastest way to check a BST in an exam, but it is not sufficient on its own to prove validity if the tree is small — use the range check (each node must lie between a lower and upper bound).

## 10. Exam traps

- The BST property applies to **whole subtrees**, not just direct children.
- Duplicates go to the **right** in this course; know the convention.
- Deleting a two-child node does **not** delete both children; it replaces the key and removes only the successor/predecessor.
- Average O(log n) assumes a **balanced** tree; the worst case is O(n).
- Inorder is sorted **only** for a BST.
- The minimum is the leftmost node, not the root's left child.
`,
      keyTerms: bstTerms,
      formulas: c4.formulas?.slice(2),
      hintsAr: bstHints,
      questions: renumber(pickQuestions(c4, [6, 7, 8, 9, 10, 11, 12, 15, 17]), 'ds-bst'),
      flashcards: bstCards,
    },
    {
      ...c5,
      id: 'graphs',
      number: 8,
      title: 'Graphs',
      subtitle: 'Representations, DFS, BFS and spanning trees',
      summary: `${c5.summary}

## 5. Formal model and counting rules

A graph is a pair **G = (V, E)**:

- **V** is a non-empty finite set of vertices.
- **E** is a set of edges, each joining two vertices.

A **simple** graph has no self-loops and no parallel edges. A **multigraph** allows parallel edges. A **weighted** graph attaches a number to each edge.

The **handshake lemma** connects degrees and edges:

    sum of degrees = 2 × |E|   (undirected)

Every edge contributes 1 to the degree of each of its two endpoints. For a directed graph:

    sum of in-degrees = sum of out-degrees = |E|

**Counting edges:**

| Graph type | Maximum edges |
|---|---|
| Undirected simple graph, n vertices | **n(n − 1) / 2** |
| Directed simple graph, n vertices | **n(n − 1)** |
| Complete graph K_n | n(n − 1) / 2 undirected |

A **sparse** graph has \`E\` close to \`V\`; a **dense** graph has \`E\` close to \`V²\`. A **tree** is a connected graph with exactly \`V − 1\` edges and no cycles. A **DAG** is a directed graph with no directed cycle.

## 6. Choosing a representation

| Representation | Memory | Edge check | Iterate neighbours | Best for |
|---|---|---|---|---|
| **Adjacency matrix** | O(V²) | **O(1)** | O(V) | Dense graphs, frequent edge queries |
| **Adjacency list** | **O(V + E)** | O(degree) | **O(degree)** | Sparse graphs, traversal |
| **Incidence matrix** | O(V × E) | O(E) or O(V) | O(E) | Mathematical analysis, edge-vertex incidence |

The adjacency matrix of an **undirected** graph is **symmetric**: \`A[u][v] == A[v][u]\`. A directed graph is not. For weighted graphs, store the weight instead of 1 and use ∞ (or a sentinel) for "no edge".

**Converting:** a matrix row with non-zero entries becomes the corresponding list; a list entry \`(v, w)\` sets \`A[u][v] = w\`.

## 7. DFS and BFS: traced order

Use this graph:

    0 -- 1
    |    |
    2 -- 3 -- 4

Adjacency lists (sorted): \`0: 1,2\` · \`1: 0,3\` · \`2: 0,3\` · \`3: 1,2,4\` · \`4: 3\`.

**DFS from 0 (recursive, visit smallest neighbour first):**

1. Visit 0, go to 1.
2. From 1, go to 3 (0 already visited).
3. From 3, go to 2 (1 visited).
4. From 2, neighbours 0 and 3 are visited; backtrack to 3.
5. From 3, go to 4.
6. All neighbours visited; backtrack all the way.

DFS order: **0, 1, 3, 2, 4**. The recursion stack reaches depth 4.

**BFS from 0:**

1. Queue: 0. Visit 0, enqueue 1 and 2.
2. Dequeue 1, visit it, enqueue 3.
3. Dequeue 2, visit it; 0 and 3 already discovered.
4. Dequeue 3, visit it, enqueue 4.
5. Dequeue 4, visit it.

BFS order: **0, 1, 2, 3, 4** — level by level.

| Algorithm | Data structure | Order | Finds shortest unweighted path? |
|---|---|---|---|
| **DFS** | Stack / recursion | Deep first | No |
| **BFS** | Queue | Level by level | **Yes** |

Both are **O(V + E)** with an adjacency list and **O(V²)** with a matrix, because you may scan every matrix entry.

## 8. Connectivity, spanning trees and DAGs

- A graph is **connected** if every pair of vertices has a path between them.
- A **connected component** is a maximal connected subgraph.
- A **spanning tree** of a connected graph is a subgraph that is a tree and includes all vertices. It always has **V − 1 edges**.
- A **minimum spanning tree (MST)** is a spanning tree of minimum total weight (Kruskal or Prim).
- A **topological order** of a DAG lists every vertex before all vertices it points to. It exists **only** if there is no directed cycle.

## 9. Exam traps

- Path length is the **number of edges**, not the number of vertices. A path through N vertices has length N − 1.
- An undirected adjacency matrix is **symmetric**; a directed one is not.
- BFS finds the shortest path only when edges are **unweighted**.
- DFS uses a **stack**; BFS uses a **queue**.
- A tree is a connected graph with **no cycles** and exactly V − 1 edges.
- A graph with V vertices and no edges is still a valid graph; it just has V components.
- Topological sorting requires a **DAG**; a cycle makes it impossible.
`,
      questions: renumber(c5.questions, 'ds-graphs'),
      flashcards: cards(c5, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 'ds-graphs'),
    },
  ],
}
