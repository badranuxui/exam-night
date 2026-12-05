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
])}`,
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

${sections(c1.summary, ['arrays', 'pointers', 'functions'])}`,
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

${sections(c3.summary, ['stack — lifo', 'applications of stacks', 'infix, prefix and postfix'])}`,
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

${sections(c3.summary, ['queue — fifo', 'applications of queues', 'stack vs queue'])}`,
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

${sections(c4.summary, ['tree terminology', 'general tree vs binary tree', 'binary tree traversals', 'applications'])}`,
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

${sections(c4.summary, ['binary search tree (bst)', 'complexity'])}`,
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
      questions: renumber(c5.questions, 'ds-graphs'),
      flashcards: cards(c5, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 'ds-graphs'),
    },
  ],
}
