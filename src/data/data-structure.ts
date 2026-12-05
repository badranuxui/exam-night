import type { Subject } from '../types'

export const dataStructure: Subject = {
  id: 'data-structure',
  name: 'Data Structures',
  nameAr: 'هياكل البيانات',
  code: 'DS',
  tagline: 'Arrays, pointers, lists, stacks, queues, trees and graphs.',
  taglineAr: 'المصفوفات والمؤشرات والقوائم والستاك والكيو والأشجار والجراف.',
  description:
    'A complete exam-night pass over Data Structures: C++ foundations, arrays and pointers, linked lists, stacks and queues, trees and BSTs, and graphs — with exam-style questions and explanations.',
  descriptionAr:
    'مراجعة كاملة ليلة الامتحان لهياكل البيانات: أساسيات C++ والمصفوفات والمؤشرات والقوائم والستاك والكيو والأشجار وBST والجراف — مع أسئلة على نمط الامتحان وشرح لكل إجابة.',
  color: '#2456c7',
  soft: '#e9efff',
  icon: 'binary',
  status: 'ready',
  chapters: [
    /* ============================================================
       CHAPTER 1 — Foundations, C++ and Arrays
       ============================================================ */
    {
      id: 'c1',
      number: 1,
      title: 'Foundations, C++ and Arrays',
      subtitle: 'Data structures, data types, arrays, pointers and functions',
      summary: `
# Foundations, C++ and Arrays

## 1. What is a data structure?

A **data structure** is a collection of data elements whose **logical organisation** reflects a relationship among them, together with the **rules for accessing and manipulating** that data.

Two useful classifications:

| Classification | Meaning | Examples |
|---|---|---|
| **Physical** | How data is actually stored in memory | Array, linked list |
| **Logical** | A model built on top of physical storage | Stack, queue, tree, graph |
| **Linear** | Elements form one sequence | Array, linked list, stack, queue |
| **Non-linear** | Elements form a hierarchy or network | Tree, graph |
| **Static** | Size is fixed at compile time | Array |
| **Dynamic** | Size grows and shrinks during execution | Linked list |

> A **stack** can be implemented with an array *or* a linked list. The stack is the logical idea; the array/list is the physical storage.

## 2. Data types

- **Primitive (built-in) types** — int, char, float, double, bool. They are *strict*: a value has one type and a fixed size.
- **Composite / derived types** — arrays, structs, classes, pointers. They are built from primitive types.

An **Abstract Data Type (ADT)** describes *what* operations a structure supports (for example push and pop) without saying *how* they are implemented. Stack and queue are classic ADTs.

## 3. Arrays

An array is a **fixed-size, contiguous** block of memory holding elements of the **same type**.

- Indexing starts at **0** and ends at **n − 1**.
- Accessing index **n** (or any index outside 0 … n − 1) is an **error** — C++ does not check bounds for you.
- Because elements are contiguous, any element can be reached directly in **O(1)** time: address = base + index × element size.

**Initialisation rules**

- int arr[5] = {10, 20}; → the first two elements are 10 and 20, and the **remaining three become 0**.
- int arr[5] = {0}; → **all five** elements become 0.
- A local array with no initialiser contains **garbage** values.

**Operations and cost**

| Operation | Cost | Why |
|---|---|---|
| Access by index | **O(1)** | Direct address calculation |
| Search (unsorted) | O(n) | Must scan |
| Insert at end | O(1) | If space is available |
| Insert / delete in the middle | **O(n)** | Elements must be shifted |

**2D arrays** are stored **row by row** (row-major order): all of row 0, then all of row 1, and so on.

## 4. Pointers

A **pointer** stores a **memory address**.

- **&** is the *address-of* operator: p = &x; puts the address of x into p.
- **\*** is the *dereference* (indirect reference) operator: \*p reads or writes the value stored at that address.
- The two operators are **inverses**: \*(&x) is just x.

The **name of an array acts like a pointer to its first element**. That is why an array passed to a function is effectively passed by address, and why the function can change the original elements.

## 5. Functions: pass by value vs pass by reference

- **Pass by value** — the function receives a **copy**. Changes inside the function do **not** affect the original variable.
- **Pass by reference** — the parameter is an **alias** for the original variable (declared with &). Changes **do** affect the original.

Passing a large array by value would copy the whole block, which is slow; C++ therefore passes arrays as an address.

## 6. Classes and access

A **class** groups data and the functions that operate on it. Members are **private by default** in a C++ class; they can only be reached through the class's public functions. This is **encapsulation**: the internal representation can change without breaking the outside code.

## 7. Choosing a data structure

The right structure depends on the **operations the program performs most often** and the **order** in which data is maintained:

- Many index lookups → array.
- Many insertions/deletions in the middle, unknown size → linked list.
- Last-in-first-out behaviour → stack.
- First-in-first-out behaviour → queue.
`,
      keyTerms: [
        { term: 'Data structure', definition: 'A logical organisation of data elements plus the rules for accessing and manipulating them.' },
        { term: 'ADT', definition: 'Abstract Data Type — a description of operations and behaviour, independent of implementation.' },
        { term: 'Primitive type', definition: 'A built-in type such as int, char, float, double or bool.' },
        { term: 'Contiguous', definition: 'Stored in consecutive memory locations, as array elements are.' },
        { term: 'Static structure', definition: 'A structure whose size is fixed at compile time, such as an array.' },
        { term: 'Dynamic structure', definition: 'A structure whose size can grow or shrink during execution, such as a linked list.' },
        { term: 'Pointer', definition: 'A variable that stores a memory address.' },
        { term: 'Dereference', definition: 'Accessing the value stored at the address held by a pointer, using *.' },
        { term: 'Pass by value', definition: 'Passing a copy of an argument; the original is not changed.' },
        { term: 'Pass by reference', definition: 'Passing an alias of the original variable so the function can modify it.' },
        { term: 'Row-major order', definition: 'Storing a 2D array row by row in memory.' },
      ],
      formulas: [
        { label: 'Array element address', expr: 'address = base + index × elementSize', note: 'Direct access is O(1).' },
        { label: 'Valid index range', expr: '0 … n − 1', note: 'Index n is out of bounds.' },
      ],
      hintsAr: [
        { title: 'Array ولا Linked List؟', body: 'المصفوفة حجمها ثابت وبتتخزن ورا بعض في الميموري، ف الوصول لعنصر بالاندكس سريع O(1)، لكن الإدخال أو الحذف في النص بيكلف O(n) بسبب الـ shifting. الـ Linked List بالعكس: الإدخال والحذف سهلين، لكن الوصول لعنصر معين محتاج تمشي من الأول O(n).' },
        { title: '& و *', body: 'خد بالك: & معناها هات عنوان المتغير، و * معناها روح للعنوان ده وهات القيمة اللي فيه. الاتنين عكس بعض: *(&x) = x.' },
        { title: 'تهيئة المصفوفة', body: 'لو كتبت int arr[5] = {10, 20}; الباقي بيتصفّر أوتوماتيك. لكن int arr[5] = {0}; بتصفّر كل العناصر. المصفوفة اللي من غير تهيئة جوا الدالة فيها قيم عشوائية (garbage).' },
      ],
      questions: [
        {
          id: 'ds-c1-q1',
          type: 'mcq',
          prompt: 'A data structure is best defined as:',
          options: [
            'A collection of data elements with a logical organisation and rules for accessing them',
            'Any variable declared inside a C++ function',
            'A fixed block of memory used only for integers',
            'A program that sorts data automatically',
          ],
          answer: 0,
          explanation: 'A data structure combines a logical organisation of elements with the operations/rules used to access and manipulate them.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'ds-c1-q2',
          type: 'mcq',
          prompt: 'Which of the following is a physical data structure?',
          options: ['Stack', 'Queue', 'Linked list', 'Tree'],
          answer: 2,
          explanation: 'Arrays and linked lists describe how data is actually stored in memory. Stacks, queues, trees and graphs are logical structures built on top of them.',
          difficulty: 'easy',
          source: 'Lecture 1',
          hintAr: 'الـ Stack والـ Queue والـ Tree أفكار منطقية، لكن الـ Array والـ Linked List هما اللي بيوصفوا التخزين الفعلي في الميموري.',
        },
        {
          id: 'ds-c1-q3',
          type: 'mcq',
          prompt: 'In C++, what is stored in the remaining elements after int arr[5] = {10, 20}; ?',
          options: ['Random garbage', 'The value 20 repeated', 'Zero', 'A compiler error occurs'],
          answer: 2,
          explanation: 'When an array is partially initialised, C++ value-initialises the remaining elements to 0.',
          difficulty: 'medium',
          source: 'Lecture 1',
        },
        {
          id: 'ds-c1-q4',
          type: 'mcq',
          prompt: 'For an array declared as int a[10], which access is an error?',
          options: ['a[0]', 'a[9]', 'a[10]', 'a[5]'],
          answer: 2,
          explanation: 'Valid indices are 0 through 9. Index 10 is outside the array; C++ does not perform bounds checking, so this causes undefined behaviour.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'ds-c1-q5',
          type: 'mcq',
          prompt: 'Which structure allows direct (random) access to its elements?',
          options: ['Singly linked list', 'Array', 'Stack', 'Queue'],
          answer: 1,
          explanation: 'Array elements are contiguous, so the address of any element is computed directly. A linked list must be traversed from the head.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'ds-c1-q6',
          type: 'mcq',
          prompt: 'Which statement about a static data structure is true?',
          options: [
            'Its size is fixed at compile time',
            'Its size grows during execution',
            'It cannot store integers',
            'It is always non-linear',
          ],
          answer: 0,
          explanation: 'A static structure such as an array has a size fixed at compile time. A dynamic structure such as a linked list grows and shrinks at run time.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'ds-c1-q7',
          type: 'mcq',
          prompt: 'Which of these is a non-linear data structure?',
          options: ['Array', 'Stack', 'Queue', 'Tree'],
          answer: 3,
          explanation: 'A tree is hierarchical, so it is non-linear. Arrays, stacks and queues arrange elements in a single sequence.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'ds-c1-q8',
          type: 'mcq',
          prompt: 'The operator used to obtain the address of a variable is:',
          options: ['*', '&', '->', '::'],
          answer: 1,
          explanation: '& is the address-of operator. * is the dereference operator, which reads the value at an address.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'ds-c1-q9',
          type: 'mcq',
          prompt: 'If p is a pointer to an int, what does *p represent?',
          options: [
            'The address of p',
            'The value stored at the address held by p',
            'A new copy of the pointer',
            'The size of the pointer',
          ],
          answer: 1,
          explanation: '* dereferences the pointer, giving the value stored at the address it holds.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'ds-c1-q10',
          type: 'mcq',
          prompt: 'When an argument is passed by value, the function receives:',
          options: [
            'A copy of the original value',
            'A direct alias of the original variable',
            'The memory address of the original variable',
            'Only the first element of the variable',
          ],
          answer: 0,
          explanation: 'Pass by value copies the argument. Changes made inside the function do not affect the caller’s variable.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'ds-c1-q11',
          type: 'mcq',
          prompt: 'Which declaration passes a parameter by reference in C++?',
          options: ['void f(int x)', 'void f(int *x)', 'void f(int &x)', 'void f(int x[])'],
          answer: 2,
          explanation: 'The & in a parameter declaration makes x an alias of the caller’s variable. int *x passes an address by value.',
          difficulty: 'medium',
          source: 'Lecture 1',
        },
        {
          id: 'ds-c1-q12',
          type: 'mcq',
          prompt: 'When an array is passed to a function in C++, what is actually passed?',
          options: [
            'A full copy of every element',
            'The address of its first element',
            'Only its size',
            'A constant reference that cannot be changed',
          ],
          answer: 1,
          explanation: 'An array name decays to a pointer to its first element, so the function receives the address and can modify the original elements.',
          difficulty: 'medium',
          source: 'Lecture 2',
        },
        {
          id: 'ds-c1-q13',
          type: 'mcq',
          prompt: 'A 2D array in C++ is stored in memory:',
          options: ['Column by column', 'Row by row', 'In random order', 'As a linked list'],
          answer: 1,
          explanation: 'C++ uses row-major order: all elements of row 0, then row 1, and so on.',
          difficulty: 'medium',
          source: 'Lecture 2',
        },
        {
          id: 'ds-c1-q14',
          type: 'mcq',
          prompt: 'Why is inserting an element in the middle of an array expensive?',
          options: [
            'The array must be sorted first',
            'Later elements must be shifted to make room',
            'A new array is always allocated on the heap',
            'Arrays cannot store more than 10 elements',
          ],
          answer: 1,
          explanation: 'Contiguous storage means every element after the insertion point must move one position, giving O(n) worst-case cost.',
          difficulty: 'medium',
          source: 'Lecture 1',
        },
        {
          id: 'ds-c1-q15',
          type: 'tf',
          prompt: 'In a C++ class, members are private by default.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Class members are private by default; struct members are public by default. Encapsulation hides the internal representation.',
          difficulty: 'medium',
          source: 'Lecture 1',
        },
        {
          id: 'ds-c1-q16',
          type: 'tf',
          prompt: 'The size of a static array can be changed while the program is running.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'A static array has a fixed size determined at compile time. A dynamic structure such as a linked list can grow and shrink at run time.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'ds-c1-q17',
          type: 'tf',
          prompt: 'The name of an array behaves like a pointer to its first element.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'This is why arrays are passed to functions as addresses and why pointer arithmetic works on array names.',
          difficulty: 'medium',
          source: 'Lecture 2',
        },
        {
          id: 'ds-c1-q18',
          type: 'mcq',
          prompt: 'Which of the following is a dynamic data structure?',
          options: ['Array', 'Linked List', 'Integer', 'Character'],
          answer: 1,
          explanation: 'A linked list grows and shrinks at run time as nodes are allocated and freed. An array has a fixed size once declared, and integer/character are primitive types, not data structures.',
          difficulty: 'easy',
          source: 'Midterm bank',
        },
        {
          id: 'ds-c1-q19',
          type: 'mcq',
          prompt: 'The elements of an array are stored in ___ memory locations.',
          options: ['Random', 'Sequential (contiguous)', 'Both random and sequential', 'No'],
          answer: 1,
          explanation: 'Array elements occupy one contiguous block, which is what makes direct access by index possible.',
          difficulty: 'easy',
          source: 'Final exam 2023/2024',
        },
        {
          id: 'ds-c1-q20',
          type: 'mcq',
          prompt: 'An int array starts at base address 3000 and each int takes 2 bytes. What is the address of the 4th element?',
          options: ['3003', '3004', '3006', '3008'],
          answer: 2,
          explanation: 'The 4th element has index 3, so its address is 3000 + 3 × 2 = 3006.',
          difficulty: 'medium',
          source: 'Final exam 2023/2024',
        },
        {
          id: 'ds-c1-q21',
          type: 'mcq',
          prompt: 'The statement Array[3] = 12 stores 12 in which element?',
          options: ['3rd', '4th', '2nd', '5th'],
          answer: 1,
          explanation: 'C++ arrays are zero-based, so index 3 refers to the 4th element.',
          difficulty: 'easy',
          source: 'Final exam 2023/2024',
        },
        {
          id: 'ds-c1-q22',
          type: 'mcq',
          prompt: 'By default, the last valid index of an array with n elements is:',
          options: ['n', 'n + 1', 'n − 1', '0'],
          answer: 2,
          explanation: 'With zero-based indexing the valid indices are 0 through n − 1.',
          difficulty: 'easy',
          source: 'Final exam 2023/2024',
        },
        {
          id: 'ds-c1-q23',
          type: 'mcq',
          prompt: 'In Python, which literal defines an empty list?',
          options: ['()', '[]', '{}', '""'],
          answer: 1,
          explanation: '[] is an empty list; () is an empty tuple, {} an empty dictionary and "" an empty string.',
          difficulty: 'easy',
          source: 'Final exam 2023/2024',
        },
        {
          id: 'ds-c1-q24',
          type: 'mcq',
          prompt: "list1 = [1, 'b', 3, 'A']; print(list1[2]) outputs:",
          options: ['1', "'b'", '3', "'A'"],
          answer: 2,
          explanation: 'Index 2 is the third item, which is the integer 3.',
          difficulty: 'easy',
          source: 'Final exam 2023/2024',
        },
        {
          id: 'ds-c1-q25',
          type: 'mcq',
          prompt: 'Which Python list method adds a single element at the end of the list?',
          options: ['pop()', 'push()', 'append()', 'extend()'],
          answer: 2,
          explanation: 'append(x) adds one item at the end. extend() adds every item of an iterable, and push() is not a Python list method.',
          difficulty: 'easy',
          source: 'Final exam 2023/2024',
        },
        {
          id: 'ds-c1-q26',
          type: 'mcq',
          prompt: "my_list = [1, 2, 3]; my_list.insert(1, 'x'); print(my_list) outputs:",
          options: ["[1, 'x', 2, 3]", "['x', 1, 2, 3]", "[1, 2, 'x', 3]", "[1, 2, 3, 'x']"],
          answer: 0,
          explanation: 'insert(index, value) places the value before the current item at that index, so x goes before 2.',
          difficulty: 'medium',
          source: 'Final exam 2023/2024',
        },
        {
          id: 'ds-c1-q27',
          type: 'mcq',
          prompt: 'len([1, 2, 3, 10, 30, 10]) returns:',
          options: ['5', '6', '10', 'Error'],
          answer: 1,
          explanation: 'The list has six items, so len returns 6. Repeated values still count separately.',
          difficulty: 'easy',
          source: 'Final exam 2023/2024',
        },
        {
          id: 'ds-c1-q28',
          type: 'mcq',
          prompt: "list('hello') returns:",
          options: ["['h', 'e', 'l', 'l', 'o']", "['hello']", "['olleh']", 'Error'],
          answer: 0,
          explanation: 'list() iterates over the string and creates a list with one character per element.',
          difficulty: 'medium',
          source: 'Sheet bank',
        },
        {
          id: 'ds-c1-q29',
          type: 'tf',
          prompt: 'Data structures are used in operating systems.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Operating systems rely on queues, stacks, trees and graphs for scheduling, memory management and file systems.',
          difficulty: 'easy',
          source: 'Final exam 2023/2024',
        },
        {
          id: 'ds-c1-q30',
          type: 'tf',
          prompt: 'Non-primitive data structures are the fundamental data structures.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Primitive data structures (integer, float, char) are the fundamental ones; non-primitive structures are built from them.',
          difficulty: 'easy',
          source: 'Final exam 2023/2024',
        },
        {
          id: 'ds-c1-q31',
          type: 'tf',
          prompt: 'Examples of linear data structures are integer and float.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Integer and float are primitive data types. Linear data structures are arrays, stacks, queues and linked lists.',
          difficulty: 'easy',
          source: 'Final exam 2023/2024',
        },
        {
          id: 'ds-c1-q32',
          type: 'tf',
          prompt: "A data structure is an efficient way of storing and organising data in a computer's memory.",
          options: ['True', 'False'],
          answer: 0,
          explanation: 'That is the standard definition: a logical arrangement of data plus the operations allowed on it.',
          difficulty: 'easy',
          source: 'Final exam 2023/2024',
        },
        {
          id: 'ds-c1-q33',
          type: 'tf',
          prompt: 'An array is a dynamic data structure.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'A standard array has a fixed size fixed at declaration, so it is static. Dynamic structures such as linked lists grow at run time.',
          difficulty: 'easy',
          source: 'Midterm exam 2023/2024',
        },
        {
          id: 'ds-c1-q34',
          type: 'mcq',
          prompt: 'Which of the following declarations is illegal in C++?',
          options: ['int *ip;', 'string s, *sp = 0;', 'int i; double* dp = &i;', 'int *pi = 0;'],
          answer: 2,
          explanation: 'dp is a pointer to double, but &i has type int*, so the assignment is a type mismatch. The other declarations are valid.',
          difficulty: 'medium',
          source: 'Final exam 2025/2026',
        },
        {
          id: 'ds-c1-q35',
          type: 'mcq',
          prompt: 'A ___ is a variable whose value is the address of another variable.',
          options: ['Queue', 'Pointer', 'Linked List', 'Stack'],
          answer: 1,
          explanation: 'A pointer stores a memory address, which is why it can be dereferenced to reach the value at that address.',
          difficulty: 'easy',
          source: 'Final exam 2025/2026',
        },
        {
          id: 'ds-c1-q36',
          type: 'mcq',
          prompt: 'For the declaration int *ptr, p; which statement is true?',
          options: ['You can change ptr and the value it points to', 'You may or may not change the value pointed to by ptr', 'You cannot change the value pointed to by ptr', 'You cannot change ptr itself'],
          answer: 0,
          explanation: 'ptr is a pointer to int and p is a separate int. Both ptr and *ptr are modifiable in ordinary code.',
          difficulty: 'medium',
          source: 'Final exam 2025/2026',
        },
        {
          id: 'ds-c1-q37',
          type: 'tf',
          prompt: 'Dynamic data structures grow and shrink during execution.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Dynamic structures allocate and release memory at run time, so their size can change as the program executes.',
          difficulty: 'easy',
          source: 'Final exam 2025/2026',
        },
        {
          id: 'ds-c1-q38',
          type: 'mcq',
          prompt: 'How do you initialise an array in C?',
          options: ['int arr[3] = (1, 2, 3);', 'int arr(3) = {1, 2, 3};', 'int arr[3] = {1, 2, 3};', 'int arr(3) = (1, 2, 3);'],
          answer: 2,
          explanation: 'C array declarations use square brackets for the size and braces for the initialiser list.',
          difficulty: 'easy',
          source: 'Midterm exam 2025/2026',
        },
        {
          id: 'ds-c1-q39',
          type: 'mcq',
          prompt: 'Which of the following is an advantage of arrays?',
          options: ['Objects of mixed data types can be stored', 'Elements in an array cannot be sorted', 'The index of the first element is 1', 'It is easier to store elements of the same data type'],
          answer: 3,
          explanation: 'An array is homogeneous, so it stores many values of one type compactly and accesses them by index.',
          difficulty: 'easy',
          source: 'Midterm exam 2025/2026',
        },
        {
          id: 'ds-c1-q40',
          type: 'mcq',
          prompt: 'In general, the index of the first element in an array is:',
          options: ['0', '−1', '2', '1'],
          answer: 0,
          explanation: 'C and C++ arrays are zero-based, so the first element is at index 0.',
          difficulty: 'easy',
          source: 'Midterm exam 2025/2026',
        },
        {
          id: 'ds-c1-q41',
          type: 'tf',
          prompt: 'A data structure is a type of computer hardware.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'A data structure is a logical way of organising data in memory, not a physical hardware component.',
          difficulty: 'easy',
          source: 'Midterm exam 2025/2026',
        },
        {
          id: 'ds-c1-q42',
          type: 'mcq',
          prompt: 'For the declaration const int *ptr; which statement is true?',
          options: ['You cannot change the value pointed to by ptr', 'You may or may not change the value pointed to by ptr', 'You can change both the pointer and the value pointed to', 'You cannot change the pointer itself'],
          answer: 0,
          explanation: 'const before the pointed-to type makes *ptr read-only. The pointer itself can still be reassigned to another address.',
          difficulty: 'hard',
          source: 'Midterm exam 2025/2026',
        },
      ],
      flashcards: [
        { id: 'ds-c1-f1', front: 'Define a data structure.', back: 'A collection of data elements with a logical organisation reflecting relationships among them, plus the rules for accessing and manipulating them.' },
        { id: 'ds-c1-f2', front: 'Physical vs logical data structures?', back: 'Physical structures describe real memory layout (array, linked list). Logical structures are models built on top (stack, queue, tree, graph).' },
        { id: 'ds-c1-f3', front: 'What happens to the uninitialised elements of int arr[5] = {10, 20};?', back: 'They are set to 0.' },
        { id: 'ds-c1-f4', front: 'Time to access an array element by index?', back: 'O(1) — the address is computed directly from the base address and index.' },
        { id: 'ds-c1-f5', front: 'Time to insert in the middle of an array?', back: 'O(n), because later elements must be shifted.' },
        { id: 'ds-c1-f6', front: 'What do & and * do?', back: '& returns the address of a variable; * dereferences an address to read or write the value stored there.' },
        { id: 'ds-c1-f7', front: 'Pass by value vs pass by reference?', back: 'By value passes a copy (original unchanged). By reference passes an alias (original can be modified).' },
        { id: 'ds-c1-f8', front: 'How is a 2D array stored in C++?', back: 'In row-major order: row 0 completely, then row 1, and so on.' },
      ],
    },

    /* ============================================================
       CHAPTER 2 — Linked Lists
       ============================================================ */
    {
      id: 'c2',
      number: 2,
      title: 'Linked Lists',
      subtitle: 'Nodes, pointers, insertion, deletion and array comparison',
      summary: `
# Linked Lists

## 1. The idea

A **linked list** is a list of items called **nodes**. The order of the nodes is determined not by memory position but by **pointer links** stored in each node.

- The list is accessed through a pointer to its first node, called the **head** (or first).
- Each node stores the **address of the next node**.
- By convention, the **last node's link is NULL**, marking the end of the list.
- Nodes are created **dynamically** as needed and are normally **not contiguous** in memory.

## 2. Node structure

A singly linked node has two parts:

| Part | Purpose |
|---|---|
| **data** | Stores the actual value (any type, even an object) |
| **next / link** | Stores the address of the following node |

In C++:

    class Node {
    public:
        int data;
        Node* next;
    };

## 3. Linked list vs array

| Operation | Array | Linked list |
|---|---|---|
| Size | Fixed at compile time | Dynamic — grows and shrinks |
| Memory layout | Contiguous | Scattered; linked by pointers |
| Access by index | **O(1)** direct | **O(n)** — must traverse |
| Insert at beginning | O(n) — shift all | **O(1)** |
| Insert/delete in middle (pointer known) | O(n) — shift | **O(1)** |
| Search | O(n) | O(n) |
| Extra memory | None | One pointer per node |

**When to use which**

- Use an **array** when the number of elements is known and direct access matters.
- Use a **linked list** when the number of elements is unpredictable and insertions/deletions are frequent — especially in a sorted list.

## 4. Main operations

**Traversal** — start at head and follow next until NULL.

    Node* p = head;
    while (p != NULL) {
        // visit p->data
        p = p->next;
    }

**Insert at the beginning** — O(1):

1. Create a new node.
2. Set newNode->next = head.
3. Set head = newNode.

**Insert at the end** — traverse to the last node (O(n)), then set last->next = newNode and newNode->next = NULL.

**Insert after a given node** — O(1) if you already hold that node's pointer:

1. newNode->next = p->next;
2. p->next = newNode;

**Delete the first node** — O(1):

1. Save head in a temporary pointer.
2. head = head->next.
3. delete the saved node.

**Delete a middle node** — find the node before it (O(n)), then bypass it:

    prev->next = target->next;
    delete target;

## 5. Variants

- **Singly linked list** — one link, forward only.
- **Doubly linked list** — two links (prev and next), so you can move both ways; costs an extra pointer per node.
- **Circular linked list** — the last node points back to the first instead of NULL; useful for round-robin scheduling.

## 6. Complexity summary

| Operation | Singly linked list |
|---|---|
| Access / search | O(n) |
| Insert at head | O(1) |
| Insert at tail (with tail pointer) | O(1) |
| Insert at tail (head only) | O(n) |
| Delete at head | O(1) |
| Delete after a known node | O(1) |
| Traverse whole list | O(n) |

> **Exam trap:** insertion in a linked list is O(1) only when the position is already known. Finding that position is usually O(n), so a full "insert at position k" is O(n).
`,
      keyTerms: [
        { term: 'Node', definition: 'A single element of a linked list, containing data and one or more links.' },
        { term: 'Head', definition: 'A pointer to the first node of the list; the entry point for all operations.' },
        { term: 'Link / next', definition: 'The pointer inside a node that stores the address of the following node.' },
        { term: 'NULL', definition: 'The null pointer, used as the link value of the last node to mark the end of the list.' },
        { term: 'Singly linked list', definition: 'A list in which each node points only to the next node.' },
        { term: 'Doubly linked list', definition: 'A list in which each node points to both the previous and the next node.' },
        { term: 'Circular linked list', definition: 'A list in which the last node points back to the first node instead of NULL.' },
        { term: 'Traversal', definition: 'Visiting every node in order by following the next links from the head.' },
      ],
      formulas: [
        { label: 'Traversal cost', expr: 'O(n)', note: 'Every node may need to be visited.' },
        { label: 'Insert / delete with a known pointer', expr: 'O(1)', note: 'Only a few pointer assignments are needed.' },
      ],
      hintsAr: [
        { title: 'أهم فكرة', body: 'الـ Linked List مش بتعتمد على إن العناصر جنب بعض في الميموري، الترتيب بيجي من الـ pointers. عشان كده الإدخال والحذف سهلين، لكن الوصول لعنصر رقم k محتاج تمشي من الـ head خطوة بخطوة.' },
        { title: 'آخر node', body: 'في الـ singly linked list آخر node دايمًا الـ next بتاعها = NULL، وده علامة إن القائمة خلصت. لو نسيت تعمل كده، الـ traversal ممكن يدخل في loop.' },
        { title: 'إدخال في الأول', body: 'خطوتين بس: الجديد.next = head، وبعدين head = الجديد. الترتيب مهم — لو عملت head = الجديد الأول هتضيع باقي القائمة.' },
      ],
      questions: [
        {
          id: 'ds-c2-q1',
          type: 'mcq',
          prompt: 'What are the two components of a node in a singly linked list?',
          options: [
            'Index and value',
            'Data and a link (next pointer)',
            'Key and hash',
            'Head and tail',
          ],
          answer: 1,
          explanation: 'Each node stores the data and a pointer to the next node. The head is a separate pointer to the first node, not part of every node.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'ds-c2-q2',
          type: 'mcq',
          prompt: 'In a singly linked list, the link of the last node is:',
          options: ['Head', 'The first node', 'NULL', 'The previous node'],
          answer: 2,
          explanation: 'By convention the last node points to NULL, which marks the end of the list.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'ds-c2-q3',
          type: 'mcq',
          prompt: 'The main advantage of a linked list over an array is:',
          options: [
            'Direct access to any element',
            'Efficient insertion and deletion',
            'Lower memory usage in every case',
            'It stores elements contiguously',
          ],
          answer: 1,
          explanation: 'Linked lists insert and delete by changing pointers, without shifting elements. Their weakness is the lack of direct access.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'ds-c2-q4',
          type: 'mcq',
          prompt: 'How many pointer changes are needed to insert a new node at the beginning of a singly linked list?',
          options: ['One', 'Two', 'Three', 'n'],
          answer: 1,
          explanation: 'Set newNode->next = head, then head = newNode. Both are O(1).',
          difficulty: 'medium',
          source: 'Lecture 3',
        },
        {
          id: 'ds-c2-q5',
          type: 'mcq',
          prompt: 'What is the worst-case time to search for a value in a singly linked list of n nodes?',
          options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
          answer: 2,
          explanation: 'Without direct access, the search must start at the head and may visit every node.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'ds-c2-q6',
          type: 'mcq',
          prompt: 'Which operation is O(1) in a singly linked list when you already have a pointer to the node before the target?',
          options: [
            'Searching for a value',
            'Deleting the target node',
            'Accessing the k-th element',
            'Printing the list in reverse',
          ],
          answer: 1,
          explanation: 'Deletion only requires bypassing the node: prev->next = target->next. Finding that previous node is the expensive part.',
          difficulty: 'medium',
          source: 'Lecture 3',
          hintAr: 'الحذف نفسه O(1) لو معاك pointer للـ node اللي قبله. لكن الوصول للـ node دي غالبًا بيتطلب O(n) traverse.',
        },
        {
          id: 'ds-c2-q7',
          type: 'mcq',
          prompt: 'Why can linked list nodes be scattered in memory?',
          options: [
            'Because the compiler sorts them',
            'Because each node stores the address of the next node',
            'Because they are always allocated on the stack',
            'Because they have a fixed index',
          ],
          answer: 1,
          explanation: 'The logical order comes from the links, not from physical adjacency. Nodes can therefore be anywhere in memory.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'ds-c2-q8',
          type: 'mcq',
          prompt: 'A doubly linked list differs from a singly linked list because each node:',
          options: [
            'Stores two data values',
            'Has pointers to both the previous and next nodes',
            'Can only be traversed backwards',
            'Does not need a head pointer',
          ],
          answer: 1,
          explanation: 'The extra prev pointer allows backward traversal and easier deletion, at the cost of one more pointer per node.',
          difficulty: 'medium',
          source: 'Lecture 3',
        },
        {
          id: 'ds-c2-q9',
          type: 'mcq',
          prompt: 'In a circular linked list, the next pointer of the last node points to:',
          options: ['NULL', 'Itself only', 'The first node', 'The middle node'],
          answer: 2,
          explanation: 'The last node links back to the first, forming a circle. This is useful for round-robin scheduling.',
          difficulty: 'medium',
          source: 'Lecture 3',
        },
        {
          id: 'ds-c2-q10',
          type: 'mcq',
          prompt: 'To delete the first node of a singly linked list, you must first:',
          options: [
            'Traverse to the last node',
            'Save the current head in a temporary pointer',
            'Set the last node to NULL',
            'Sort the list',
          ],
          answer: 1,
          explanation: 'Save head, move head to head->next, then delete the saved node. Without saving it you would lose the node and leak memory.',
          difficulty: 'medium',
          source: 'Lecture 3',
        },
        {
          id: 'ds-c2-q11',
          type: 'mcq',
          prompt: 'Which statement about memory usage is correct?',
          options: [
            'A linked list always uses less memory than an array',
            'A linked list uses extra memory for pointers in every node',
            'An array uses one pointer per element',
            'Both use exactly the same memory',
          ],
          answer: 1,
          explanation: 'Each linked-list node stores at least one pointer, which is overhead that arrays do not have.',
          difficulty: 'medium',
          source: 'Lecture 3',
        },
        {
          id: 'ds-c2-q12',
          type: 'mcq',
          prompt: 'Which operation is generally faster in a sorted linked list than in a sorted array?',
          options: ['Binary search', 'Inserting a new element', 'Random access', 'Reading the middle element'],
          answer: 1,
          explanation: 'Insertion only changes pointers. A sorted array must shift elements, and binary search is impossible on a linked list because there is no direct access to the middle.',
          difficulty: 'hard',
          source: 'Lecture 3',
        },
        {
          id: 'ds-c2-q13',
          type: 'tf',
          prompt: 'A linked list supports direct access to its k-th element in O(1) time.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Access is O(k), because you must follow the links from the head. Only arrays provide O(1) direct access.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'ds-c2-q14',
          type: 'tf',
          prompt: 'Linked list nodes are normally stored contiguously in memory.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Nodes are created dynamically and linked by pointers; they are not required to be contiguous.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'ds-c2-q15',
          type: 'tf',
          prompt: 'Appending a node at the end of a singly linked list that has only a head pointer costs O(n).',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'You must traverse from the head to the last node before attaching the new node. A tail pointer would make it O(1).',
          difficulty: 'medium',
          source: 'Lecture 3',
        },
        {
          id: 'ds-c2-q16',
          type: 'mcq',
          prompt: 'The first node of a linked list is called the:',
          options: ['Head', 'Tail', 'Rear', 'Top'],
          answer: 0,
          explanation: 'The head points to the first node. The last node is the tail (or rear), and top belongs to a stack.',
          difficulty: 'easy',
          source: 'Midterm bank',
        },
        {
          id: 'ds-c2-q17',
          type: 'tf',
          prompt: 'In a singly linked list, each node is divided into two parts: the data and the address of the next node.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'A singly linked node stores its value plus one next pointer. A doubly linked node stores two pointers.',
          difficulty: 'easy',
          source: 'Final exam 2023/2024',
        },
        {
          id: 'ds-c2-q18',
          type: 'tf',
          prompt: 'A linked list can grow and shrink while the program is running.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Nodes are allocated and freed dynamically, so the size is not fixed at compile time.',
          difficulty: 'easy',
          source: 'Sheet bank',
        },
        {
          id: 'ds-c2-q19',
          type: 'tf',
          prompt: 'A linked list is a linear data structure.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Its nodes form a single sequence, with each node linked to the next, so it is linear.',
          difficulty: 'easy',
          source: 'Final exam 2023/2024',
        },
        {
          id: 'ds-c2-q20',
          type: 'mcq',
          prompt: 'In a singly linked list node, the second field is a:',
          options: ['Pointer to a character', 'Pointer to an integer', 'Pointer to a node', 'Pointer to a function'],
          answer: 2,
          explanation: 'The link field stores the address of the next node, so its type is a pointer to the node structure.',
          difficulty: 'easy',
          source: 'Midterm bank (Arabic sheet)',
        },
        {
          id: 'ds-c2-q21',
          type: 'tf',
          prompt: 'In a linked list, the order of the elements is determined by the order in which they were stored in memory.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Order comes from the links, not from physical placement. Nodes may be scattered anywhere in memory.',
          difficulty: 'medium',
          source: 'Final exam 2025/2026',
        },
        {
          id: 'ds-c2-q22',
          type: 'tf',
          prompt: 'To traverse a linked list, the program must use a pointer different from the head pointer, initialised to the first node.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'A separate traversal pointer walks the list so the head pointer is preserved for later operations.',
          difficulty: 'medium',
          source: 'Final exam 2025/2026',
        },
        {
          id: 'ds-c2-q23',
          type: 'mcq',
          prompt: 'A linear collection of data elements where the linear node is given by means of a pointer is called a:',
          options: ['Linked list', 'Node list', 'Primitive list', 'Unordered list'],
          answer: 0,
          explanation: 'A linked list links each node to the next through a pointer, giving a linear sequence without contiguous storage.',
          difficulty: 'easy',
          source: 'Midterm exam 2025/2026',
        },
        {
          id: 'ds-c2-q24',
          type: 'mcq',
          prompt: 'The pointer to the next node in a linked list is referred to as a:',
          options: ['list', 'stack', 'primitive list', 'link'],
          answer: 3,
          explanation: 'The link (or next pointer) stores the address of the following node.',
          difficulty: 'easy',
          source: 'Midterm exam 2025/2026',
        },
      ],
      flashcards: [
        { id: 'ds-c2-f1', front: 'What is a linked list?', back: 'A list of nodes whose order is determined by pointer links stored in each node, not by memory position.' },
        { id: 'ds-c2-f2', front: 'What does the last node of a singly linked list point to?', back: 'NULL, marking the end of the list.' },
        { id: 'ds-c2-f3', front: 'Array vs linked list: access time?', back: 'Array O(1) direct access; linked list O(n) because you must traverse from the head.' },
        { id: 'ds-c2-f4', front: 'Array vs linked list: insertion in the middle?', back: 'Array O(n) due to shifting; linked list O(1) if the position pointer is known.' },
        { id: 'ds-c2-f5', front: 'Steps to insert at the head?', back: 'newNode->next = head; head = newNode;' },
        { id: 'ds-c2-f6', front: 'Steps to delete the head?', back: 'Save head in temp; head = head->next; delete temp.' },
        { id: 'ds-c2-f7', front: 'Doubly vs singly linked list?', back: 'Doubly nodes have prev and next pointers, allowing backward traversal at the cost of extra memory.' },
        { id: 'ds-c2-f8', front: 'What is a circular linked list?', back: 'A list whose last node points back to the first node instead of NULL.' },
      ],
    },

    /* ============================================================
       CHAPTER 3 — Stacks and Queues
       ============================================================ */
    {
      id: 'c3',
      number: 3,
      title: 'Stacks and Queues',
      subtitle: 'LIFO, FIFO, implementations, applications and expressions',
      summary: `
# Stacks and Queues

## 1. Stack — LIFO

A **stack** is an ordered group of homogeneous items in which insertion and deletion happen **only at one end**, called the **top**.

- Principle: **Last-In, First-Out (LIFO)**.
- The most recently pushed element is the first one popped.

### Operations

| Operation | Meaning |
|---|---|
| **push(x)** | Add x at the top |
| **pop()** | Remove and return the top element |
| **peek() / top()** | Return the top element without removing it |
| **isEmpty()** | True when there are no elements |
| **isFull()** | True when a fixed-size stack has no room |
| **display()** | Print the stack from top to bottom |

### Array implementation

- top starts at **−1** (empty).
- push: increment top, then store the value. **Overflow** occurs when top == size − 1.
- pop: return the value, then decrement top. **Underflow** occurs when top == −1.
- peek: return stack[top] without changing top.

### Linked-list implementation

- The **top pointer** plays the role of head.
- push inserts at the head; pop removes the head.
- A linked stack is **dynamic and never becomes full** (except when memory runs out), so overflow does not apply.

## 2. Applications of stacks

1. **Function calls and recursion** — the system keeps return addresses, parameters and local variables on a call stack.
2. **Reversing a string** — push every character, then pop them; the order reverses.
3. **Evaluating arithmetic expressions** — converting and evaluating infix, prefix and postfix forms.
4. **Checking balanced parentheses** — push opening brackets, pop on closing brackets.
5. **Undo operations** in editors and **back** navigation in browsers.

## 3. Infix, prefix and postfix

| Notation | Form | Example |
|---|---|---|
| **Infix** | operand operator operand | A + B |
| **Prefix** | operator before operands | + A B |
| **Postfix** | operator after operands | A B + |

- Prefix and postfix need **no parentheses** and no precedence rules.
- To evaluate postfix with a stack: read left to right. Push operands. When an operator appears, **pop value1 then value2** and compute **value2 op value1** (order matters for − and /). Push the result.

## 4. Queue — FIFO

A **queue** is a linear structure **open at both ends**:

- Insertion (**enqueue**) happens at the **rear / back**.
- Deletion (**dequeue**) happens at the **front**.
- Principle: **First-In, First-Out (FIFO)**.

### Operations

| Operation | Meaning |
|---|---|
| **enqueue(x)** | Insert at the rear |
| **dequeue()** | Remove from the front |
| **peek() / front()** | Read the front element |
| **getRear()** | Read the rear element |
| **isEmpty() / isFull()** | Test the queue state |
| **clear()** | Remove all elements |

### Implementations

- **Array queue** — keep front and rear indices. Naive shifting makes dequeue O(n); a **circular queue** reuses freed slots and keeps both operations O(1).
- **Linked queue** — keep both front and rear pointers. enqueue at rear and dequeue at front are both O(1). When the last node is removed, set front = rear = NULL.

## 5. Applications of queues

1. **CPU and process scheduling** — ready processes wait in a queue.
2. **Printer spooling** — jobs are printed in arrival order.
3. **Breadth-First Search (BFS)** on graphs.
4. **Keyboard buffers** and I/O buffering.
5. **Simulation** of waiting lines.

## 6. Stack vs queue

| Feature | Stack | Queue |
|---|---|---|
| Order | LIFO | FIFO |
| Insert | top | rear |
| Delete | top | front |
| Ends used | one | two |
| Typical use | recursion, undo, expressions | scheduling, BFS, buffers |
`,
      keyTerms: [
        { term: 'Stack', definition: 'A LIFO structure where insertion and deletion happen only at the top.' },
        { term: 'Queue', definition: 'A FIFO structure where insertion happens at the rear and deletion at the front.' },
        { term: 'LIFO', definition: 'Last-In, First-Out — the last element added is the first removed.' },
        { term: 'FIFO', definition: 'First-In, First-Out — the first element added is the first removed.' },
        { term: 'Push', definition: 'Add an element to the top of a stack.' },
        { term: 'Pop', definition: 'Remove the top element of a stack.' },
        { term: 'Peek', definition: 'Read the top (or front) element without removing it.' },
        { term: 'Overflow', definition: 'Attempting to push into a full fixed-size stack.' },
        { term: 'Underflow', definition: 'Attempting to pop from an empty stack.' },
        { term: 'Enqueue', definition: 'Insert an element at the rear of a queue.' },
        { term: 'Dequeue', definition: 'Remove an element from the front of a queue.' },
        { term: 'Circular queue', definition: 'An array-based queue that wraps indices around to reuse freed slots.' },
        { term: 'Postfix', definition: 'An expression form with operators after their operands, requiring no parentheses.' },
      ],
      formulas: [
        { label: 'Empty stack', expr: 'top = −1' },
        { label: 'Full array stack', expr: 'top = size − 1' },
        { label: 'Postfix evaluation', expr: 'result = value2 op value1', note: 'Pop value1 first, then value2.' },
        { label: 'Queue operations (linked)', expr: 'enqueue O(1) · dequeue O(1)' },
      ],
      hintsAr: [
        { title: 'LIFO و FIFO', body: 'الـ Stack زي رصة أطباق: آخر طبق حطيته هو أول واحد هتشيله (LIFO). الـ Queue زي طابور العيش: أول واحد جه هو أول واحد هيخرج (FIFO).' },
        { title: 'Overflow و Underflow', body: 'Overflow = بتعمل push والستاك مليان. Underflow = بتعمل pop والستاك فاضي. في الـ linked stack مفيش overflow (إلا لو الميموري خلصت).' },
        { title: 'تقييم الـ postfix', body: 'أول ما تلاقي operator: اعمل pop مرتين. الأول اسمه value1 والتاني value2، واحسب value2 op value1. لو عكست الترتيب في الطرح أو القسمة الناتج هيبقى غلط.' },
        { title: 'الـ circular queue', body: 'في الـ array queue العادية ممكن الـ front يفضل يتقدم ونضيّع مساحة فاضية في الأول. الـ circular queue بيلف بالـ rear للبداية تاني باستخدام modulo، فبيستغل المصفوفة كلها.' },
      ],
      questions: [
        {
          id: 'ds-c3-q1',
          type: 'mcq',
          prompt: 'A stack follows which principle?',
          options: ['FIFO', 'LIFO', 'Priority order', 'Random order'],
          answer: 1,
          explanation: 'A stack is Last-In, First-Out: the most recently pushed element is popped first.',
          difficulty: 'easy',
          source: 'Lecture 4',
        },
        {
          id: 'ds-c3-q2',
          type: 'mcq',
          prompt: 'A queue follows which principle?',
          options: ['LIFO', 'FIFO', 'LILO', 'Tree order'],
          answer: 1,
          explanation: 'A queue is First-In, First-Out: elements leave in the same order they arrived.',
          difficulty: 'easy',
          source: 'Lecture 5',
        },
        {
          id: 'ds-c3-q3',
          type: 'mcq',
          prompt: 'In an array-based stack, the stack is full when:',
          options: ['top == 0', 'top == size − 1', 'top == −1', 'top == NULL'],
          answer: 1,
          explanation: 'With indices 0 to size − 1, top == size − 1 means the last slot is occupied, so the next push overflows.',
          difficulty: 'medium',
          source: 'Lecture 4',
        },
        {
          id: 'ds-c3-q4',
          type: 'mcq',
          prompt: 'Popping from an empty stack causes:',
          options: ['Overflow', 'Underflow', 'A segmentation fault in all cases', 'Nothing at all'],
          answer: 1,
          explanation: 'Underflow is the condition of trying to remove an element from an empty stack.',
          difficulty: 'easy',
          source: 'Lecture 4',
        },
        {
          id: 'ds-c3-q5',
          type: 'mcq',
          prompt: 'When a stack is implemented with a linked list, when does it become full?',
          options: [
            'When top == size − 1',
            'When top == NULL',
            'Never, except when memory is exhausted',
            'When the count reaches 100',
          ],
          answer: 2,
          explanation: 'A linked stack allocates nodes dynamically, so it has no fixed capacity. Only running out of memory can stop it.',
          difficulty: 'medium',
          source: 'Lecture 4',
          hintAr: 'الـ linked stack مش ليه size ثابت، فمفيش overflow بالمعنى التقليدي. بس لو الميموري خلصت، الـ new هيفشل.',
        },
        {
          id: 'ds-c3-q6',
          type: 'mcq',
          prompt: 'Which operation returns the top element without removing it?',
          options: ['pop()', 'push()', 'peek()', 'dequeue()'],
          answer: 2,
          explanation: 'peek() (also called top()) reads the top element and leaves the stack unchanged. pop() removes it.',
          difficulty: 'easy',
          source: 'Lecture 4',
        },
        {
          id: 'ds-c3-q7',
          type: 'mcq',
          prompt: 'Which application is a classic use of a stack?',
          options: [
            'Printer job scheduling',
            'Function calls and recursion',
            'Breadth-First Search',
            'Round-robin CPU scheduling',
          ],
          answer: 1,
          explanation: 'The call stack stores return addresses and local variables for function calls and recursion. The other options are queue applications.',
          difficulty: 'medium',
          source: 'Lecture 4',
        },
        {
          id: 'ds-c3-q8',
          type: 'mcq',
          prompt: 'Which notation eliminates the need for parentheses in arithmetic expressions?',
          options: ['Infix', 'Prefix and postfix', 'Standard notation', 'None of them'],
          answer: 1,
          explanation: 'Prefix and postfix encode the order of operations in the position of the operator, so parentheses and precedence rules are unnecessary.',
          difficulty: 'medium',
          source: 'Lecture 4',
        },
        {
          id: 'ds-c3-q9',
          type: 'mcq',
          prompt: 'What is the postfix form of the infix expression A + B?',
          options: ['+ A B', 'A B +', 'A + B', 'B A +'],
          answer: 1,
          explanation: 'In postfix the operator comes after both operands: A B +. + A B is prefix.',
          difficulty: 'easy',
          source: 'Lecture 4',
        },
        {
          id: 'ds-c3-q10',
          type: 'mcq',
          prompt: 'When evaluating the postfix expression 6 2 −, what is the result?',
          options: ['4', '−4', '8', '12'],
          answer: 0,
          explanation: 'Pop value1 = 2, then value2 = 6, and compute value2 − value1 = 6 − 2 = 4. Reversing the order would give −4, which is wrong.',
          difficulty: 'medium',
          source: 'Lecture 4',
          hintAr: 'في الـ postfix أول pop اسمه value1 والتاني value2، والحساب value2 op value1. يعني 6 − 2 مش 2 − 6.',
        },
        {
          id: 'ds-c3-q11',
          type: 'mcq',
          prompt: 'Insertion in a queue takes place at the:',
          options: ['Front', 'Rear / back', 'Top', 'Middle'],
          answer: 1,
          explanation: 'enqueue adds at the rear, while dequeue removes from the front.',
          difficulty: 'easy',
          source: 'Lecture 5',
        },
        {
          id: 'ds-c3-q12',
          type: 'mcq',
          prompt: 'The dequeue operation removes an element from the:',
          options: ['Rear', 'Front', 'Top', 'Any position'],
          answer: 1,
          explanation: 'A queue removes from the front, preserving FIFO order.',
          difficulty: 'easy',
          source: 'Lecture 5',
        },
        {
          id: 'ds-c3-q13',
          type: 'mcq',
          prompt: 'Why is a circular queue preferred over a simple array queue?',
          options: [
            'It sorts the elements automatically',
            'It reuses free slots at the beginning of the array',
            'It allows LIFO access',
            'It removes the need for a front pointer',
          ],
          answer: 1,
          explanation: 'Wrapping the rear index around with modulo lets the queue reuse space freed by dequeues, avoiding wasted capacity and unnecessary shifting.',
          difficulty: 'medium',
          source: 'Lecture 5',
        },
        {
          id: 'ds-c3-q14',
          type: 'mcq',
          prompt: 'In a linked queue with front and rear pointers, enqueue and dequeue are:',
          options: ['O(n) and O(n)', 'O(1) and O(1)', 'O(1) and O(n)', 'O(log n) and O(1)'],
          answer: 1,
          explanation: 'Enqueue attaches at rear, dequeue removes at front; both only update a couple of pointers.',
          difficulty: 'medium',
          source: 'Lecture 5',
        },
        {
          id: 'ds-c3-q15',
          type: 'mcq',
          prompt: 'Which algorithm uses a queue as its main data structure?',
          options: ['Depth-First Search', 'Breadth-First Search', 'Binary search', 'Quicksort'],
          answer: 1,
          explanation: 'BFS explores vertices level by level using a queue. DFS uses a stack (or recursion).',
          difficulty: 'medium',
          source: 'Lecture 8',
        },
        {
          id: 'ds-c3-q16',
          type: 'tf',
          prompt: 'In a stack, the first element inserted is the first element removed.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'A stack is LIFO: the last element inserted is the first removed. FIFO describes a queue.',
          difficulty: 'easy',
          source: 'Lecture 4',
        },
        {
          id: 'ds-c3-q17',
          type: 'tf',
          prompt: 'A linked-list implementation of a queue can become full when the array is full.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'A linked queue has no array and no fixed capacity; it only fails if memory allocation fails.',
          difficulty: 'medium',
          source: 'Lecture 5',
        },
        {
          id: 'ds-c3-q18',
          type: 'tf',
          prompt: 'The peek operation modifies the top of the stack.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'peek only reads the top value. pop is the operation that removes it and changes top.',
          difficulty: 'easy',
          source: 'Lecture 4',
        },
        {
          id: 'ds-c3-q19',
          type: 'mcq',
          prompt: 'In an empty array-based stack, top is usually initialised to:',
          options: ['0', '1', '−1', 'size'],
          answer: 2,
          explanation: 'top = −1 marks an empty stack. The first push stores at index 0 and sets top to 0.',
          difficulty: 'easy',
          source: 'Midterm bank',
        },
        {
          id: 'ds-c3-q20',
          type: 'mcq',
          prompt: 'A stack is used by the system to store:',
          options: ['Return addresses of function calls', 'Only images', 'Only strings', 'Internet addresses'],
          answer: 0,
          explanation: 'Each function call pushes a return address and its local frame; returning pops them in LIFO order.',
          difficulty: 'medium',
          source: 'Midterm bank',
        },
        {
          id: 'ds-c3-q21',
          type: 'mcq',
          prompt: 'In infix notation, the operator is placed:',
          options: ['Before the operands', 'After the operands', 'Between the operands', 'Nowhere'],
          answer: 2,
          explanation: 'Infix means the operator sits between its two operands, as in A + B. Prefix and postfix move it before or after.',
          difficulty: 'easy',
          source: 'Midterm bank',
        },
        {
          id: 'ds-c3-q22',
          type: 'mcq',
          prompt: 'In an empty linked-list queue, front and rear are:',
          options: ['Both NULL', 'front = 0 and rear = 1', 'Both 1', 'Both −1'],
          answer: 0,
          explanation: 'A linked queue is empty when both pointers are NULL. The −1 convention belongs to an array-based stack.',
          difficulty: 'medium',
          source: 'Midterm bank',
        },
        {
          id: 'ds-c3-q23',
          type: 'mcq',
          prompt: 'Disks piled one above another represent a:',
          options: ['Queue', 'Stack', 'Tree', 'Linked List'],
          answer: 1,
          explanation: 'You can only take the top disk, so the last disk placed is the first removed: LIFO, a stack.',
          difficulty: 'easy',
          source: 'Sheet bank',
        },
        {
          id: 'ds-c3-q24',
          type: 'mcq',
          prompt: 'If 10, 45, 13, 50 and 32 are pushed onto a stack in that order, one pop returns:',
          options: ['10', '45', '50', '32'],
          answer: 3,
          explanation: 'The last value pushed is 32, and a stack removes the most recently added item first.',
          difficulty: 'medium',
          source: 'Sheet bank',
        },
        {
          id: 'ds-c3-q25',
          type: 'mcq',
          prompt: 'In a stack, insertion and deletion take place at the:',
          options: ['Top', 'Bottom', 'Middle', 'None of these'],
          answer: 0,
          explanation: 'Both push and pop work at the top end only, which is what gives LIFO behaviour.',
          difficulty: 'easy',
          source: 'Final exam 2023/2024',
        },
        {
          id: 'ds-c3-q26',
          type: 'mcq',
          prompt: 'Which structure is best when data must be retrieved in reverse order?',
          options: ['Queue', 'Linked List', 'Stack', 'All of these'],
          answer: 2,
          explanation: 'A stack returns the most recent item first, which naturally reverses the insertion order.',
          difficulty: 'easy',
          source: 'Final exam 2023/2024',
        },
        {
          id: 'ds-c3-q27',
          type: 'mcq',
          prompt: 'The operation of processing each element of a list is called:',
          options: ['Traversal', 'Sorting', 'Inserting', 'Merging'],
          answer: 0,
          explanation: 'Traversal visits every element once, for example to print or search the list.',
          difficulty: 'easy',
          source: 'Final exam 2023/2024',
        },
        {
          id: 'ds-c3-q28',
          type: 'tf',
          prompt: 'Push removes an element from the stack.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Push adds an element at the top; pop removes it.',
          difficulty: 'easy',
          source: 'Midterm bank',
        },
        {
          id: 'ds-c3-q29',
          type: 'tf',
          prompt: 'A queue follows the LIFO principle.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'A queue is FIFO: the first element inserted is the first removed. LIFO describes a stack.',
          difficulty: 'easy',
          source: 'Midterm bank',
        },
        {
          id: 'ds-c3-q30',
          type: 'tf',
          prompt: 'A stack can be implemented using a linked list.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'A linked stack pushes and pops at the head, giving O(1) operations with no fixed capacity.',
          difficulty: 'easy',
          source: 'Midterm bank',
        },
        {
          id: 'ds-c3-q31',
          type: 'tf',
          prompt: 'In a linked-list queue, insertion and deletion both happen at the same end.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Enqueue inserts at the rear and dequeue removes from the front, so the two ends are different.',
          difficulty: 'medium',
          source: 'Midterm bank',
        },
        {
          id: 'ds-c3-q32',
          type: 'mcq',
          prompt: 'Which statement about stacks is NOT correct?',
          options: ['A linked list can be used to implement a stack', 'A stack is the FIFO data structure', 'The top of the stack holds the most recently pushed node', 'The last node at the bottom has a null link'],
          answer: 1,
          explanation: 'A stack is LIFO, not FIFO. The other three statements describe a linked-list stack correctly.',
          difficulty: 'medium',
          source: 'Midterm exam 2023/2024',
        },
        {
          id: 'ds-c3-q33',
          type: 'mcq',
          prompt: 'The process of adding an element to a stack is called:',
          options: ['Push', 'Pop', 'Evaluation', 'Create'],
          answer: 0,
          explanation: 'Push adds at the top; pop removes from the top.',
          difficulty: 'easy',
          source: 'Midterm exam 2023/2024',
        },
        {
          id: 'ds-c3-q34',
          type: 'mcq',
          prompt: 'What is the postfix form of the infix expression A + b*c + (d*e)?',
          options: ['A b + c * d e + *', 'A b c * + d e * +', 'A b c + * d e * +', 'A b c * d e * + +'],
          answer: 1,
          explanation: 'b*c becomes b c *, d*e becomes d e *, then the two sums are applied left to right: A b c * + d e * +.',
          difficulty: 'hard',
          source: 'Midterm exam 2023/2024',
        },
        {
          id: 'ds-c3-q35',
          type: 'tf',
          prompt: 'The middle elements of a stack can be accessed directly.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Only the top element is directly accessible. Reaching a middle element requires popping the elements above it.',
          difficulty: 'easy',
          source: 'Midterm exam 2023/2024',
        },
        {
          id: 'ds-c3-q36',
          type: 'tf',
          prompt: 'A stack is a linear data structure.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Elements form a single sequence with one top and one bottom, so a stack is linear.',
          difficulty: 'easy',
          source: 'Midterm exam 2023/2024',
        },
        {
          id: 'ds-c3-q37',
          type: 'mcq',
          prompt: 'What is the postfix form of (A + B) * (C*D − E) * F / G?',
          options: ['A B + C D * E − F G * * /', 'A B + C D * E − * F * G /', 'A B + C D E * − * F * G /', 'A B C D * E − + * F * G /'],
          answer: 1,
          explanation: 'A+B → AB+ and C*D−E → CD*E−. Multiplying gives AB+CD*E−*, then *F gives AB+CD*E−*F*, and /G gives AB+CD*E−*F*G/.',
          difficulty: 'hard',
          source: 'Midterm bank (Arabic sheet)',
        },
        {
          id: 'ds-c3-q38',
          type: 'mcq',
          prompt: 'Which data structure is needed to convert infix notation to postfix notation?',
          options: ['Stack', 'Queue', 'Tree', 'Graph'],
          answer: 0,
          explanation: 'The shunting-yard algorithm uses a stack to hold operators until their precedence allows output.',
          difficulty: 'medium',
          source: 'Midterm bank (Arabic sheet)',
        },
        {
          id: 'ds-c3-q39',
          type: 'tf',
          prompt: 'A stack is a data structure in which items are added and deleted from one end only.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Both push and pop operate at the top, so there is only one active end.',
          difficulty: 'easy',
          source: 'Midterm bank (Arabic sheet)',
        },
        {
          id: 'ds-c3-q40',
          type: 'tf',
          prompt: 'A stack can be implemented as an array or as a linked list.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'The array implementation is fixed-capacity; the linked implementation grows dynamically. Both preserve LIFO.',
          difficulty: 'easy',
          source: 'Midterm bank (Arabic sheet)',
        },
        {
          id: 'ds-c3-q41',
          type: 'mcq',
          prompt: 'If S is a stack and X is pushed onto it, what does Top(Push(S, X)) return?',
          options: ['X', 'S', 'Top', 'NULL'],
          answer: 0,
          explanation: 'Push makes X the new top, and Top reads the top element without removing it, so the result is X.',
          difficulty: 'medium',
          source: 'Midterm bank (Arabic sheet)',
        },
        {
          id: 'ds-c3-q42',
          type: 'mcq',
          prompt: 'The prefix form of the infix expression (p + q) * (r − t) is:',
          options: ['+ p q * r t', '* + p q − r t', '* + p q * r t', '* * + p q r t'],
          answer: 1,
          explanation: 'Convert each bracket to + p q and − r t, then place the multiplication operator first: * + p q − r t.',
          difficulty: 'hard',
          source: 'Final exam 2025/2026',
        },
        {
          id: 'ds-c3-q43',
          type: 'tf',
          prompt: 'A stack is a logical data structure.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'A stack describes behaviour (LIFO) rather than a physical layout, so it is a logical (abstract) data structure.',
          difficulty: 'easy',
          source: 'Final exam 2025/2026',
        },
        {
          id: 'ds-c3-q44',
          type: 'mcq',
          prompt: 'The data structure required to check whether an expression contains balanced parentheses is:',
          options: ['Stack', 'Queue', 'Array', 'Tree'],
          answer: 0,
          explanation: 'Push each opening bracket and pop on a closing bracket; the expression is balanced if every pop matches and the stack ends empty.',
          difficulty: 'medium',
          source: 'Midterm exam 2025/2026',
        },
        {
          id: 'ds-c3-q45',
          type: 'mcq',
          prompt: 'If A, B, C and D are placed in a stack and deleted one at a time, the order of removal is:',
          options: ['ABCD', 'DCBA', 'DCAB', 'ABDC'],
          answer: 1,
          explanation: 'A stack is LIFO, so D is removed first, then C, then B, then A.',
          difficulty: 'easy',
          source: 'Midterm exam 2025/2026',
        },
        {
          id: 'ds-c3-q46',
          type: 'tf',
          prompt: 'A stack is a First In First Out (FIFO) data structure.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'A stack is LIFO. FIFO describes a queue.',
          difficulty: 'easy',
          source: 'Midterm exam 2025/2026',
        },
      ],
      flashcards: [
        { id: 'ds-c3-f1', front: 'Stack principle?', back: 'LIFO — Last-In, First-Out. Insert and delete only at the top.' },
        { id: 'ds-c3-f2', front: 'Queue principle?', back: 'FIFO — First-In, First-Out. Insert at rear, delete at front.' },
        { id: 'ds-c3-f3', front: 'Array stack: empty and full conditions?', back: 'Empty when top = −1; full when top = size − 1.' },
        { id: 'ds-c3-f4', front: 'Overflow vs underflow?', back: 'Overflow: push into a full stack. Underflow: pop from an empty stack.' },
        { id: 'ds-c3-f5', front: 'Does a linked stack ever become full?', back: 'No fixed capacity — only when memory is exhausted.' },
        { id: 'ds-c3-f6', front: 'Three applications of stacks?', back: 'Function calls/recursion, reversing strings, evaluating expressions (also parentheses matching and undo).' },
        { id: 'ds-c3-f7', front: 'Infix, prefix, postfix for A + B?', back: 'Infix: A + B. Prefix: + A B. Postfix: A B +.' },
        { id: 'ds-c3-f8', front: 'Postfix evaluation rule for an operator?', back: 'Pop value1, pop value2, compute value2 op value1, push the result.' },
        { id: 'ds-c3-f9', front: 'Three applications of queues?', back: 'CPU scheduling, printer spooling, BFS (also I/O buffers and simulations).' },
        { id: 'ds-c3-f10', front: 'Why use a circular queue?', back: 'To reuse slots freed at the front and keep enqueue/dequeue O(1) without shifting.' },
      ],
    },

    /* ============================================================
       CHAPTER 4 — Trees and Binary Search Trees
       ============================================================ */
    {
      id: 'c4',
      number: 4,
      title: 'Trees and Binary Search Trees',
      subtitle: 'Terminology, traversals, BST operations and complexity',
      summary: `
# Trees and Binary Search Trees

## 1. Tree terminology

A **tree** is a **hierarchical** (non-linear) data structure that organises data elements, called **nodes**, by connecting them with links called **edges** (or branches).

| Term | Meaning |
|---|---|
| **Root** | The only node with no parent |
| **Parent / child** | A node directly above / below another node |
| **Sibling** | Nodes that share the same parent |
| **Leaf** | A node with no children |
| **Internal node** | A node with at least one child |
| **Subtree** | A node together with all of its descendants |
| **Height of a tree** | The length of the **longest path** from root to leaf (in edges) |
| **Depth of a node** | Number of edges from the root down to that node |
| **Degree of a node** | Number of children it has |

> A tree with **one node has height 0**. Height counts **edges**, not nodes.

## 2. General tree vs binary tree

| General tree | Binary tree |
|---|---|
| Any number of children per node | **At most 2** children per node |
| Can have multiple roots in some definitions | **Exactly one root** |
| No ordering requirement | Left and right children are distinct |

A binary tree node therefore has three fields: **left**, **data**, **right**.

Useful limits for a binary tree of height h:

- Maximum nodes at level l: **2^l**
- Maximum total nodes: **2^(h+1) − 1**
- Minimum height for n nodes: about **log2(n)**

## 3. Binary tree traversals

A traversal visits every node exactly once. The three depth-first orders differ only in **when the root is visited**:

| Traversal | Order | Memory aid |
|---|---|---|
| **Preorder** | Root → Left → Right | Root first |
| **Inorder** | Left → Root → Right | Root in the middle |
| **Postorder** | Left → Right → Root | Root last |

For the tree:

    a
   / \\
  b   c
 / \\   \\
d   e   f

- Preorder: **a b d e c f**
- Inorder: **d b e a c f**
- Postorder: **d e b f c a**

All three take **O(n)** time and O(h) stack space in recursion.

> **Key fact:** the inorder traversal of a **BST** visits the values in **sorted (ascending) order**.

## 4. Binary Search Tree (BST)

A **BST** is a binary tree with the ordering property:

- Every value in the **left subtree** is **smaller** than the node.
- Every value in the **right subtree** is **greater than or equal** to the node.
- The property holds for **every** node, not just the root.

### Why use a BST?

- Searching is guided: at each node you know which subtree can contain the key.
- Insertion and deletion are faster than in a sorted array or a linked list, on average.

### Operations

**Insert** — compare with the current node; go left if smaller, right otherwise; repeat until a NULL child is found, then attach the new node.

**Search** — same walk: smaller → left, greater → right, equal → found. If you reach NULL, the key is absent.

**Minimum** — follow **left** pointers until there is no left child.
**Maximum** — follow **right** pointers until there is no right child.

**Delete** — three cases:

1. **Leaf** — simply remove it (set the parent's link to NULL).
2. **One child** — replace the node with its only child.
3. **Two children** — replace the node's value with either the **maximum of its left subtree** (predecessor) or the **minimum of its right subtree** (successor), then delete that replacement node from the subtree. This preserves the BST property.

## 5. Complexity

| Operation | Average (balanced) | Worst (skewed) |
|---|---|---|
| Search | O(log n) | **O(n)** |
| Insert | O(log n) | O(n) |
| Delete | O(log n) | O(n) |
| Traversal | O(n) | O(n) |
| Min / Max | O(h) | O(n) |

A BST built from already-sorted input degenerates into a **linked list** (height n − 1), which is why balanced trees such as AVL and Red-Black trees exist.

## 6. Applications

- **Expression trees** — evaluate arithmetic expressions.
- **File systems** — folders and files form a tree.
- **Database indexes** — B-trees and B+ trees speed up lookups.
- **Decision trees**, syntax trees, and Huffman coding trees.
`,
      keyTerms: [
        { term: 'Root', definition: 'The top node of a tree; it has no parent.' },
        { term: 'Leaf', definition: 'A node with no children.' },
        { term: 'Height of a tree', definition: 'The number of edges on the longest path from the root to a leaf.' },
        { term: 'Degree', definition: 'The number of children of a node.' },
        { term: 'Binary tree', definition: 'A tree in which every node has at most two children, called left and right.' },
        { term: 'Preorder', definition: 'Traversal order: root, then left subtree, then right subtree.' },
        { term: 'Inorder', definition: 'Traversal order: left subtree, then root, then right subtree. On a BST it produces sorted output.' },
        { term: 'Postorder', definition: 'Traversal order: left subtree, then right subtree, then root.' },
        { term: 'BST', definition: 'A binary tree where left descendants are smaller than the node and right descendants are greater than or equal.' },
        { term: 'Skewed tree', definition: 'A tree that degenerates into a chain, giving O(n) search instead of O(log n).' },
      ],
      formulas: [
        { label: 'Max nodes at level l', expr: '2^l', note: 'Levels start at 0.' },
        { label: 'Max nodes in a binary tree of height h', expr: '2^(h+1) − 1' },
        { label: 'BST search (balanced)', expr: 'O(log n)' },
        { label: 'BST search (skewed)', expr: 'O(n)' },
      ],
      hintsAr: [
        { title: 'الترافيرسالز', body: 'افتكرها بالـ root فين: Preorder الـ root الأول، Inorder الـ root في النص، Postorder الـ root الآخر. وفي الـ BST الـ inorder بيطلع القيم مرتبة تصاعديًا — دي أشهر نقطة بيجي منها سؤال.' },
        { title: 'حذف node عندها طفلين', body: 'بدّلها بأكبر قيمة في الشجرة اليسرى (predecessor) أو أصغر قيمة في الشجرة اليمنى (successor)، وبعدين احذف الـ node اللي أخدت منها القيمة. كده ترتيب الـ BST بيفضل صح.' },
        { title: 'أفضل وأسوأ حالة', body: 'لو الشجرة متوازنة، البحث O(log n). لكن لو أدخلت القيم مرتبة (1,2,3,4...) الشجرة هتتحول لسلسلة، والبحث هيبقى O(n) — وده أسوأ case.' },
      ],
      questions: [
        {
          id: 'ds-c4-q1',
          type: 'mcq',
          prompt: 'A tree is best described as:',
          options: [
            'A linear data structure with one end',
            'A hierarchical data structure of nodes connected by edges',
            'A contiguous block of memory',
            'A FIFO structure',
          ],
          answer: 1,
          explanation: 'A tree organises nodes hierarchically with edges, making it a non-linear structure.',
          difficulty: 'easy',
          source: 'Lecture 6',
        },
        {
          id: 'ds-c4-q2',
          type: 'mcq',
          prompt: 'A node with no children is called a:',
          options: ['Root', 'Leaf', 'Internal node', 'Sibling'],
          answer: 1,
          explanation: 'A leaf has degree zero. The root is the top node, which may or may not be a leaf.',
          difficulty: 'easy',
          source: 'Lecture 6',
        },
        {
          id: 'ds-c4-q3',
          type: 'mcq',
          prompt: 'The height of a tree with a single node is:',
          options: ['0', '1', '2', 'Undefined'],
          answer: 0,
          explanation: 'Height is measured in edges. A single node has no edges on its longest path, so its height is 0.',
          difficulty: 'medium',
          source: 'Lecture 6',
          hintAr: 'الـ height بيتقاس بعدد الـ edges مش عدد الـ nodes. عشان كده الشجرة اللي فيها node واحدة height = 0.',
        },
        {
          id: 'ds-c4-q4',
          type: 'mcq',
          prompt: 'What is the maximum number of children a node can have in a binary tree?',
          options: ['1', '2', '3', 'Unlimited'],
          answer: 1,
          explanation: 'A binary tree allows at most two children per node: left and right.',
          difficulty: 'easy',
          source: 'Lecture 6',
        },
        {
          id: 'ds-c4-q5',
          type: 'mcq',
          prompt: 'Which traversal visits the root first?',
          options: ['Inorder', 'Preorder', 'Postorder', 'Level order'],
          answer: 1,
          explanation: 'Preorder is Root → Left → Right, so the root is visited before its subtrees.',
          difficulty: 'easy',
          source: 'Lecture 6',
        },
        {
          id: 'ds-c4-q6',
          type: 'mcq',
          prompt: 'Which traversal of a binary search tree produces the values in ascending order?',
          options: ['Preorder', 'Inorder', 'Postorder', 'Reverse preorder'],
          answer: 1,
          explanation: 'Inorder visits Left → Root → Right, which follows the BST ordering and yields sorted output.',
          difficulty: 'medium',
          source: 'Lecture 6',
        },
        {
          id: 'ds-c4-q7',
          type: 'mcq',
          prompt: 'In a BST, every value in the left subtree of a node is:',
          options: [
            'Greater than the node',
            'Smaller than the node',
            'Equal to the node',
            'Unrelated to the node',
          ],
          answer: 1,
          explanation: 'The BST property places smaller values on the left and greater-or-equal values on the right.',
          difficulty: 'easy',
          source: 'Lecture 6',
        },
        {
          id: 'ds-c4-q8',
          type: 'mcq',
          prompt: 'To find the minimum value in a BST, you should:',
          options: [
            'Follow right pointers to the end',
            'Follow left pointers to the end',
            'Visit the root only',
            'Use postorder traversal',
          ],
          answer: 1,
          explanation: 'The smallest value is the leftmost node. The maximum is the rightmost node.',
          difficulty: 'easy',
          source: 'Lecture 7',
        },
        {
          id: 'ds-c4-q9',
          type: 'mcq',
          prompt: 'A BST node has two children. Which replacement preserves the BST property?',
          options: [
            'Any random leaf',
            'The maximum of its left subtree or the minimum of its right subtree',
            'Its parent',
            'The root of the whole tree',
          ],
          answer: 1,
          explanation: 'The inorder predecessor (max of left) or successor (min of right) keeps all left values smaller and all right values larger.',
          difficulty: 'hard',
          source: 'Lecture 7',
          hintAr: 'لو الـ node عندها طفلين، مش تنفع تشيلها وخلاص. هات أكبر قيمة في الشمال أو أصغر قيمة في اليمين، حطها مكانها، وبعدين احذف الـ node الأصلية من الفرع.',
        },
        {
          id: 'ds-c4-q10',
          type: 'mcq',
          prompt: 'Deleting a leaf node in a BST requires:',
          options: [
            'Replacing it with its parent',
            'Setting the link from its parent to NULL',
            'Rebuilding the whole tree',
            'Rotating the tree',
          ],
          answer: 1,
          explanation: 'A leaf has no children, so the parent’s pointer to it is simply set to NULL.',
          difficulty: 'medium',
          source: 'Lecture 7',
        },
        {
          id: 'ds-c4-q11',
          type: 'mcq',
          prompt: 'The average time to search in a balanced BST with n nodes is:',
          options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
          answer: 1,
          explanation: 'Each comparison discards roughly half of the remaining tree, giving logarithmic height.',
          difficulty: 'medium',
          source: 'Lecture 7',
        },
        {
          id: 'ds-c4-q12',
          type: 'mcq',
          prompt: 'When does a BST search degrade to O(n)?',
          options: [
            'When the tree is perfectly balanced',
            'When the tree is skewed like a linked list',
            'When the tree has only one leaf',
            'When inorder traversal is used',
          ],
          answer: 1,
          explanation: 'A skewed tree (for example, built from sorted input) has height n − 1, so search may visit every node.',
          difficulty: 'medium',
          source: 'Lecture 7',
        },
        {
          id: 'ds-c4-q13',
          type: 'mcq',
          prompt: 'What is the maximum number of nodes in a binary tree of height 2?',
          options: ['3', '5', '7', '8'],
          answer: 2,
          explanation: 'Using 2^(h+1) − 1 with h = 2 gives 2³ − 1 = 7 nodes.',
          difficulty: 'hard',
          source: 'Lecture 6',
        },
        {
          id: 'ds-c4-q14',
          type: 'mcq',
          prompt: 'Which of these is NOT a typical application of trees?',
          options: [
            'File system directories',
            'Expression evaluation',
            'Database indexing',
            'Printer job spooling',
          ],
          answer: 3,
          explanation: 'Printer spooling is a queue (FIFO) application. Trees model hierarchies, expressions and indexes.',
          difficulty: 'medium',
          source: 'Lecture 6',
        },
        {
          id: 'ds-c4-q15',
          type: 'tf',
          prompt: 'In a BST, the right child of a node may contain a value equal to the node.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'The usual convention is left < node and right ≥ node, so duplicates go to the right (or are rejected, depending on the implementation).',
          difficulty: 'medium',
          source: 'Lecture 6',
        },
        {
          id: 'ds-c4-q16',
          type: 'tf',
          prompt: 'Postorder traversal visits the root before its children.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Postorder is Left → Right → Root, so the root is visited last.',
          difficulty: 'easy',
          source: 'Lecture 6',
        },
        {
          id: 'ds-c4-q17',
          type: 'tf',
          prompt: 'The height of a skewed BST built from sorted values is n − 1.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Each new value becomes the next right child, forming a chain of n nodes and n − 1 edges.',
          difficulty: 'hard',
          source: 'Lecture 7',
        },
        {
          id: 'ds-c4-q18',
          type: 'mcq',
          prompt: 'A binary tree is a tree in which:',
          options: ['Every node must have two children', 'Every node must have at least two children', 'No node can have more than two children', 'All of these'],
          answer: 2,
          explanation: 'Binary means at most two children per node; a node may have 0, 1 or 2 children.',
          difficulty: 'easy',
          source: 'Sheet bank',
        },
        {
          id: 'ds-c4-q19',
          type: 'mcq',
          prompt: 'Nodes at the same level that share the same parent are called:',
          options: ['Cousins', 'Siblings', 'Ancestors', 'Descendants'],
          answer: 1,
          explanation: 'Children of the same parent are siblings. Cousins share a grandparent but not a parent.',
          difficulty: 'easy',
          source: 'Sheet bank',
        },
        {
          id: 'ds-c4-q20',
          type: 'mcq',
          prompt: 'The degree of a terminal (leaf) node is:',
          options: ['1', '2', '0', '3'],
          answer: 2,
          explanation: 'Degree is the number of children. A leaf has no children, so its degree is 0.',
          difficulty: 'easy',
          source: 'Sheet bank',
        },
        {
          id: 'ds-c4-q21',
          type: 'tf',
          prompt: 'A tree with ROOT = NULL is called an empty tree.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'If there is no root, the tree contains no nodes and is empty.',
          difficulty: 'easy',
          source: 'Final exam 2023/2024',
        },
        {
          id: 'ds-c4-q22',
          type: 'mcq',
          prompt: "A node's parent, its parent's parent, and so on up to the root are called its:",
          options: ['Leaf nodes', 'Interior nodes', 'Descendants', 'Ancestors'],
          answer: 3,
          explanation: 'Ancestors lie on the path from the node up to the root. Descendants lie below the node.',
          difficulty: 'easy',
          source: 'Final exam 2025/2026',
        },
        {
          id: 'ds-c4-q23',
          type: 'mcq',
          prompt: 'The number of edges from a node to the deepest leaf is called the ___ of the tree.',
          options: ['Height', 'Depth', 'Length', 'Width'],
          answer: 0,
          explanation: 'Height is measured downward from a node to its deepest leaf. Depth is measured upward from the root to the node.',
          difficulty: 'medium',
          source: 'Final exam 2025/2026',
        },
        {
          id: 'ds-c4-q24',
          type: 'tf',
          prompt: 'The line that connects a parent to its child is called an edge.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Tree edges are the links between parent and child nodes; a path is a sequence of edges.',
          difficulty: 'easy',
          source: 'Final exam 2025/2026',
        },
        {
          id: 'ds-c4-q25',
          type: 'tf',
          prompt: "A descendant node is a node's children, its children's children, and so on down to the leaves.",
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Every node reachable by following child links downward is a descendant of the starting node.',
          difficulty: 'easy',
          source: 'Final exam 2025/2026',
        },
      ],
      flashcards: [
        { id: 'ds-c4-f1', front: 'Define a tree.', back: 'A hierarchical data structure of nodes connected by edges, with one root and no cycles.' },
        { id: 'ds-c4-f2', front: 'Height of a single-node tree?', back: '0, because height counts edges on the longest root-to-leaf path.' },
        { id: 'ds-c4-f3', front: 'Preorder, inorder, postorder?', back: 'Pre: Root-Left-Right. In: Left-Root-Right. Post: Left-Right-Root.' },
        { id: 'ds-c4-f4', front: 'Which traversal of a BST gives sorted values?', back: 'Inorder (Left → Root → Right).' },
        { id: 'ds-c4-f5', front: 'BST ordering property?', back: 'Left subtree values < node ≤ right subtree values, for every node.' },
        { id: 'ds-c4-f6', front: 'How do you find the minimum and maximum in a BST?', back: 'Minimum: follow left pointers to the end. Maximum: follow right pointers to the end.' },
        { id: 'ds-c4-f7', front: 'Three cases of BST deletion?', back: 'Leaf: remove it. One child: replace with the child. Two children: replace with inorder predecessor or successor, then delete that node.' },
        { id: 'ds-c4-f8', front: 'BST search: average vs worst?', back: 'Average O(log n) when balanced; worst O(n) when skewed.' },
        { id: 'ds-c4-f9', front: 'Max nodes in a binary tree of height h?', back: '2^(h+1) − 1.' },
        { id: 'ds-c4-f10', front: 'Why are balanced trees used?', back: 'To guarantee O(log n) height and avoid the O(n) degeneration of a skewed BST.' },
      ],
    },

    /* ============================================================
       CHAPTER 5 — Graphs
       ============================================================ */
    {
      id: 'c5',
      number: 5,
      title: 'Graphs',
      subtitle: 'Representations, DFS, BFS and spanning trees',
      summary: `
# Graphs

## 1. Definition and vocabulary

A **graph** G = (V, E) is a pair where:

- **V** is a finite non-empty set of **vertices** (nodes).
- **E** is a set of **edges** (links), each connecting two vertices.

| Term | Meaning |
|---|---|
| **Directed graph (digraph)** | Edges are ordered pairs (u → v); direction matters |
| **Undirected graph** | Edges are unordered pairs {u, v}; direction does not matter |
| **Weighted graph** | Each edge carries a value (cost, distance, time) |
| **Path** | A sequence of vertices where each consecutive pair is an edge |
| **Path length** | The **number of edges** on the path (N − 1 for N vertices) |
| **Cycle** | A path that starts and ends at the same vertex |
| **Connected graph** | There is a path between every pair of vertices |
| **Degree** | Number of edges incident to a vertex (in a digraph: in-degree and out-degree) |
| **Adjacent** | Two vertices joined by an edge |

**Maximum number of edges**

- Undirected simple graph: **n(n − 1) / 2**
- Directed simple graph: **n(n − 1)**

## 2. Graph representations

### Adjacency matrix

A **V × V** 2D array. Entry A[u][v] = 1 if there is an edge from u to v, otherwise 0. For weighted graphs, store the weight instead of 1, using a sentinel (∞) for missing edges.

| Strength | Weakness |
|---|---|
| Edge existence check is **O(1)** | Uses **O(V²)** memory even for sparse graphs |
| Simple to implement | Iterating neighbours costs O(V) per vertex |
| Undirected matrix is **symmetric** | Wasteful when E is much smaller than V² |

### Adjacency list

An **array of linked lists**: index i holds the list of vertices adjacent to vertex i.

| Strength | Weakness |
|---|---|
| Uses **O(V + E)** memory | Edge existence check is O(degree) |
| Efficient for **sparse** graphs | Slightly more complex to implement |
| Iterating neighbours is fast | Needs extra pointer storage |

### Incidence matrix

A **V × E** matrix: rows are vertices, columns are edges. Entries are:

- **1** — the vertex is the edge's source / outgoing end
- **−1** — the vertex is the edge's target / incoming end
- **0** — the vertex is not incident to that edge

A graph with 4 vertices and 6 edges uses a 4 × 6 matrix.

## 3. Graph traversal

Traversal visits every vertex exactly once **without getting stuck in a loop**, so a **visited** marker is essential.

### Depth-First Search (DFS)

- Goes as **deep as possible** before backtracking.
- Uses a **stack** (explicit or the recursion stack).
- Produces a **spanning tree** as its final result.
- Stack size is at most the number of vertices.

Algorithm:

1. Choose a start vertex, mark it visited, push it.
2. Visit an unvisited neighbour of the top vertex and push it.
3. Repeat until the top has no unvisited neighbours.
4. **Backtrack** by popping, and continue.
5. Stop when the stack is empty.

### Breadth-First Search (BFS)

- Explores **level by level**: all neighbours first, then their neighbours.
- Uses a **queue**.
- Finds the **shortest path in an unweighted graph** (minimum number of edges).

Algorithm:

1. Mark the start vertex visited and enqueue it.
2. Dequeue a vertex, visit it, and enqueue all its unvisited neighbours.
3. Repeat until the queue is empty.

### Complexity

| Representation | Time |
|---|---|
| Adjacency list | **O(V + E)** |
| Adjacency matrix | **O(V²)** |

Both DFS and BFS take O(V) extra space for the visited array (plus the stack/queue).

## 4. Applications

- **Maps and navigation** — shortest routes, road networks.
- **Social networks** — friends, followers, recommendations.
- **Web crawling** — pages are vertices, links are edges.
- **Networking** — routing and connectivity.
- **Compilers** — dependency graphs and control-flow graphs.
- **Scheduling** — task dependency ordering (topological sort on a DAG).

> A **tree** is a special connected graph with no cycles. A **spanning tree** of a graph is a tree that includes every vertex and the minimum set of edges needed to keep it connected.
`,
      keyTerms: [
        { term: 'Graph', definition: 'A pair G = (V, E) of vertices and edges connecting them.' },
        { term: 'Directed graph', definition: 'A graph whose edges are ordered pairs, so each edge has a direction.' },
        { term: 'Weighted graph', definition: 'A graph whose edges carry values such as cost or distance.' },
        { term: 'Adjacency matrix', definition: 'A V × V array where A[u][v] indicates an edge from u to v.' },
        { term: 'Adjacency list', definition: 'An array of lists where each vertex stores its neighbours; space O(V + E).' },
        { term: 'Incidence matrix', definition: 'A V × E matrix relating vertices to edges with entries 0, 1 and −1.' },
        { term: 'DFS', definition: 'Depth-First Search — explores as deep as possible using a stack, producing a spanning tree.' },
        { term: 'BFS', definition: 'Breadth-First Search — explores level by level using a queue; finds shortest paths in unweighted graphs.' },
        { term: 'Spanning tree', definition: 'A tree that connects all vertices of a graph using a subset of its edges and no cycles.' },
        { term: 'Degree', definition: 'The number of edges incident to a vertex.' },
      ],
      formulas: [
        { label: 'Max edges (undirected)', expr: 'n(n − 1) / 2' },
        { label: 'Max edges (directed)', expr: 'n(n − 1)' },
        { label: 'Adjacency matrix space', expr: 'O(V²)' },
        { label: 'Adjacency list space', expr: 'O(V + E)' },
        { label: 'DFS / BFS time (list)', expr: 'O(V + E)' },
      ],
      hintsAr: [
        { title: 'Matrix ولا List؟', body: 'لو الجراف كثيف (edges كتير) الـ adjacency matrix مناسبة وسريعة في اختبار وجود edge. لو sparse (edges قليلة) الـ adjacency list أفضل بكتير في الميموري لأنها O(V+E) بدل O(V²).' },
        { title: 'DFS و BFS', body: 'DFS = stack وبيغور لآخر عمق وبعدين يرجع (backtracking). BFS = queue وبيزور level by level. لو عايز أقصر path في graph من غير أوزان، استخدم BFS.' },
        { title: 'طول الـ path', body: 'طول الـ path = عدد الـ edges مش عدد الـ vertices. مسار فيه N vertices طوله N − 1.' },
      ],
      questions: [
        {
          id: 'ds-c5-q1',
          type: 'mcq',
          prompt: 'A graph G = (V, E) consists of:',
          options: [
            'A set of vertices and a set of edges',
            'A set of arrays and a set of pointers',
            'A root and a set of leaves',
            'A front and a rear',
          ],
          answer: 0,
          explanation: 'V is the set of vertices (nodes) and E is the set of edges (links) between them.',
          difficulty: 'easy',
          source: 'Lecture 8',
        },
        {
          id: 'ds-c5-q2',
          type: 'mcq',
          prompt: 'A graph whose edges are ordered pairs is called:',
          options: ['Undirected', 'Directed', 'Weighted', 'Complete'],
          answer: 1,
          explanation: 'Ordered pairs (u, v) give each edge a direction, so the graph is directed (a digraph).',
          difficulty: 'easy',
          source: 'Lecture 8',
        },
        {
          id: 'ds-c5-q3',
          type: 'mcq',
          prompt: 'The length of a path with N vertices is:',
          options: ['N', 'N − 1', 'N + 1', 'N²'],
          answer: 1,
          explanation: 'Path length counts edges. A path through N vertices has N − 1 edges.',
          difficulty: 'medium',
          source: 'Lecture 8',
        },
        {
          id: 'ds-c5-q4',
          type: 'mcq',
          prompt: 'An adjacency matrix for a graph with V vertices uses how much space?',
          options: ['O(V)', 'O(V + E)', 'O(V²)', 'O(E²)'],
          answer: 2,
          explanation: 'The matrix has V rows and V columns, regardless of how many edges exist.',
          difficulty: 'medium',
          source: 'Lecture 8',
        },
        {
          id: 'ds-c5-q5',
          type: 'mcq',
          prompt: 'Which representation is most memory-efficient for a sparse graph?',
          options: ['Adjacency matrix', 'Adjacency list', 'Incidence matrix', '2D array of weights'],
          answer: 1,
          explanation: 'An adjacency list stores only existing edges, using O(V + E) space, while a matrix always uses O(V²).',
          difficulty: 'medium',
          source: 'Lecture 8',
          hintAr: 'الـ sparse graph فيه edges قليلة. الـ adjacency list بيخزن الـ edges الموجودة بس، عكس الـ matrix اللي بتحجز V×V حتى لو معظمها أصفار.',
        },
        {
          id: 'ds-c5-q6',
          type: 'mcq',
          prompt: 'In an incidence matrix, the entry −1 means:',
          options: [
            'The vertex is not connected to the edge',
            'The vertex is the incoming end of a directed edge',
            'The edge has negative weight',
            'The graph is undirected',
          ],
          answer: 1,
          explanation: 'In an incidence matrix: 1 marks the outgoing/source end, −1 the incoming/target end, and 0 means no incidence.',
          difficulty: 'hard',
          source: 'Lecture 8',
        },
        {
          id: 'ds-c5-q7',
          type: 'mcq',
          prompt: 'DFS uses which data structure?',
          options: ['Queue', 'Stack', 'Priority queue', 'Hash table'],
          answer: 1,
          explanation: 'DFS goes deep and backtracks, which is stack behaviour (explicit stack or recursion).',
          difficulty: 'easy',
          source: 'Lecture 8',
        },
        {
          id: 'ds-c5-q8',
          type: 'mcq',
          prompt: 'BFS uses which data structure?',
          options: ['Stack', 'Queue', 'Tree', 'Matrix'],
          answer: 1,
          explanation: 'BFS processes vertices level by level in arrival order, which is FIFO — a queue.',
          difficulty: 'easy',
          source: 'Lecture 8',
        },
        {
          id: 'ds-c5-q9',
          type: 'mcq',
          prompt: 'Which traversal finds the shortest path (fewest edges) in an unweighted graph?',
          options: ['DFS', 'BFS', 'Preorder', 'Postorder'],
          answer: 1,
          explanation: 'BFS explores level by level, so the first time it reaches a vertex is via a path with the minimum number of edges.',
          difficulty: 'medium',
          source: 'Lecture 8',
        },
        {
          id: 'ds-c5-q10',
          type: 'mcq',
          prompt: 'DFS traversal of a graph produces as its final result:',
          options: ['A sorted array', 'A spanning tree', 'A shortest path tree', 'An adjacency matrix'],
          answer: 1,
          explanation: 'The edges used by DFS form a spanning tree of the visited component, with unused edges removed.',
          difficulty: 'medium',
          source: 'Lecture 8',
        },
        {
          id: 'ds-c5-q11',
          type: 'mcq',
          prompt: 'The time complexity of DFS on a graph stored as an adjacency list is:',
          options: ['O(V)', 'O(E)', 'O(V + E)', 'O(V²)'],
          answer: 2,
          explanation: 'Every vertex is visited once and every edge is examined, giving O(V + E). With a matrix it becomes O(V²).',
          difficulty: 'medium',
          source: 'Lecture 8',
        },
        {
          id: 'ds-c5-q12',
          type: 'mcq',
          prompt: 'For an undirected simple graph with n vertices, the maximum number of edges is:',
          options: ['n', 'n − 1', 'n(n − 1) / 2', 'n(n − 1)'],
          answer: 2,
          explanation: 'Every pair of vertices can be connected once; there are n(n − 1)/2 unordered pairs. For a directed graph it is n(n − 1).',
          difficulty: 'hard',
          source: 'Lecture 8',
        },
        {
          id: 'ds-c5-q13',
          type: 'mcq',
          prompt: 'In an undirected graph, the adjacency matrix is:',
          options: ['Always diagonal', 'Symmetric', 'Upper triangular only', 'A single row'],
          answer: 1,
          explanation: 'If u is adjacent to v, then v is adjacent to u, so A[u][v] = A[v][u].',
          difficulty: 'medium',
          source: 'Lecture 8',
        },
        {
          id: 'ds-c5-q14',
          type: 'mcq',
          prompt: 'A tree is a special graph that is:',
          options: [
            'Connected and acyclic',
            'Disconnected and cyclic',
            'Always directed',
            'Always complete',
          ],
          answer: 0,
          explanation: 'A tree is connected and contains no cycles. A spanning tree connects all vertices of a graph with no cycles.',
          difficulty: 'medium',
          source: 'Lecture 8',
        },
        {
          id: 'ds-c5-q15',
          type: 'tf',
          prompt: 'BFS can find the shortest path in an unweighted graph.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'BFS visits vertices in increasing order of edge count, so the first path found to a vertex is a shortest one.',
          difficulty: 'medium',
          source: 'Lecture 8',
        },
        {
          id: 'ds-c5-q16',
          type: 'tf',
          prompt: 'An adjacency list always uses more memory than an adjacency matrix.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'For sparse graphs the list uses O(V + E), far less than the matrix’s O(V²). The matrix can be better only for very dense graphs.',
          difficulty: 'medium',
          source: 'Lecture 8',
        },
        {
          id: 'ds-c5-q17',
          type: 'tf',
          prompt: 'A visited array is unnecessary when traversing a graph because graphs never contain cycles.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Graphs can contain cycles. Without a visited marker, DFS or BFS could loop forever.',
          difficulty: 'easy',
          source: 'Lecture 8',
        },
        {
          id: 'ds-c5-q18',
          type: 'mcq',
          prompt: 'Which data structure is used to represent complex relationships between nodes?',
          options: ['Trees', 'Linked List', 'Stacks', 'Graphs'],
          answer: 3,
          explanation: 'A graph allows any node to connect to any other node, so it models arbitrary many-to-many relationships.',
          difficulty: 'easy',
          source: 'Final exam 2023/2024',
        },
        {
          id: 'ds-c5-q19',
          type: 'tf',
          prompt: 'Trees and graphs are linear data structures.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Both are non-linear: elements can have multiple successors rather than forming one sequence.',
          difficulty: 'easy',
          source: 'Final exam 2023/2024',
        },
        {
          id: 'ds-c5-q20',
          type: 'tf',
          prompt: 'In a non-linear data structure, all elements cannot always be traversed in a single run.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'A non-linear structure may need several passes or a traversal algorithm such as DFS or BFS to reach every element.',
          difficulty: 'medium',
          source: 'Final exam 2023/2024',
        },
      ],
      flashcards: [
        { id: 'ds-c5-f1', front: 'Define a graph.', back: 'G = (V, E): a set of vertices V and a set of edges E connecting them.' },
        { id: 'ds-c5-f2', front: 'Directed vs undirected graph?', back: 'Directed edges are ordered pairs with direction; undirected edges are unordered pairs.' },
        { id: 'ds-c5-f3', front: 'Path length?', back: 'The number of edges on the path. N vertices → N − 1 edges.' },
        { id: 'ds-c5-f4', front: 'Adjacency matrix: space and edge lookup?', back: 'O(V²) space; O(1) edge existence check.' },
        { id: 'ds-c5-f5', front: 'Adjacency list: space and best use?', back: 'O(V + E) space; best for sparse graphs.' },
        { id: 'ds-c5-f6', front: 'Incidence matrix entries?', back: '1 = outgoing/source, −1 = incoming/target, 0 = not incident. Size V × E.' },
        { id: 'ds-c5-f7', front: 'DFS: data structure and result?', back: 'Stack (or recursion); produces a spanning tree.' },
        { id: 'ds-c5-f8', front: 'BFS: data structure and strength?', back: 'Queue; finds shortest paths in unweighted graphs and explores level by level.' },
        { id: 'ds-c5-f9', front: 'DFS/BFS complexity with an adjacency list?', back: 'O(V + E) time, O(V) extra space. With a matrix it is O(V²).' },
        { id: 'ds-c5-f10', front: 'Max edges in an undirected simple graph?', back: 'n(n − 1) / 2. For a directed graph: n(n − 1).' },
      ],
    },
  ],
}
