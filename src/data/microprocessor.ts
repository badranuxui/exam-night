import type { Subject } from '../types'

export const microprocessor: Subject = {
  id: 'microprocessor',
  name: 'Microprocessor & Assembly',
  nameAr: 'المعالجات الدقيقة والأسمبلي',
  code: 'MP',
  tagline: '8086 architecture, addressing modes and assembly instructions.',
  taglineAr: 'معمارية 8086 وأنماط العنونة وتعليمات الأسمبلي.',
  description:
    'The 8086 from the ground up: number systems, registers and segmentation, addressing modes, data movement, arithmetic, logic, flags and control flow — with worked examples and an address calculator.',
  descriptionAr:
    'معالج 8086 من الصفر: أنظمة الأرقام والمسجلات والـ segmentation وأنماط العنونة ونقل البيانات والحساب والمنطق والـ flags والتحكم في مسار البرنامج — مع أمثلة محلولة وحاسبة للعناوين.',
  color: '#b42342',
  soft: '#fdecef',
  icon: 'cpu',
  status: 'ready',
  chapters: [
    /* ============================================================
       CHAPTER 1 — Number Systems and Data Representation
       ============================================================ */
    {
      id: 'c1',
      number: 1,
      title: 'Number Systems and Data Representation',
      subtitle: 'Binary, hex, signed numbers and two’s complement',
      summary: `
# Number Systems and Data Representation

## 1. Positional number systems

| System | Base | Digits |
|---|---|---|
| Binary | 2 | 0, 1 |
| Octal | 8 | 0–7 |
| Decimal | 10 | 0–9 |
| Hexadecimal | 16 | 0–9, A–F |

Each position has a weight that is a power of the base. For example:

    1011₂ = 1×8 + 0×4 + 1×2 + 1×1 = 11₁₀

**Binary ↔ hex** is easy because one hex digit = exactly **4 bits**:

    1010 1111₂ = AF₁₆
    D6₁₆ = 1101 0110₂

## 2. Unsigned integers

An n-bit unsigned number ranges from **0 to 2ⁿ − 1**.

- 8-bit: 0 … 255
- 16-bit: 0 … 65,535

## 3. Signed integers

Three common representations:

**Sign–magnitude** — the leftmost bit is the sign (0 = +, 1 = −), the rest is the magnitude.
Problems: two zeros (+0 and −0) and awkward arithmetic.

**One’s complement** — invert every bit of the positive number.
Problems: still two zeros.

**Two’s complement** — invert every bit and add 1. This is what the 8086 uses.

- Positive numbers: same as unsigned.
- Negative numbers: two’s complement of the positive value.
- Range for n bits: **−2^(n−1) to 2^(n−1) − 1**.
  - 8-bit: −128 … 127
  - 16-bit: −32,768 … 32,767
- There is **only one zero**.

**Example:** represent −52 in 8 bits.

    52 = 0011 0100
    invert → 1100 1011
    add 1  → 1100 1100 = CCH

**Converting back:** if the sign bit is 1, invert and add 1 to get the magnitude.

## 4. Range and overflow

- Unsigned 8-bit: 0 … 255. Adding 200 + 100 = 300 does not fit → **carry out** and the stored result wraps to 44.
- Signed 8-bit: −128 … 127. Adding 100 + 50 = 150 does not fit → **signed overflow** (OF = 1).
- Overflow occurs when the true result is outside the representable range.
- For signed addition, overflow happens when two operands of the **same sign** produce a result of the **opposite sign**.

## 5. BCD

**Binary-Coded Decimal** stores each decimal digit in 4 bits.

    25₁₀ → 0010 0101 = 25H (BCD)
    17₁₀ → 0001 0111 = 17H (BCD)

BCD addition must correct each nibble that exceeds 9 by adding 6 (the DAA instruction on the 8086).

## 6. Useful conversions in the exam

- Hex → binary: expand each hex digit to 4 bits.
- Binary → hex: group bits in fours from the **right**.
- Decimal → hex: divide repeatedly by 16 and read remainders upward.
- Two’s complement negation: invert all bits and add 1.
`,
      keyTerms: [
        { term: 'Bit', definition: 'A single binary digit, 0 or 1.' },
        { term: 'Nibble', definition: 'Four bits, exactly one hexadecimal digit.' },
        { term: 'Byte', definition: 'Eight bits.' },
        { term: 'Word', definition: 'Sixteen bits in the 8086.' },
        { term: 'Two’s complement', definition: 'The signed representation used by the 8086: invert all bits and add 1 to negate.' },
        { term: 'Sign bit', definition: 'The most significant bit, which indicates the sign in signed representations.' },
        { term: 'Overflow', definition: 'A result that is outside the range representable in the given number of bits.' },
        { term: 'BCD', definition: 'Binary-Coded Decimal: each decimal digit stored in four bits.' },
      ],
      formulas: [
        { label: 'Unsigned range (n bits)', expr: '0 … 2ⁿ − 1' },
        { label: 'Signed range (n bits)', expr: '−2^(n−1) … 2^(n−1) − 1' },
        { label: 'Two’s complement negation', expr: 'invert bits, then add 1' },
        { label: 'Hex digit', expr: '4 bits' },
      ],
      hintsAr: [
        { title: 'الثنائي والهيكس', body: 'كل رقم hex = 4 bits بالظبط. عشان تحول من binary لـ hex، قسّم البتات مجموعات رباعية من اليمين. ولو الناتج ناقص صفر، كمّل من الشمال.' },
        { title: 'Two’s complement', body: 'عشان تلاقي السالب: اعكس كل البتات وضيف 1. مثال: 52 = 0011 0100، اعكس = 1100 1011، ضيف 1 = 1100 1100 = CC. ومدى 8-bit من -128 لـ 127.' },
        { title: 'Overflow', body: 'لو جمعت رقمين موجبين وطلع الناتج سالب (أو العكس)، يبقى فيه signed overflow. ده غير الـ carry العادي في الأرقام غير الموقعة.' },
      ],
      questions: [
        {
          id: 'mp-c1-q1',
          type: 'mcq',
          prompt: 'The hexadecimal number 2A is equal to which decimal value?',
          options: ['32', '42', '52', '26'],
          answer: 1,
          explanation: '2A = 2×16 + 10 = 32 + 10 = 42.',
          difficulty: 'easy',
          source: 'Chapter 0',
        },
        {
          id: 'mp-c1-q2',
          type: 'mcq',
          prompt: 'The binary number 1101 0110 is equal to which hexadecimal value?',
          options: ['D6', 'B6', 'E6', 'C6'],
          answer: 0,
          explanation: '1101 = D and 0110 = 6, so the value is D6.',
          difficulty: 'easy',
          source: 'Chapter 0',
        },
        {
          id: 'mp-c1-q3',
          type: 'mcq',
          prompt: 'What is the 8-bit two’s complement representation of −52?',
          options: ['B4H', 'CBH', 'CCH', 'D4H'],
          answer: 2,
          explanation: '52 = 0011 0100. Invert → 1100 1011, add 1 → 1100 1100 = CCH.',
          difficulty: 'medium',
          source: 'Chapter 0',
        },
        {
          id: 'mp-c1-q4',
          type: 'mcq',
          prompt: 'The range of signed 8-bit integers is:',
          options: ['0 to 255', '−127 to 127', '−128 to 127', '−128 to 128'],
          answer: 2,
          explanation: 'For n = 8, the range is −2⁷ to 2⁷ − 1 = −128 to 127.',
          difficulty: 'easy',
          source: 'Chapter 0',
        },
        {
          id: 'mp-c1-q5',
          type: 'mcq',
          prompt: 'The byte FFH represents which signed value?',
          options: ['−1', '−127', '255', '−255'],
          answer: 0,
          explanation: 'FFH is all ones. As a signed two’s complement number it is −1; as unsigned it is 255.',
          difficulty: 'medium',
          source: 'Chapter 0',
        },
        {
          id: 'mp-c1-q6',
          type: 'mcq',
          prompt: 'The byte 80H represents which signed value?',
          options: ['0', '−128', '128', '−127'],
          answer: 1,
          explanation: '80H = 1000 0000, the smallest signed 8-bit value, −128.',
          difficulty: 'medium',
          source: 'Chapter 0',
        },
        {
          id: 'mp-c1-q7',
          type: 'mcq',
          prompt: 'What is BEEFH + 1111H?',
          options: ['CFFFH', 'D000H', 'D010H', 'C000H'],
          answer: 1,
          explanation: 'BEEF + 1111 = D000 in hexadecimal.',
          difficulty: 'medium',
          source: 'Chapter 0',
        },
        {
          id: 'mp-c1-q8',
          type: 'mcq',
          prompt: 'What is 1000H − 0001H?',
          options: ['0FFFH', '0EEEH', '1001H', 'FFFFH'],
          answer: 0,
          explanation: '1000 − 1 = 0FFF in hexadecimal.',
          difficulty: 'easy',
          source: 'Chapter 0',
        },
        {
          id: 'mp-c1-q9',
          type: 'mcq',
          prompt: 'Adding the BCD values 25H and 17H gives:',
          options: ['3CH', '42H', '32H', '4CH'],
          answer: 1,
          explanation: 'In BCD, 25 + 17 = 42 decimal, so the BCD result is 42H (with a decimal adjust after the binary add).',
          difficulty: 'medium',
          source: 'Chapter 0',
        },
        {
          id: 'mp-c1-q10',
          type: 'mcq',
          prompt: 'One hexadecimal digit corresponds to how many bits?',
          options: ['2', '3', '4', '8'],
          answer: 2,
          explanation: '16 = 2⁴, so one hex digit encodes exactly four bits (one nibble).',
          difficulty: 'easy',
          source: 'Chapter 0',
        },
        {
          id: 'mp-c1-q11',
          type: 'mcq',
          prompt: 'Signed overflow occurs when:',
          options: [
            'Any carry is produced',
            'Two operands of the same sign produce a result of the opposite sign',
            'The result is zero',
            'The operands have opposite signs',
          ],
          answer: 1,
          explanation: 'Same-sign operands giving an opposite-sign result is the classic signed overflow condition (OF = 1).',
          difficulty: 'medium',
          source: 'Chapter 0',
        },
        {
          id: 'mp-c1-q12',
          type: 'tf',
          prompt: 'Two’s complement has only one representation of zero.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Unlike sign–magnitude and one’s complement, two’s complement has a single zero.',
          difficulty: 'easy',
          source: 'Chapter 0',
        },
        {
          id: 'mp-c1-q13',
          type: 'tf',
          prompt: 'The byte F0H represents 240 as an unsigned number and −16 as a signed number.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Unsigned: 240. Signed: 240 − 256 = −16.',
          difficulty: 'medium',
          source: 'Chapter 0',
        },
        {
          id: 'mp-c1-q14',
          type: 'mcq',
          prompt: 'To convert an uppercase ASCII letter to its lowercase equivalent, what must be added to its code?',
          options: ['10H', '20H', '30H', '40H'],
          answer: 1,
          explanation: 'In ASCII, A = 41H and a = 61H, so the difference is 20H. Adding 20H sets bit 5, which switches uppercase to lowercase.',
          difficulty: 'easy',
          source: 'Final MCQ bank (105 questions)',
          hintAr: 'الفرق بين A و a في ASCII هو 20H بالظبط، فبتضيف 20H لتحويل الحرف الكبير لصغير.',
        },
        {
          id: 'mp-c1-q15',
          type: 'mcq',
          prompt: 'What is 451254E5H − 16C1F21BH?',
          options: ['2E5062CAH', '2F5062CAH', '2E5162CAH', '3E5062CAH'],
          answer: 0,
          explanation: 'Subtract digit by digit with borrow: 451254E5H − 16C1F21BH = 2E5062CAH. The result fits in 32 bits, so no final borrow is needed.',
          difficulty: 'hard',
          source: 'Final MCQ bank (105 questions)',
        },
      ],
      flashcards: [
        { id: 'mp-c1-f1', front: 'How many bits in a nibble, byte and word?', back: 'Nibble 4, byte 8, word 16.' },
        { id: 'mp-c1-f2', front: 'Unsigned 8-bit range?', back: '0 to 255.' },
        { id: 'mp-c1-f3', front: 'Signed 8-bit range?', back: '−128 to 127.' },
        { id: 'mp-c1-f4', front: 'How do you negate a number in two’s complement?', back: 'Invert all bits and add 1.' },
        { id: 'mp-c1-f5', front: 'Hex to binary conversion?', back: 'Expand each hex digit into exactly 4 bits.' },
        { id: 'mp-c1-f6', front: 'What is BCD?', back: 'Binary-Coded Decimal: each decimal digit stored in 4 bits.' },
        { id: 'mp-c1-f7', front: 'When does signed overflow occur?', back: 'When same-sign operands produce an opposite-sign result.' },
        { id: 'mp-c1-f8', front: 'Value of FFH as signed and unsigned?', back: 'Signed −1; unsigned 255.' },
      ],
    },

    /* ============================================================
       CHAPTER 2 — 8086 Architecture and Memory
       ============================================================ */
    {
      id: 'c2',
      number: 2,
      title: '8086 Architecture and Memory',
      subtitle: 'Registers, segmentation, physical addresses and the bus interface',
      summary: `
# 8086 Architecture and Memory

## 1. Overview

The Intel 8086 is a **16-bit microprocessor**:

- **16-bit** internal registers and data bus.
- **20-bit** address bus → it can address **2²⁰ = 1 MB** of memory.
- Address space: 00000H to FFFFFH.
- It uses **segmented memory** to reach 1 MB with 16-bit registers.

## 2. Register set

**General-purpose registers (16-bit, splittable into 8-bit halves)**

| Register | Halves | Typical use |
|---|---|---|
| AX | AH, AL | Accumulator; arithmetic, I/O, MUL/DIV |
| BX | BH, BL | Base register; often a memory pointer |
| CX | CH, CL | Counter; loop and shift counts |
| DX | DH, DL | Data; high word in MUL/DIV, port number |

**Pointer and index registers (16-bit)**

- **SP** — stack pointer (offset into the stack segment).
- **BP** — base pointer (accesses the stack frame).
- **SI** — source index (string operations).
- **DI** — destination index (string operations).

**Segment registers (16-bit)**

- **CS** — code segment (with IP).
- **DS** — data segment (default for data).
- **SS** — stack segment (with SP and BP).
- **ES** — extra segment (often with DI).

**Special registers**

- **IP** — instruction pointer: the offset of the next instruction, used with CS.
- **FLAGS** — status and control bits.

## 3. Flags

| Flag | Meaning |
|---|---|
| **CF** | Carry — unsigned overflow / borrow |
| **PF** | Parity — even number of 1 bits in the low byte |
| **AF** | Auxiliary carry — carry from bit 3 to bit 4 (BCD) |
| **ZF** | Zero — result is zero |
| **SF** | Sign — result is negative (MSB = 1) |
| **OF** | Overflow — signed overflow |
| **IF** | Interrupt enable |
| **DF** | Direction (string operations) |
| **TF** | Trap (single-step debugging) |

## 4. Memory segmentation

Memory is divided into **segments** of up to **64 KB**. A location is identified by a pair:

    segment : offset

- The segment register holds the **base** of the segment (a paragraph address).
- The offset is the distance from the start of the segment (0 to FFFFH).
- Each segment starts on a **paragraph boundary** (a multiple of 16 bytes).

**Physical address formula**

    Physical address = (segment × 10H) + offset

Equivalently: shift the segment left by 4 bits, then add the offset. The result is a 20-bit address.

**Example:** CS = 1234H, IP = 0010H

    1234H × 10H = 12340H
    12340H + 0010H = 12350H

## 5. Default segment associations

| Memory access | Default segment | Offset register |
|---|---|---|
| Instruction fetch | CS | IP |
| Stack (push/pop) | SS | SP |
| Stack frame | SS | BP |
| Data | DS | BX, SI, DI |
| String destination | ES | DI |

A **segment override prefix** can change the default segment for one instruction.

## 6. Bus interface unit and execution unit

The 8086 splits work between two units that run in parallel:

- **BIU (Bus Interface Unit)** — fetches instructions, reads/writes memory and I/O, and maintains the **instruction queue** (6 bytes).
- **EU (Execution Unit)** — decodes and executes instructions, performs arithmetic and logic, and updates flags.

This overlap is a simple form of **pipelining**, which improves throughput.

## 7. The stack

- The stack is in the **stack segment (SS)** and grows **downward** (toward lower addresses).
- **SP** points to the top of the stack.
- **PUSH** decrements SP by 2 and stores a word.
- **POP** loads a word and increments SP by 2.
- The stack is used for **procedure calls**, **interrupts** and temporary storage.
`,
      keyTerms: [
        { term: '8086', definition: 'A 16-bit Intel microprocessor with 16-bit registers and a 20-bit address bus.' },
        { term: 'Segment register', definition: 'One of CS, DS, SS, ES, holding the base address of a 64 KB segment.' },
        { term: 'Offset', definition: 'The distance of a location from the start of its segment (0 to FFFFH).' },
        { term: 'Physical address', definition: 'The 20-bit address computed as segment × 10H + offset.' },
        { term: 'IP', definition: 'Instruction pointer: the offset of the next instruction, paired with CS.' },
        { term: 'FLAGS', definition: 'The status and control register containing CF, PF, AF, ZF, SF, OF, IF, DF and TF.' },
        { term: 'BIU', definition: 'Bus Interface Unit — fetches instructions and handles memory/I/O transfers.' },
        { term: 'EU', definition: 'Execution Unit — decodes and executes instructions and updates flags.' },
        { term: 'Instruction queue', definition: 'A 6-byte buffer that lets the BIU prefetch instructions while the EU executes.' },
        { term: 'Paragraph', definition: 'A 16-byte block; segment bases are multiples of 16.' },
      ],
      formulas: [
        { label: 'Physical address', expr: 'segment × 10H + offset' },
        { label: 'Addressable memory', expr: '2²⁰ = 1 MB (00000H–FFFFFH)' },
        { label: 'Segment size', expr: '64 KB (offset 0000H–FFFFH)' },
        { label: 'PUSH / POP stack step', expr: 'SP ± 2' },
      ],
      hintsAr: [
        { title: 'العنوان الفيزيائي', body: 'القانون: physical = segment × 10H + offset. يعني بتزحزح الـ segment خانة hex واحدة لليسار (تضرب في 16) وتجمع الـ offset. مثال: 1234:0010 = 12340 + 0010 = 12350H.' },
        { title: 'الريجسترات', body: 'AX/BX/CX/DX عامة، وكل واحد لينا نصفين (AH/AL). SP و BP و SI و DI pointers/index. الأربعة segment هما CS و DS و SS و ES. و IP مع CS بيحددوا التعليمة الجاية.' },
        { title: 'الستاك', body: 'الستاك في SS وبينمو لتحت. PUSH بينقص SP بمقدار 2 ويحط الكلمة، و POP بيقرأ ويزود SP بمقدار 2. لو نسيت الاتجاه هتغلط في حسابات العناوين.' },
      ],
      questions: [
        {
          id: 'mp-c2-q1',
          type: 'mcq',
          prompt: 'The 8086 has an address bus of 20 bits. How much memory can it address?',
          options: ['64 KB', '640 KB', '1 MB', '16 MB'],
          answer: 2,
          explanation: '2²⁰ bytes = 1,048,576 bytes = 1 MB, from 00000H to FFFFFH.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'mp-c2-q2',
          type: 'mcq',
          prompt: 'The data bus and internal registers of the 8086 are:',
          options: ['8-bit', '16-bit', '20-bit', '32-bit'],
          answer: 1,
          explanation: 'The 8086 is a 16-bit microprocessor, although its address bus is 20 bits.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'mp-c2-q3',
          type: 'mcq',
          prompt: 'The physical address is computed as:',
          options: [
            'segment + offset',
            'segment × 10H + offset',
            'offset × 10H + segment',
            'segment × offset',
          ],
          answer: 1,
          explanation: 'The segment is shifted left by 4 bits (multiplied by 10H) and the offset is added, giving a 20-bit address.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'mp-c2-q4',
          type: 'mcq',
          prompt: 'If CS = 1234H and IP = 0010H, the physical address of the next instruction is:',
          options: ['12350H', '1234H', '12440H', '0010H'],
          answer: 0,
          explanation: '1234H × 10H = 12340H; 12340H + 0010H = 12350H.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'mp-c2-q5',
          type: 'mcq',
          prompt: 'If SS = 2000H and SP = 0100H, the top of the stack is at:',
          options: ['20100H', '20010H', '21000H', '02010H'],
          answer: 0,
          explanation: '2000H × 10H = 20000H; + 0100H = 20100H.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'mp-c2-q6',
          type: 'mcq',
          prompt: 'Which register holds the offset of the next instruction to execute?',
          options: ['SP', 'IP', 'BP', 'SI'],
          answer: 1,
          explanation: 'IP (instruction pointer) is paired with CS to form the address of the next instruction.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'mp-c2-q7',
          type: 'mcq',
          prompt: 'The BP register is normally used with which segment?',
          options: ['CS', 'DS', 'SS', 'ES'],
          answer: 2,
          explanation: 'BP accesses the stack frame, so its default segment is SS.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'mp-c2-q8',
          type: 'mcq',
          prompt: 'The BX register is normally used with which segment?',
          options: ['CS', 'DS', 'SS', 'ES'],
          answer: 1,
          explanation: 'BX is a data pointer by default, paired with DS.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'mp-c2-q9',
          type: 'mcq',
          prompt: 'Which register is split into AH and AL?',
          options: ['BX', 'CX', 'DX', 'AX'],
          answer: 3,
          explanation: 'AX = AH (high byte) + AL (low byte). BX, CX and DX split into BH/BL, CH/CL and DH/DL.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'mp-c2-q10',
          type: 'mcq',
          prompt: 'The ZF flag is set when:',
          options: ['The result is negative', 'The result is zero', 'A carry occurs', 'An interrupt occurs'],
          answer: 1,
          explanation: 'ZF (zero flag) = 1 when the result of an operation is zero.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'mp-c2-q11',
          type: 'mcq',
          prompt: 'The BIU is responsible for:',
          options: [
            'Executing arithmetic instructions',
            'Fetching instructions and transferring data to/from memory',
            'Decoding instructions only',
            'Storing flags',
          ],
          answer: 1,
          explanation: 'The Bus Interface Unit handles the address/data buses and prefetches instructions into the queue.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'mp-c2-q12',
          type: 'mcq',
          prompt: 'The maximum size of one segment in the 8086 is:',
          options: ['1 KB', '16 KB', '64 KB', '1 MB'],
          answer: 2,
          explanation: 'A 16-bit offset spans 0000H–FFFFH, which is 64 KB.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'mp-c2-q13',
          type: 'tf',
          prompt: 'The 8086 can address 1 MB of memory using 16-bit registers.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Segmentation combines a 16-bit segment base with a 16-bit offset to form a 20-bit physical address.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'mp-c2-q14',
          type: 'tf',
          prompt: 'The stack in the 8086 grows toward higher memory addresses.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'The stack grows downward: PUSH decrements SP before storing.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'mp-c2-q15',
          type: 'mcq',
          prompt: 'Which flag indicates an unsigned carry or borrow?',
          options: ['ZF', 'SF', 'CF', 'OF'],
          answer: 2,
          explanation: 'CF (Carry Flag) records the carry out of the most significant bit in addition and the borrow in subtraction for unsigned arithmetic. OF is used for signed overflow.',
          difficulty: 'easy',
          source: 'Final MCQ bank (105 questions)',
          hintAr: 'CF للحساب unsigned (carry/borrow)، أما OF فللـ signed overflow.',
        },
        {
          id: 'mp-c2-q16',
          type: 'mcq',
          prompt: 'Which register is commonly used as a source index for indirect addressing?',
          options: ['AX', 'BX', 'SI', 'IP'],
          answer: 2,
          explanation: 'SI (Source Index) is the conventional source index, usually paired with DS. DI (Destination Index) is the destination index, and IP holds the instruction offset.',
          difficulty: 'medium',
          source: 'Final MCQ bank (105 questions)',
          hintAr: 'SI = Source Index، وDI = Destination Index. الاتنين بيستخدموا في الـ indirect addressing.',
        },
      ],
      flashcards: [
        { id: 'mp-c2-f1', front: '8086 address bus and memory size?', back: '20-bit address bus, 1 MB of memory (00000H–FFFFFH).' },
        { id: 'mp-c2-f2', front: 'Physical address formula?', back: 'segment × 10H + offset.' },
        { id: 'mp-c2-f3', front: 'Four segment registers?', back: 'CS (code), DS (data), SS (stack), ES (extra).' },
        { id: 'mp-c2-f4', front: 'Default segment for IP, SP, BP and BX?', back: 'IP → CS; SP/BP → SS; BX → DS.' },
        { id: 'mp-c2-f5', front: 'What do CF, ZF, SF and OF mean?', back: 'Carry, Zero, Sign, Overflow.' },
        { id: 'mp-c2-f6', front: 'BIU vs EU?', back: 'BIU fetches instructions and moves data; EU decodes/executes and updates flags.' },
        { id: 'mp-c2-f7', front: 'How does the stack grow and what does PUSH do?', back: 'It grows downward; PUSH decrements SP by 2 and stores a word.' },
        { id: 'mp-c2-f8', front: 'Maximum segment size?', back: '64 KB, because the offset is 16 bits.' },
      ],
    },

    /* ============================================================
       CHAPTER 3 — Assembly Fundamentals and Addressing Modes
       ============================================================ */
    {
      id: 'c3',
      number: 3,
      title: 'Assembly Fundamentals and Addressing Modes',
      subtitle: 'Instructions, operands, MOV rules, directives and the stack',
      summary: `
# Assembly Fundamentals and Addressing Modes

## 1. Assembly instructions

An assembly instruction has a **mnemonic** (the operation) and zero or more **operands**:

    MOV AX, BX
    ADD AL, 5
    INC CX

- **MOV destination, source** — destination receives the source.
- The destination is usually a register or memory; the source can be a register, memory, or immediate value.
- The two operands must be the **same size** (8-bit with 8-bit, 16-bit with 16-bit).

## 2. MOV rules

Valid:

    MOV AX, BX          register to register
    MOV AL, 5           immediate to register
    MOV AX, [BX]        memory to register
    MOV [BX], AX        register to memory
    MOV AX, 1234H       immediate to register

Invalid:

    MOV [BX], [SI]      memory to memory is not allowed
    MOV AL, 1234H       size mismatch (8-bit vs 16-bit)
    MOV CS, AX          CS cannot be loaded directly with MOV

To move memory to memory, use a register as an intermediate.

## 3. Addressing modes

| Mode | Example | Meaning |
|---|---|---|
| **Register** | MOV AX, BX | Operand is in a register |
| **Immediate** | MOV AX, 1234H | Constant encoded in the instruction |
| **Direct** | MOV AX, [1234H] | Memory at offset 1234H |
| **Register indirect** | MOV AX, [BX] | Memory at the address in BX |
| **Based** | MOV AX, [BX+10] | BX plus a displacement |
| **Indexed** | MOV AX, [SI+10] | SI (or DI) plus a displacement |
| **Based-indexed** | MOV AX, [BX+SI+10] | Base + index + displacement |
| **Implied** | INC AX | Operand is implicit |

Legal base/index registers for memory operands: **BX, BP, SI, DI** (BX/BP are bases, SI/DI are indexes). SP can be used only in specific stack operations.

## 4. Directives and data definition

Directives are instructions to the **assembler**, not the CPU.

| Directive | Meaning |
|---|---|
| **DB** | Define byte(s) |
| **DW** | Define word(s) |
| **DD** | Define doubleword |
| **EQU** | Define a constant |
| **SEGMENT / ENDS** | Start/end a segment |
| **ASSUME** | Tell the assembler which segment register matches which segment |
| **END** | End of the source file |

Example:

    DATA SEGMENT
        num  DB 10
        arr  DW 100, 200, 300
    DATA ENDS

## 5. The stack and PUSH/POP

- The stack is in **SS**, addressed by **SP**.
- It grows **downward**.
- **PUSH source**: SP = SP − 2, then the word is stored at SS:SP.
- **POP destination**: the word at SS:SP is loaded, then SP = SP + 2.
- Only **16-bit** values are pushed/popped in the 8086 (a byte is not allowed directly).
- The stack is **LIFO** and is used for procedure calls, interrupts and temporary saving.

Example:

    MOV AX, 1234H
    PUSH AX        ; SP decreases by 2
    POP BX         ; BX = 1234H, SP increases by 2

## 6. Procedures and interrupts

- **CALL** pushes the return address (IP, and CS for far calls) and jumps to a procedure.
- **RET** pops the return address and returns.
- **INT n** triggers a software interrupt; the CPU pushes FLAGS, CS and IP, then jumps to the interrupt vector.
- **IRET** returns from an interrupt and restores FLAGS.

## 7. Program structure

A minimal 8086 program:

    ASSUME CS:CODE, DS:DATA
    DATA SEGMENT
        msg DB 'Hello$'
    DATA ENDS

    CODE SEGMENT
    START:
        MOV AX, DATA
        MOV DS, AX
        MOV AH, 09H
        LEA DX, msg
        INT 21H
        MOV AH, 4CH
        INT 21H
    CODE ENDS
    END START

The segment registers cannot be loaded with an immediate value directly; load a general register first, then move it into DS.
`,
      keyTerms: [
        { term: 'Mnemonic', definition: 'The symbolic name of an instruction, such as MOV, ADD or JMP.' },
        { term: 'Operand', definition: 'A value or location an instruction acts on.' },
        { term: 'Addressing mode', definition: 'The way an instruction specifies where its operand is located.' },
        { term: 'Immediate operand', definition: 'A constant encoded directly in the instruction.' },
        { term: 'Direct addressing', definition: 'The operand address is given explicitly, e.g. [1234H].' },
        { term: 'Register indirect', definition: 'The operand address is held in a register, e.g. [BX].' },
        { term: 'Based-indexed', definition: 'An address formed from a base register, an index register and a displacement.' },
        { term: 'Directive', definition: 'An assembler instruction that does not generate machine code, such as DB or DW.' },
        { term: 'DB / DW', definition: 'Define byte / define word in the data segment.' },
        { term: 'PUSH / POP', definition: 'Save a word on the stack / restore a word from the stack.' },
      ],
      formulas: [
        { label: 'MOV rule', expr: 'destination, source — same size, not memory-to-memory' },
        { label: 'PUSH', expr: 'SP = SP − 2, then store' },
        { label: 'POP', expr: 'load, then SP = SP + 2' },
        { label: 'Based-indexed address', expr: 'base + index + displacement' },
      ],
      hintsAr: [
        { title: 'قواعد MOV', body: 'ممنوع تنقل من memory لـ memory مباشرة. لازم تعدي بريجستر. ولازم الحجمين يكونوا متساويين: 8-bit مع 8-bit أو 16-bit مع 16-bit. وكمان ممنوع تحمّل CS مباشرة بـ MOV.' },
        { title: 'أنماط العنونة', body: 'المباشر [1234H]، غير المباشر بالريجستر [BX]، والمؤشر [SI+10]، والمركب [BX+SI+10]. الريجسترات المسموحة في العنوان: BX و BP و SI و DI.' },
        { title: 'الستاك', body: 'PUSH بينقص SP بـ 2 الأول وبعدين يخزن. POP بيقرأ الأول وبعدين يزود SP بـ 2. الـ 8086 بيدفع كلمات 16-bit بس، مش بايتات.' },
      ],
      questions: [
        {
          id: 'mp-c3-q1',
          type: 'mcq',
          prompt: 'Which of the following MOV instructions is valid?',
          options: ['MOV [BX], [SI]', 'MOV AL, 1234H', 'MOV AX, BX', 'MOV CS, AX'],
          answer: 2,
          explanation: 'Register-to-register MOV AX, BX is valid. Memory-to-memory is forbidden, AL cannot hold a 16-bit immediate, and CS cannot be loaded directly.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'mp-c3-q2',
          type: 'mcq',
          prompt: 'Why is MOV [BX], [SI] invalid?',
          options: [
            'BX cannot be used as a pointer',
            'Memory-to-memory moves are not allowed',
            'SI is not a register',
            'The operands have different sizes',
          ],
          answer: 1,
          explanation: 'The 8086 cannot move directly from one memory location to another; a register must be used in between.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'mp-c3-q3',
          type: 'mcq',
          prompt: 'MOV AX, 1234H uses which addressing mode for the source?',
          options: ['Register', 'Immediate', 'Direct', 'Register indirect'],
          answer: 1,
          explanation: '1234H is a constant encoded in the instruction, so it is immediate addressing.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'mp-c3-q4',
          type: 'mcq',
          prompt: 'MOV AX, [BX] uses which addressing mode?',
          options: ['Immediate', 'Direct', 'Register indirect', 'Indexed'],
          answer: 2,
          explanation: 'The address of the operand is held in BX, which is register indirect addressing.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'mp-c3-q5',
          type: 'mcq',
          prompt: 'MOV AX, [BX+SI+10] uses which addressing mode?',
          options: ['Based', 'Indexed', 'Based-indexed with displacement', 'Immediate'],
          answer: 2,
          explanation: 'It combines a base (BX), an index (SI) and a displacement (10).',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'mp-c3-q6',
          type: 'mcq',
          prompt: 'MOV AX, [1234H] uses which addressing mode?',
          options: ['Direct', 'Immediate', 'Register', 'Register indirect'],
          answer: 0,
          explanation: 'The memory offset is given explicitly in the instruction, so it is direct addressing.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'mp-c3-q7',
          type: 'mcq',
          prompt: 'Which registers may be used as a base or index inside a memory operand?',
          options: ['AX, BX, CX, DX', 'BX, BP, SI, DI', 'CS, DS, SS, ES', 'SP, IP, FLAGS, AX'],
          answer: 1,
          explanation: 'The 8086 allows BX, BP, SI and DI in memory address calculations (BX/BP as base, SI/DI as index).',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'mp-c3-q8',
          type: 'mcq',
          prompt: 'What does PUSH AX do to the stack pointer?',
          options: ['SP = SP + 2', 'SP = SP − 2', 'SP = SP + 1', 'SP does not change'],
          answer: 1,
          explanation: 'The stack grows downward, so PUSH decrements SP by 2 before storing the word.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'mp-c3-q9',
          type: 'mcq',
          prompt: 'What does POP BX do to the stack pointer?',
          options: ['SP = SP − 2', 'SP = SP + 2', 'SP = SP × 2', 'SP is unchanged'],
          answer: 1,
          explanation: 'POP reads the word at SS:SP and then increments SP by 2.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'mp-c3-q10',
          type: 'mcq',
          prompt: 'Which directive defines a 16-bit word in the data segment?',
          options: ['DB', 'DW', 'DD', 'EQU'],
          answer: 1,
          explanation: 'DW (define word) reserves 16 bits; DB reserves 8 bits and DD 32 bits.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'mp-c3-q11',
          type: 'mcq',
          prompt: 'Why must a segment register be loaded through a general register?',
          options: [
            'Segment registers are read-only',
            'MOV cannot load a segment register with an immediate value',
            'General registers are faster',
            'Segment registers are 8-bit',
          ],
          answer: 1,
          explanation: 'An immediate cannot be moved directly into DS, ES or SS; the usual sequence is MOV AX, DATA then MOV DS, AX.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'mp-c3-q12',
          type: 'mcq',
          prompt: 'The instruction CALL is used to:',
          options: [
            'Jump without saving a return address',
            'Call a procedure and push the return address',
            'Return from a procedure',
            'Trigger a hardware reset',
          ],
          answer: 1,
          explanation: 'CALL pushes the return address (IP, and CS for far calls) before transferring control.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'mp-c3-q13',
          type: 'tf',
          prompt: 'The 8086 allows a direct memory-to-memory MOV instruction.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Memory-to-memory moves are not allowed; a register must be used as an intermediate.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'mp-c3-q14',
          type: 'tf',
          prompt: 'DB and DW are CPU instructions that execute at run time.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'DB and DW are assembler directives that reserve and initialise storage; they do not execute.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
      ],
      flashcards: [
        { id: 'mp-c3-f1', front: 'Three rules for a valid MOV?', back: 'Same operand size, not memory-to-memory, and CS cannot be loaded directly.' },
        { id: 'mp-c3-f2', front: 'Immediate vs direct addressing?', back: 'Immediate: constant in the instruction. Direct: explicit memory offset like [1234H].' },
        { id: 'mp-c3-f3', front: 'Register indirect example?', back: 'MOV AX, [BX] — the address is in BX.' },
        { id: 'mp-c3-f4', front: 'Based-indexed example?', back: 'MOV AX, [BX+SI+10] — base + index + displacement.' },
        { id: 'mp-c3-f5', front: 'Legal base/index registers?', back: 'BX, BP, SI, DI.' },
        { id: 'mp-c3-f6', front: 'What does PUSH do?', back: 'SP = SP − 2, then store the word at SS:SP.' },
        { id: 'mp-c3-f7', front: 'What does POP do?', back: 'Load the word at SS:SP, then SP = SP + 2.' },
        { id: 'mp-c3-f8', front: 'DB vs DW?', back: 'DB defines bytes (8 bits); DW defines words (16 bits).' },
      ],
    },

    /* ============================================================
       CHAPTER 4 — Arithmetic, Logic, Flags and Control Flow
       ============================================================ */
    {
      id: 'c4',
      number: 4,
      title: 'Arithmetic, Logic, Flags and Control Flow',
      subtitle: 'ADD, SUB, MUL, DIV, shifts, logic operations, jumps and loops',
      summary: `
# Arithmetic, Logic, Flags and Control Flow

## 1. Addition and subtraction

| Instruction | Operation |
|---|---|
| **ADD d, s** | d = d + s |
| **ADC d, s** | d = d + s + CF (add with carry) |
| **INC d** | d = d + 1 (does not affect CF) |
| **SUB d, s** | d = d − s |
| **SBB d, s** | d = d − s − CF (subtract with borrow) |
| **DEC d** | d = d − 1 (does not affect CF) |
| **NEG d** | d = 0 − d (two’s complement negation) |
| **CMP d, s** | computes d − s but does **not** store the result; only flags change |

**ADC and SBB** are used for multi-word arithmetic: the carry/borrow from the low word is included in the high word.

**CMP** is the basis of conditional jumps: it sets flags exactly like SUB, but leaves the operands unchanged.

## 2. Multiplication and division

**MUL (unsigned) / IMUL (signed)**

| Operand size | Operation | Result |
|---|---|---|
| 8-bit | AL × operand | **AX** |
| 16-bit | AX × operand | **DX:AX** |

**DIV (unsigned) / IDIV (signed)**

| Operand size | Dividend | Quotient | Remainder |
|---|---|---|---|
| 8-bit | AX | **AL** | **AH** |
| 16-bit | DX:AX | **AX** | **DX** |

Division by zero or a quotient that does not fit causes a **divide error interrupt**.

## 3. Logic operations

| Instruction | Operation |
|---|---|
| **AND** | bitwise AND — used to mask/clear bits |
| **OR** | bitwise OR — used to set bits |
| **XOR** | bitwise XOR — used to toggle bits; XOR reg, reg clears it |
| **NOT** | bitwise complement (no flags affected) |
| **TEST** | performs AND but does not store the result; only flags change |

**TEST** is to AND what **CMP** is to SUB.

## 4. Shifts and rotates

| Instruction | Effect |
|---|---|
| **SHL / SAL** | Shift left; vacated bits become 0; multiplies by 2 per shift |
| **SHR** | Logical shift right; vacated bits become 0; divides unsigned by 2 |
| **SAR** | Arithmetic shift right; the sign bit is copied, preserving the sign |
| **ROL** | Rotate left; bits leaving the left re-enter on the right |
| **ROR** | Rotate right; bits leaving the right re-enter on the left |
| **RCL / RCR** | Rotate through the carry flag |

The shift count is either 1 or held in **CL**. Shifts affect CF, OF, SF, ZF and PF.

**Examples (verified):**

    AL = 95H, SHR AL,3  → 12H
    AL = 95H, SHL AL,2  → 54H
    AL = 36H, SAR AL,1  → 1BH
    AL = 64H, ROR AL,2  → 19H

## 5. Flags after arithmetic

- **CF** — carry out of the MSB (unsigned overflow/borrow).
- **ZF** — result is zero.
- **SF** — result is negative (MSB = 1).
- **OF** — signed overflow.
- **PF** — even parity of the low byte.
- **AF** — carry from bit 3 to bit 4 (used by BCD).

**INC/DEC do not affect CF**, which surprises many students.

## 6. Conditional jumps

A conditional jump tests flags set by a previous instruction (usually CMP or TEST).

| Jump | Condition |
|---|---|
| **JZ / JE** | ZF = 1 (equal / zero) |
| **JNZ / JNE** | ZF = 0 (not equal) |
| **JC** | CF = 1 (carry / below) |
| **JNC** | CF = 0 (no carry / above or equal) |
| **JS** | SF = 1 (negative) |
| **JNS** | SF = 0 (non-negative) |
| **JO** | OF = 1 (overflow) |
| **JA / JB** | unsigned above / below |
| **JG / JL** | signed greater / less |
| **JMP** | unconditional jump |

## 7. Loops

**LOOP label** automatically:

1. Decrements **CX**.
2. Jumps to the label if CX ≠ 0.

It is equivalent to DEC CX followed by JNZ. If CX starts at 0, LOOP wraps around to 65,535 iterations — a classic bug.

## 8. Procedures and interrupts

- **CALL** pushes the return address and jumps.
- **RET** pops the return address.
- **INT n** invokes interrupt n; the CPU pushes FLAGS, CS and IP, then jumps to the vector.
- **IRET** restores IP, CS and FLAGS.

## 9. Worked arithmetic examples

**ADD AL, BL** with AL = F5H, BL = 0BH:

    F5 + 0B = 100H → AL = 00H, CF = 1

**SUB AX, BX** with AX = 56BCH, BX = 47CDH:

    56BC − 47CD = 0EEFH, CF = 0

**ADC AL, BL** with AL = 35H, BL = 25H, CF = 1:

    35 + 25 + 1 = 5BH

**SBB AL, BL** with AL = 85H, BL = 95H, CF = 1:

    85 − 95 − 1 = EFH (borrow occurred)

**MUL BL** with AL = 25H, BL = 15H:

    25H × 15H = 0309H → AX = 0309H

**DIV BL** with AX = 0095H, BL = 15H:

    95H ÷ 15H = 7 remainder 2 → AL = 07H, AH = 02H
`,
      keyTerms: [
        { term: 'ADC', definition: 'Add with carry: destination = destination + source + CF.' },
        { term: 'SBB', definition: 'Subtract with borrow: destination = destination − source − CF.' },
        { term: 'CMP', definition: 'Compares by subtracting but stores no result; only flags are updated.' },
        { term: 'TEST', definition: 'Performs a bitwise AND but stores no result; only flags are updated.' },
        { term: 'MUL', definition: 'Unsigned multiply; 8-bit gives AX, 16-bit gives DX:AX.' },
        { term: 'DIV', definition: 'Unsigned divide; 8-bit uses AX and gives quotient AL, remainder AH.' },
        { term: 'SAR', definition: 'Arithmetic shift right, copying the sign bit to preserve the sign.' },
        { term: 'ROR', definition: 'Rotate right; bits shifted out on the right re-enter on the left.' },
        { term: 'LOOP', definition: 'Decrement CX and jump if CX is not zero.' },
        { term: 'JZ', definition: 'Jump if zero flag is set (equal).' },
      ],
      formulas: [
        { label: '8-bit MUL', expr: 'AL × operand → AX' },
        { label: '16-bit MUL', expr: 'AX × operand → DX:AX' },
        { label: '8-bit DIV', expr: 'AX ÷ operand → quotient AL, remainder AH' },
        { label: 'LOOP', expr: 'CX = CX − 1; jump if CX ≠ 0' },
        { label: 'SHL', expr: 'multiply by 2 per shift' },
        { label: 'SHR', expr: 'divide unsigned by 2 per shift' },
      ],
      hintsAr: [
        { title: 'CMP و TEST', body: 'CMP بتعمل طرح من غير ما تحفظ الناتج — بتحدّث الـ flags بس. TEST بتعمل AND من غير ما تحفظ الناتج. الاتنين أساس الـ conditional jumps.' },
        { title: 'MUL و DIV', body: 'في الضرب 8-bit: AL × operand والناتج في AX. في 16-bit: AX × operand والناتج في DX:AX. في القسمة 8-bit: AX ÷ operand، الخارج في AL والباقي في AH.' },
        { title: 'الإزاحة', body: 'SHL بتضرب في 2، SHR بتقسم unsigned على 2. SAR بتحافظ على الإشارة لأنها بتنسخ sign bit. ROR/ROL بيلفّوا البتات حوالين نفسهم.' },
      ],
      questions: [
        {
          id: 'mp-c4-q1',
          type: 'mcq',
          prompt: 'If AL = F5H and BL = 0BH, after ADD AL, BL what are AL and CF?',
          options: ['AL = 00H, CF = 1', 'AL = FFH, CF = 0', 'AL = 00H, CF = 0', 'AL = 10H, CF = 1'],
          answer: 0,
          explanation: 'F5H + 0BH = 100H. The low byte is 00H and a carry out sets CF = 1.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'mp-c4-q2',
          type: 'mcq',
          prompt: 'If AX = 56BCH and BX = 47CDH, after SUB AX, BX what is AX?',
          options: ['0EEFH', '10EFH', 'FEEFH', '0FFFH'],
          answer: 0,
          explanation: '56BC − 47CD = 0EEF. No borrow is needed, so CF = 0.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'mp-c4-q3',
          type: 'mcq',
          prompt: 'If AL = 35H, BL = 25H and CF = 1, after ADC AL, BL what is AL?',
          options: ['5AH', '5BH', '5CH', '6BH'],
          answer: 1,
          explanation: '35H + 25H + 1 = 5BH. ADC includes the incoming carry.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'mp-c4-q4',
          type: 'mcq',
          prompt: 'If AL = 85H, BL = 95H and CF = 1, after SBB AL, BL what is AL?',
          options: ['E0H', 'EFH', 'F0H', '00H'],
          answer: 1,
          explanation: '85H − 95H − 1 = −11H, which wraps to EFH with a borrow.',
          difficulty: 'hard',
          source: 'Chapter 3',
        },
        {
          id: 'mp-c4-q5',
          type: 'mcq',
          prompt: 'If AL = 25H and BL = 15H, after MUL BL where is the result and what is it?',
          options: ['AL = 09H', 'AX = 0309H', 'AX = 02E9H', 'BX = 0309H'],
          answer: 1,
          explanation: '25H × 15H = 37 × 21 = 777 = 0309H. An 8-bit MUL stores the 16-bit result in AX.',
          difficulty: 'hard',
          source: 'Chapter 3',
          hintAr: '25H = 37 و 15H = 21. حاصل الضرب 777 = 0309H، والنتيجة بتتخزن في AX لأن الضرب 8-bit × 8-bit ناتجه 16-bit.',
        },
        {
          id: 'mp-c4-q6',
          type: 'mcq',
          prompt: 'If AX = 0095H and BL = 15H, after DIV BL what are the quotient and remainder?',
          options: ['Quotient 07H, remainder 02H', 'Quotient 02H, remainder 07H', 'Quotient 08H, remainder 01H', 'Quotient 15H, remainder 00H'],
          answer: 0,
          explanation: '95H = 149, 15H = 21. 149 ÷ 21 = 7 remainder 2, so AL = 07H and AH = 02H.',
          difficulty: 'hard',
          source: 'Chapter 3',
        },
        {
          id: 'mp-c4-q7',
          type: 'mcq',
          prompt: 'If AL = 95H and CL = 3, after SHR AL, CL what is AL?',
          options: ['25H', '12H', '4AH', '92H'],
          answer: 1,
          explanation: '95H = 1001 0101. Shifting right 3 times gives 0001 0010 = 12H.',
          difficulty: 'hard',
          source: 'Chapter 3',
        },
        {
          id: 'mp-c4-q8',
          type: 'mcq',
          prompt: 'If AL = 95H and CL = 2, after SHL AL, CL what is AL?',
          options: ['25H', '54H', 'A5H', '15H'],
          answer: 1,
          explanation: '95H = 1001 0101. Shifting left 2 gives 0101 0100 = 54H.',
          difficulty: 'hard',
          source: 'Chapter 3',
        },
        {
          id: 'mp-c4-q9',
          type: 'mcq',
          prompt: 'If AL = 36H, after SAR AL, 1 what is AL?',
          options: ['1AH', '1BH', '6CH', '0CH'],
          answer: 1,
          explanation: '36H = 0011 0110. Arithmetic shift right copies the sign bit (0) and shifts: 0001 1011 = 1BH.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'mp-c4-q10',
          type: 'mcq',
          prompt: 'If AL = 64H and CL = 2, after ROR AL, CL what is AL?',
          options: ['19H', '91H', '11H', '64H'],
          answer: 0,
          explanation: '64H = 0110 0100. ROR once → 0011 0010 (32H); ROR twice → 0001 1001 (19H).',
          difficulty: 'hard',
          source: 'Chapter 3',
        },
        {
          id: 'mp-c4-q11',
          type: 'mcq',
          prompt: 'If AX = 5555H and CX = 5AAAH, what is AND AX, CX?',
          options: ['5FFFH', '0FFFH', '5000H', '5555H'],
          answer: 2,
          explanation: '5555H AND 5AAAH = 5000H. AND keeps only bits that are 1 in both operands.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'mp-c4-q12',
          type: 'mcq',
          prompt: 'If AX = 5555H and CX = 5AAAH, what is XOR AX, CX?',
          options: ['5000H', '5FFFH', '0FFFH', 'AAAAH'],
          answer: 2,
          explanation: '5555H XOR 5AAAH = 0FFFH; XOR gives 1 where the bits differ.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'mp-c4-q13',
          type: 'mcq',
          prompt: 'After MOV BX, 2500H followed by CMP BX, 1400H, what are ZF and CF?',
          options: ['ZF = 0, CF = 0', 'ZF = 1, CF = 0', 'ZF = 0, CF = 1', 'ZF = 1, CF = 1'],
          answer: 0,
          explanation: '2500H − 1400H = 1100H, which is non-zero with no borrow, so ZF = 0 and CF = 0.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'mp-c4-q14',
          type: 'mcq',
          prompt: 'The instruction TEST performs:',
          options: [
            'An AND and stores the result',
            'An AND but only updates flags',
            'A subtraction and stores the result',
            'A rotate operation',
          ],
          answer: 1,
          explanation: 'TEST is like AND for flags only; the destination is unchanged.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'mp-c4-q15',
          type: 'mcq',
          prompt: 'The LOOP instruction:',
          options: [
            'Decrements CX and jumps if CX ≠ 0',
            'Increments CX and jumps if CX = 0',
            'Jumps unconditionally',
            'Compares CX with zero and stores the result',
          ],
          answer: 0,
          explanation: 'LOOP is equivalent to DEC CX followed by JNZ: it repeats until CX reaches zero.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'mp-c4-q16',
          type: 'mcq',
          prompt: 'Which instruction jumps when the zero flag is set?',
          options: ['JNZ', 'JZ', 'JC', 'JMP'],
          answer: 1,
          explanation: 'JZ (jump if zero) transfers control when ZF = 1, typically after CMP shows equality.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'mp-c4-q17',
          type: 'tf',
          prompt: 'CMP subtracts the operands but does not store the result.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'CMP only updates the flags; the operands keep their original values.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'mp-c4-q18',
          type: 'tf',
          prompt: 'INC and DEC affect the carry flag.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'INC and DEC update ZF, SF, OF and PF but deliberately leave CF unchanged.',
          difficulty: 'hard',
          source: 'Chapter 3',
        },
        {
          id: 'mp-c4-q19',
          type: 'mcq',
          prompt: 'What is 50H − 20H?',
          options: ['20H', '30H', '40H', '70H'],
          answer: 1,
          explanation: '50H = 80 and 20H = 32, so 80 − 32 = 48 = 30H.',
          difficulty: 'easy',
          source: 'Final MCQ bank (105 questions)',
        },
        {
          id: 'mp-c4-q20',
          type: 'mcq',
          prompt: 'What is 55H OR 0FH?',
          options: ['50H', '5AH', '5FH', '60H'],
          answer: 2,
          explanation: 'OR sets a bit if either operand has it: 55H = 0101 0101, 0FH = 0000 1111, so the result is 0101 1111 = 5FH.',
          difficulty: 'easy',
          source: 'Final MCQ bank (105 questions)',
        },
        {
          id: 'mp-c4-q21',
          type: 'mcq',
          prompt: 'What is the result of XORing a register with itself?',
          options: ['The original value', 'FFH', '00H', '01H'],
          answer: 2,
          explanation: 'XOR gives 1 only when the bits differ. A bit compared with itself is always equal, so every bit becomes 0 and the register is cleared; ZF is set.',
          difficulty: 'easy',
          source: 'Final MCQ bank (105 questions)',
          hintAr: 'XOR AX, AX أسرع طريقة لتصفير register، لأن كل bit XOR نفسه = 0.',
        },
        {
          id: 'mp-c4-q22',
          type: 'mcq',
          prompt: 'What does ROL stand for?',
          options: ['Rotate Left', 'Rotate Right', 'Rotate On Load', 'Register Offset Left'],
          answer: 0,
          explanation: 'ROL = Rotate Left: bits shifted out of the MSB re-enter at the LSB. ROR is Rotate Right.',
          difficulty: 'easy',
          source: 'Final MCQ bank (105 questions)',
        },
        {
          id: 'mp-c4-q23',
          type: 'mcq',
          prompt: 'What does ROR stand for?',
          options: ['Rotate Right', 'Rotate Left', 'Reset On Read', 'Register Operand Right'],
          answer: 0,
          explanation: 'ROR = Rotate Right: bits shifted out of the LSB re-enter at the MSB. It is not the same as SHR, which fills with zeros.',
          difficulty: 'easy',
          source: 'Final MCQ bank (105 questions)',
        },
      ],
      flashcards: [
        { id: 'mp-c4-f1', front: 'ADC vs ADD?', back: 'ADC adds the source and the carry flag: d = d + s + CF.' },
        { id: 'mp-c4-f2', front: 'SBB vs SUB?', back: 'SBB subtracts the source and the borrow: d = d − s − CF.' },
        { id: 'mp-c4-f3', front: 'CMP vs TEST?', back: 'CMP subtracts to set flags without storing; TEST ANDs to set flags without storing.' },
        { id: 'mp-c4-f4', front: '8-bit MUL result location?', back: 'AL × operand → AX (16-bit result).' },
        { id: 'mp-c4-f5', front: '8-bit DIV result locations?', back: 'AX ÷ operand → quotient in AL, remainder in AH.' },
        { id: 'mp-c4-f6', front: 'SHL vs SAR?', back: 'SHL shifts left (×2); SAR shifts right preserving the sign bit.' },
        { id: 'mp-c4-f7', front: 'What does LOOP do?', back: 'Decrement CX; jump to the label if CX ≠ 0.' },
        { id: 'mp-c4-f8', front: 'Which flag does JZ test?', back: 'ZF — it jumps when the zero flag is set.' },
        { id: 'mp-c4-f9', front: 'Do INC and DEC change CF?', back: 'No — they leave CF unchanged.' },
      ],
    },
  ],
  resources: [
    { label: 'Microprocessor — final 105 MCQ bank', file: 'Microprocessor&Assembly/Exmas/Microprocessor_Final_MCQ_105_Questions.pdf', kind: 'pdf' },
    { label: '8086 summary (Arabic)', file: 'Microprocessor&Assembly/شرح وملخصات/8086.html', kind: 'link' },
    { label: 'Assembly decoding guide (Arabic)', file: 'Microprocessor&Assembly/شرح وملخصات/فك شفرة الأسمبلي (8086).pdf', kind: 'pdf' },
  ],
}
