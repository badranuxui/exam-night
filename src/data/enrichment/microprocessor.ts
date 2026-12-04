import type { ChapterExtra } from '../../types'

export const microprocessorExtras: Record<string, ChapterExtra> = {
  'microprocessor/c1': {
    summaryAr: `
# أنظمة الأعداد وتمثيل البيانات

## 1. الأنظمة الموضعية
كل رقم قيمته بتعتمد على **موضعه**:
- **Binary (base 2)**: 0, 1.
- **Octal (base 8)**: 0…7.
- **Decimal (base 10)**: 0…9.
- **Hexadecimal (base 16)**: 0…9, A…F.

كل **hex digit** = **4 bits** (nibble)، وكل **byte** = **8 bits**.

## 2. الأعداد غير الموقعة (Unsigned)
\`n\` bits بتغطي من **0** إلى **2ⁿ − 1**.
- 8 bits → 0 … 255.
- 16 bits → 0 … 65535.

## 3. الأعداد الموقعة (Signed)
- **Sign-magnitude**: أول bit للإشارة، والباقي للقيمة (فيه +0 و−0).
- **Two's complement** هو المستخدم في الـ 8086:
  1. اقلب كل الـ bits (1's complement).
  2. أضف 1.
- المدى: **−2^(n−1) … 2^(n−1) − 1**.
  - 8 bits → −128 … +127.

## 4. Overflow
بيحصل لما الناتج يطلع برّه المدى المسموح.
- في unsigned: الـ **CF (Carry Flag)** بيبقى 1.
- في signed: الـ **OF (Overflow Flag)** بيبقى 1 لو الإشارة غلط (positive + positive = negative أو العكس).

## 5. BCD
**Binary-Coded Decimal**: كل decimal digit بيتخزن في **4 bits**.
مثال: \`59\` → \`0101 1001\` = \`59H\` في packed BCD.

## 6. تحويلات سريعة
- Binary → Hex: قسّم لـ groups من **4 bits**.
- Hex → Binary: كل digit = 4 bits.
- Decimal → Binary: اقسم على 2 واجمع البواقي بالعكس.

> **Exam focus:** اكتب two's complement، احسب المدى، وحدد إمتى الـ CF والـ OF بيبقوا 1.
`,
    examples: [
      {
        title: "Two's complement of 8-bit numbers",
        kind: 'problem',
        caption: 'Represent −25 and find its range.',
        captionAr: 'مثّل −25 واحسب المدى.',
        solution: `**−25 in 8-bit two's complement:**

1. \`25 = 0001 1001\`
2. Invert: \`1110 0110\`
3. Add 1: \`1110 0111\` = **E7H**

Check: \`E7H = 231\` unsigned, and \`231 − 256 = −25\`.

**Range of 8-bit signed:** \`−2^7 … 2^7 − 1\` = **−128 … +127**.

So \`+127 + 1\` overflows to \`−128\` and sets **OF = 1**.`,
        solutionAr: `**−25 في 8-bit two's complement:**

1. \`25 = 0001 1001\`
2. اقلب: \`1110 0110\`
3. أضف 1: \`1110 0111\` = **E7H**

تحقق: \`E7H = 231\` unsigned، و \`231 − 256 = −25\`.

**مدى 8-bit signed:** \`−2^7 … 2^7 − 1\` = **−128 … +127**.

فـ \`+127 + 1\` بيعمل overflow لـ \`−128\` وبيخلي **OF = 1**.`,
      },
      {
        title: 'Binary ↔ hex conversion',
        kind: 'problem',
        caption: 'Group bits in fours.',
        captionAr: 'جمّع الـ bits في مجموعات رباعية.',
        solution: `Convert \`1011 1100 0110\` to hex:

- \`1011\` = **B**
- \`1100\` = **C**
- \`0110\` = **6**

Result: **BC6H**.

Convert \`3F8H\` to binary:

- \`3\` = \`0011\`
- \`F\` = \`1111\`
- \`8\` = \`1000\`

Result: \`0011 1111 1000\`.

**Rule:** one hex digit is exactly four bits, so grouping is done from the **right** (pad with leading zeros if needed).`,
        solutionAr: `حوّل \`1011 1100 0110\` لـ hex:

- \`1011\` = **B**
- \`1100\` = **C**
- \`0110\` = **6**

الناتج: **BC6H**.

حوّل \`3F8H\` لـ binary:

- \`3\` = \`0011\`
- \`F\` = \`1111\`
- \`8\` = \`1000\`

الناتج: \`0011 1111 1000\`.

**القاعدة:** كل hex digit = 4 bits بالظبط، فالتجميع بيبدأ من **اليمين** (مع إضافة أصفار على الشمال لو محتاج).`,
      },
    ],
  },

  'microprocessor/c2': {
    summaryAr: `
# معمارية 8086 والميموري

## 1. نظرة عامة
الـ 8086 معالج **16-bit**، بيشوف **1 MB** من الميموري، وبيتعامل معها عن طريق **20-bit physical address**.

## 2. الـ Registers
- **General purpose**: \`AX, BX, CX, DX\` (كل واحد 16-bit وينقسم لـ \`AH/AL\`, \`BH/BL\`, \`CH/CL\`, \`DH/DL\`).
- **Pointer/Index**: \`SP, BP, SI, DI\`.
- **Segment**: \`CS, DS, SS, ES\`.
- **Instruction Pointer**: \`IP\`.
- **FLAGS**: \`CF, PF, AF, ZF, SF, OF\`.

## 3. الـ Flags المهمة
- **CF**: carry/borrow.
- **ZF**: zero.
- **SF**: sign (أعلى bit).
- **OF**: signed overflow.
- **PF**: parity.
- **AF**: auxiliary carry (للـ BCD).

## 4. Segmentation
الميموري مقسمة لـ **segments** كل واحدة **64 KB**. العنوان بيتكوّن من:
- **Segment** (base) + **Offset**.
- **Physical address = segment × 10H + offset**.

## 5. Default segment associations
- \`CS:IP\` → الكود.
- \`SS:SP/BP\` → الـ stack.
- \`DS:SI/BX\` → البيانات.
- \`ES:DI\` → extra segment.

## 6. BIU و EU
- **BIU (Bus Interface Unit)**: بيجيب التعليمات من الميموري ويحطها في **instruction queue**.
- **EU (Execution Unit)**: بينفذ التعليمات.
- الاتنين بيشتغلوا بالتوازي (**pipelining**) عشان يسرّعوا التنفيذ.

## 7. الـ Stack
بينمو **لأسفل** في الميموري. \`PUSH\` بينقص \`SP\` بـ 2 وبعدين يخزن، و\`POP\` بيقرأ وبعدين يزوّد \`SP\` بـ 2.

> **Exam focus:** احسب الـ physical address، اعرف default segments، واشرح دور BIU و EU.
`,
    examples: [
      {
        title: 'Physical address calculation',
        kind: 'problem',
        caption: 'Convert segment:offset to a 20-bit address.',
        captionAr: 'حوّل segment:offset لعنوان 20-bit.',
        solution: `Given \`CS = 1234H\` and \`IP = 0056H\`:

\`physical = 1234H × 10H + 0056H\`

- \`1234H × 10H = 12340H\`
- \`12340H + 0056H = 12396H\`

The physical address is **12396H**.

Another example: \`DS = 2000H\`, \`SI = 01A0H\`:
\`2000H × 10H = 20000H\`, plus \`01A0H\` = **201A0H**.

Because the address is 20 bits, the maximum is \`FFFFFH\` (1 MB).`,
        solutionAr: `لو \`CS = 1234H\` و \`IP = 0056H\`:

\`physical = 1234H × 10H + 0056H\`

- \`1234H × 10H = 12340H\`
- \`12340H + 0056H = 12396H\`

العنوان الفيزيائي = **12396H**.

مثال تاني: \`DS = 2000H\` و \`SI = 01A0H\`:
\`2000H × 10H = 20000H\`، زائد \`01A0H\` = **201A0H**.

بما إن العنوان 20-bit، أقصى قيمة \`FFFFFH\` (1 MB).`,
      },
      {
        title: 'PUSH and POP trace',
        kind: 'problem',
        caption: 'Follow SP through a stack sequence.',
        captionAr: 'تتبع SP خلال عمليات الـ stack.',
        solution: `Assume \`SS = 1000H\`, \`SP = 0100H\`, and \`AX = 1234H\`.

**PUSH AX:**
1. \`SP = SP − 2 = 00FEH\`
2. Store \`34H\` at \`1000:00FE\` and \`12H\` at \`1000:00FF\`.

**PUSH BX** (with \`BX = 5678H\`):
1. \`SP = 00FCH\`
2. Store \`78H\` at \`00FC\`, \`56H\` at \`00FD\`.

**POP CX:**
1. Load \`CX = 5678H\` from \`SS:SP\`.
2. \`SP = SP + 2 = 00FEH\`.

The stack grows **downward**; little-endian stores the low byte first.`,
        solutionAr: `بفرض \`SS = 1000H\` و \`SP = 0100H\` و \`AX = 1234H\`.

**PUSH AX:**
1. \`SP = SP − 2 = 00FEH\`
2. خزّن \`34H\` عند \`1000:00FE\` و \`12H\` عند \`1000:00FF\`.

**PUSH BX** (و\`BX = 5678H\`):
1. \`SP = 00FCH\`
2. خزّن \`78H\` عند \`00FC\` و \`56H\` عند \`00FD\`.

**POP CX:**
1. حمّل \`CX = 5678H\` من \`SS:SP\`.
2. \`SP = SP + 2 = 00FEH\`.

الـ stack بينمو **لتحت**؛ والـ little-endian بيخزن الـ low byte الأول.`,
      },
    ],
  },

  'microprocessor/c3': {
    summaryAr: `
# أساسيات الأسمبلي وطرق العنونة

## 1. شكل التعليمة
\`MNEMONIC destination, source\`
- **Mnemonic**: اسم العملية (\`MOV\`, \`ADD\`).
- **Operand**: الـ destination والـ source.

## 2. قواعد MOV
- لازم الـ operands يكونوا **same size**.
- **ممنوع memory-to-memory** مباشرة.
- ممنوع تحط \`CS\` كـ destination.
- **Immediate** مينفعش يكون destination.
- \`MOV AX, BX\` صح، \`MOV AL, BX\` غلط (size mismatch).

## 3. Addressing modes
| Mode | الشكل | المعنى |
|---|---|---|
| **Immediate** | \`MOV AX, 1234H\` | القيمة نفسها |
| **Register** | \`MOV AX, BX\` | من register |
| **Direct** | \`MOV AX, [2000H]\` | من عنوان ثابت |
| **Register indirect** | \`MOV AX, [BX]\` | العنوان في register |
| **Based** | \`MOV AX, [BX+4]\` | base + displacement |
| **Indexed** | \`MOV AX, [SI+4]\` | index + displacement |
| **Based-indexed** | \`MOV AX, [BX+SI+4]\` | base + index + displacement |

## 4. Directives
- \`DB\`: define byte.
- \`DW\`: define word.
- \`DD\`: define doubleword.
- \`EQU\`: ثابت.
- \`SEGMENT/ENDS\`, \`ASSUME\`.

## 5. الـ Stack
- \`PUSH src\`: \`SP = SP − 2\` ثم تخزين.
- \`POP dst\`: تحميل ثم \`SP = SP + 2\`.
- الـ stack **LIFO**.

## 6. Procedures و Interrupts
- \`CALL\` بتحفظ return address على الـ stack وتنقل للـ procedure.
- \`RET\` بترجع.
- \`INT n\` بتنادي interrupt handler.

> **Exam focus:** افرق بين addressing modes، افحص صحة تعليمات MOV، وتتبع الـ stack.
`,
    examples: [
      {
        title: 'Valid and invalid MOV instructions',
        kind: 'problem',
        caption: 'Apply the MOV rules.',
        captionAr: 'طبّق قواعد الـ MOV.',
        solution: `Assume \`AX, BX\` are 16-bit and \`AL, BL\` are 8-bit.

| Instruction | Verdict | Reason |
|---|---|---|
| \`MOV AX, BX\` | valid | same size, register to register |
| \`MOV AL, BL\` | valid | same size |
| \`MOV AL, BX\` | invalid | size mismatch (8 vs 16) |
| \`MOV [2000H], [3000H]\` | invalid | memory-to-memory |
| \`MOV AX, [2000H]\` | valid | direct memory to register |
| \`MOV CS, AX\` | invalid | CS cannot be a destination |
| \`MOV AX, 1234H\` | valid | immediate to register |

To copy memory to memory, use a register as a temporary:
\`MOV AX, [2000H]\` then \`MOV [3000H], AX\`.`,
        solutionAr: `بفرض \`AX, BX\` 16-bit و \`AL, BL\` 8-bit.

| التعليمة | الحكم | السبب |
|---|---|---|
| \`MOV AX, BX\` | صحيحة | نفس الحجم، register to register |
| \`MOV AL, BL\` | صحيحة | نفس الحجم |
| \`MOV AL, BX\` | غلط | اختلاف الحجم (8 vs 16) |
| \`MOV [2000H], [3000H]\` | غلط | memory-to-memory |
| \`MOV AX, [2000H]\` | صحيحة | direct memory to register |
| \`MOV CS, AX\` | غلط | \`CS\` مينفعش destination |
| \`MOV AX, 1234H\` | صحيحة | immediate to register |

عشان تنقل من memory لـ memory، استخدم register مؤقت:
\`MOV AX, [2000H]\` بعدين \`MOV [3000H], AX\`.`,
      },
      {
        title: 'Addressing mode identification',
        kind: 'problem',
        caption: 'Name each mode.',
        captionAr: 'سمّي كل mode.',
        solution: `Given \`BX = 1000H\`, \`SI = 0200H\`, \`DS = 2000H\`:

1. \`MOV AX, 1234H\` → **immediate** (the value 1234H).
2. \`MOV AX, BX\` → **register**.
3. \`MOV AX, [1234H]\` → **direct** (address 1234H).
4. \`MOV AX, [BX]\` → **register indirect** (address 1000H).
5. \`MOV AX, [BX+4]\` → **based** (address 1004H).
6. \`MOV AX, [SI+4]\` → **indexed** (address 0204H).
7. \`MOV AX, [BX+SI+4]\` → **based-indexed** (address 1204H).

The **effective address** is the offset inside the brackets; the segment comes from \`DS\` unless \`BP\` is involved.`,
        solutionAr: `لو \`BX = 1000H\` و \`SI = 0200H\` و \`DS = 2000H\`:

1. \`MOV AX, 1234H\` → **immediate** (القيمة 1234H).
2. \`MOV AX, BX\` → **register**.
3. \`MOV AX, [1234H]\` → **direct** (العنوان 1234H).
4. \`MOV AX, [BX]\` → **register indirect** (العنوان 1000H).
5. \`MOV AX, [BX+4]\` → **based** (العنوان 1004H).
6. \`MOV AX, [SI+4]\` → **indexed** (العنوان 0204H).
7. \`MOV AX, [BX+SI+4]\` → **based-indexed** (العنوان 1204H).

الـ **effective address** هو الـ offset اللي جوه الأقواس؛ والـ segment بييجي من \`DS\` إلا لو \`BP\` موجود.`,
      },
    ],
  },

  'microprocessor/c4': {
    summaryAr: `
# الحساب والمنطق والـ Flags والتحكم

## 1. الجمع والطرح
- \`ADD dst, src\`: \`dst = dst + src\`.
- \`SUB dst, src\`: \`dst = dst − src\`.
- \`ADC\`: جمع مع **carry**.
- \`SBB\`: طرح مع **borrow**.
- \`INC/DEC\`: زيادة/نقصان 1 (بتأثر على الـ flags ما عدا CF).
- \`CMP dst, src\`: بتعمل \`dst − src\` من غير حفظ الناتج، بس لتحديث الـ flags.
- \`TEST\`: بتعمل **AND** من غير حفظ الناتج.

## 2. الضرب والقسمة
- **8-bit MUL**: \`AL × operand → AX\`.
- **16-bit MUL**: \`AX × operand → DX:AX\`.
- **8-bit DIV**: \`AX ÷ operand\` → **quotient في AL** و **remainder في AH**.
- **16-bit DIV**: \`DX:AX ÷ operand\` → **quotient في AX** و **remainder في DX**.

## 3. العمليات المنطقية
\`AND, OR, XOR, NOT\` — bitwise.
- \`XOR AX, AX\` بتصفّر الـ register بسرعة.
- \`TEST\` بتستخدم للفحص من غير تعديل.

## 4. Shifts و Rotates
- \`SHL\`: ضرب في 2 لكل shift.
- \`SHR\`: قسمة unsigned على 2.
- \`SAR\`: قسمة signed مع الحفاظ على الإشارة.
- \`ROL/ROR/RCL/RCR\`: دوران مع/بدون carry.

## 5. الـ Flags بعد الحساب
- **CF**: carry out / borrow.
- **ZF**: الناتج صفر.
- **SF**: أعلى bit (الإشارة).
- **OF**: signed overflow.
- **PF**: parity of low byte.
- **AF**: carry من nibble للي بعده.

## 6. Conditional jumps
\`JZ/JE\`, \`JNZ/JNE\`, \`JC\`, \`JNC\`, \`JS\`, \`JNS\`, \`JO\`, \`JNO\`, \`JA/JB\` (unsigned), \`JG/JL\` (signed).

## 7. Loops
\`LOOP label\` بتنقص \`CX\` وتقفز لو \`CX ≠ 0\`.

## 8. Procedures و Interrupts
\`CALL/RET\` للـ procedures، و\`INT/IRET\` للـ interrupts.

> **Exam focus:** احسب الناتج والـ flags، افرق بين MUL/DIV، واختر الـ jump الصح signed vs unsigned.
`,
    examples: [
      {
        title: 'ADD and the flags',
        kind: 'problem',
        caption: 'Compute the result and CF, ZF, SF, OF.',
        captionAr: 'احسب الناتج و CF, ZF, SF, OF.',
        solution: `\`AL = F5H\` (245 unsigned, −11 signed), \`BL = 0BH\` (11).

\`ADD AL, BL\` → \`F5H + 0BH = 100H\`.

Only the low 8 bits are kept: \`AL = 00H\`.

- **CF = 1** (carry out of bit 7).
- **ZF = 1** (result is zero).
- **SF = 0** (bit 7 is 0).
- **OF = 0** (−11 + 11 = 0, no signed overflow).

A second example: \`AL = 7FH\` (+127), \`BL = 01H\`:
\`AL = 80H\`, **OF = 1** because +127 + 1 = +128, which does not fit in signed 8 bits.`,
        solutionAr: `\`AL = F5H\` (245 unsigned، −11 signed) و \`BL = 0BH\` (11).

\`ADD AL, BL\` → \`F5H + 0BH = 100H\`.

بيتم الاحتفاظ بأقل 8 bits بس: \`AL = 00H\`.

- **CF = 1** (carry out من bit 7).
- **ZF = 1** (الناتج صفر).
- **SF = 0** (bit 7 = 0).
- **OF = 0** (−11 + 11 = 0، مفيش signed overflow).

مثال تاني: \`AL = 7FH\` (+127) و \`BL = 01H\`:
\`AL = 80H\`، و **OF = 1** لأن +127 + 1 = +128، وده مش داخل في signed 8 bits.`,
      },
      {
        title: 'MUL, DIV and LOOP',
        kind: 'code',
        language: 'asm',
        caption: 'Arithmetic plus a counted loop.',
        captionAr: 'حساب مع loop بعدّاد.',
        code: `; 8-bit multiply: AL * BL -> AX
MOV AL, 25H
MOV BL, 15H
MUL BL          ; AX = 0309H  (37 * 21 = 777)

; 8-bit divide: AX / BL -> AL = quotient, AH = remainder
MOV AX, 0017H   ; 23 decimal
MOV BL, 05H
DIV BL          ; AL = 04H, AH = 03H

; sum 1..5 using LOOP
MOV CX, 5
MOV AX, 0
MOV BX, 1
sum_loop:
  ADD AX, BX
  INC BX
  LOOP sum_loop  ; CX = CX - 1, jump if CX != 0
; AX = 15`,
        solution: `- \`25H × 15H\`: \`25H = 37\`, \`15H = 21\`, product = 777 = **0309H** in \`AX\`.
- \`23 ÷ 5\`: quotient **4** in \`AL\`, remainder **3** in \`AH\`.
- The loop runs 5 times, adding 1+2+3+4+5 = **15** to \`AX\`. \`LOOP\` decrements \`CX\` first, then jumps while \`CX ≠ 0\`.`,
        solutionAr: `- \`25H × 15H\`: \`25H = 37\` و \`15H = 21\`، الناتج 777 = **02E9H** في \`AX\`.
- \`23 ÷ 5\`: الـ quotient **4** في \`AL\`، والـ remainder **3** في \`AH\`.
- الـ loop بتتنفذ 5 مرات، بتجمع 1+2+3+4+5 = **15** في \`AX\`. \`LOOP\` بتنقص \`CX\` الأول، وبعدين تقفز طول ما \`CX ≠ 0\`.`,
      },
    ],
  },
}
