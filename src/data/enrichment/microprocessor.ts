import type { ChapterExtra } from '../../types'

export const microprocessorExtras: Record<string, ChapterExtra> = {
  'microprocessor/c1': {
    summaryAr: `
# أنظمة الأعداد وتمثيل البيانات

## 1. أنظمة الأعداد الموضعية

| النظام | الأساس (Base) | الأرقام |
|---|---|---|
| Binary | 2 | 0, 1 |
| Octal | 8 | 0–7 |
| Decimal | 10 | 0–9 |
| Hexadecimal | 16 | 0–9, A–F |

كل position لها وزن (weight) بيساوي قوة من الـ base. مثلاً:

    1011₂ = 1×8 + 0×4 + 1×2 + 1×1 = 11₁₀

**Binary ↔ hex** سهل لأن كل hex digit = **4 bits** بالظبط:

    1010 1111₂ = AF₁₆
    D6₁₆ = 1101 0110₂

## 2. الأعداد الصحيحة غير المؤشرة (Unsigned)

الرقم الـ unsigned بطول n bit بيتراوح من **0 إلى 2ⁿ − 1**.

- 8-bit: 0 … 255
- 16-bit: 0 … 65,535

## 3. الأعداد المؤشرة (Signed)

فيه تلات تمثيلات شائعة:

**Sign–magnitude** — leftmost bit هي الإشارة (0 = +، 1 = −)، والباقي هو المقدار (magnitude).
مشاكلها: صفرين (+0 و−0) وحساب صعب.

**One’s complement** — اعكس كل bits بتاعة الرقم الموجب.
مشاكلها: لسه فيه صفرين.

**Two’s complement** — اعكس كل bits وضيف 1. وده اللي الـ 8086 بيستخدمه.

- الأعداد الموجبة: زي الـ unsigned.
- الأعداد السالبة: two’s complement للقيمة الموجبة.
- المدى لـ n bit: **−2^(n−1) إلى 2^(n−1) − 1**.
  - 8-bit: −128 … 127
  - 16-bit: −32,768 … 32,767
- فيه **صفر واحد بس**.

**مثال:** مثّل −52 في 8 bits.

    52 = 0011 0100
    invert → 1100 1011
    add 1  → 1100 1100 = CCH

**الرجوع للقيمة:** لو sign bit = 1، اعكس وضيف 1 عشان تحصل على الـ magnitude.

## 4. المدى والـ Overflow

- Unsigned 8-bit: 0 … 255. جمع 200 + 100 = 300 مش داخل → **carry out**، والقيمة المخزنة بتلف (wrap) لـ 44.
- Signed 8-bit: −128 … 127. جمع 100 + 50 = 150 مش داخل → **signed overflow** (OF = 1).
- الـ Overflow بيحصل لما النتيجة الحقيقية تكون خارج المدى الممكن تمثيله.
- في جمع الـ signed، الـ overflow بيحصل لما operandين من **نفس الإشارة** ينتجوا نتيجة من **الإشارة المعاكسة**.

## 5. BCD

**Binary-Coded Decimal** بيخزن كل decimal digit في 4 bits.

    25₁₀ → 0010 0101 = 25H (BCD)
    17₁₀ → 0001 0111 = 17H (BCD)

جمع BCD لازم يصحح كل nibble تعدى 9 بإضافة 6 (تعليمة DAA في 8086).

## 6. تحويلات مفيدة في الامتحان

- Hex → binary: فك كل hex digit إلى 4 bits.
- Binary → hex: جمّع الـ bits رباعيات من **اليمين**.
- Decimal → hex: اقسم متكرر على 16 واقرأ البواقي من تحت لفوق.
- Two’s complement negation: اعكس كل الـ bits وضيف 1.`,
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
# معمارية 8086 والذاكرة

## 1. نظرة عامة

الـ Intel 8086 هو **microprocessor 16-bit**:

- **16-bit** للـ internal registers وللـ data bus.
- **20-bit** للـ address bus → يقدر يعنون **2²⁰ = 1 MB** من الذاكرة.
- مساحة العناوين: 00000H إلى FFFFFH.
- بيستخدم **segmented memory** عشان يوصل لـ 1 MB باستخدام 16-bit registers.

## 2. مجموعة الـ Registers

**General-purpose registers (16-bit، وقابلة للتقسيم لنصين 8-bit)**

| الـ Register | النصين | الاستخدام المعتاد |
|---|---|---|
| AX | AH, AL | Accumulator؛ الحساب وI/O وMUL/DIV |
| BX | BH, BL | Base register؛ غالباً pointer للذاكرة |
| CX | CH, CL | Counter؛ عدادات الـ loop والـ shift |
| DX | DH, DL | Data؛ الكلمة العليا في MUL/DIV ورقم الـ port |

**Pointer وIndex registers (16-bit)**

- **SP** — stack pointer (offset داخل الـ stack segment).
- **BP** — base pointer (بيوصل لـ stack frame).
- **SI** — source index (عمليات الـ string).
- **DI** — destination index (عمليات الـ string).

**Segment registers (16-bit)**

- **CS** — code segment (مع IP).
- **DS** — data segment (الافتراضي للبيانات).
- **SS** — stack segment (مع SP وBP).
- **ES** — extra segment (غالباً مع DI).

**Special registers**

- **IP** — instruction pointer: offset بتاع التعليمة اللي بعدها، وبيستخدم مع CS.
- **FLAGS** — bits الحالة والتحكم.

## 3. الـ Flags

| الـ Flag | المعنى |
|---|---|
| **CF** | Carry — unsigned overflow / borrow |
| **PF** | Parity — عدد زوجي من bits الـ 1 في الـ low byte |
| **AF** | Auxiliary carry — carry من bit 3 إلى bit 4 (BCD) |
| **ZF** | Zero — النتيجة صفر |
| **SF** | Sign — النتيجة سالبة (MSB = 1) |
| **OF** | Overflow — signed overflow |
| **IF** | Interrupt enable |
| **DF** | Direction (عمليات الـ string) |
| **TF** | Trap (single-step debugging) |

## 4. تقسيم الذاكرة (Memory segmentation)

الذاكرة بتتقسم إلى **segments** بحد أقصى **64 KB** لكل واحد. أي مكان بيتعرف بزوج:

    segment : offset

- الـ segment register بيحمل **base** بتاع الـ segment (paragraph address).
- الـ offset هو المسافة من بداية الـ segment (من 0 إلى FFFFH).
- كل segment بيبدأ عند **paragraph boundary** (مضاعف لـ 16 byte).

**معادلة العنوان الفيزيائي**

    Physical address = (segment × 10H) + offset

وبطريقة تانية: حرّك الـ segment شمال 4 bits، وبعدين ضيف الـ offset. الناتج عنوان 20-bit.

**مثال:** CS = 1234H، IP = 0010H

    1234H × 10H = 12340H
    12340H + 0010H = 12350H

## 5. ارتباطات الـ Segment الافتراضية

| نوع الوصول للذاكرة | الـ Segment الافتراضي | Offset register |
|---|---|---|
| Instruction fetch | CS | IP |
| Stack (push/pop) | SS | SP |
| Stack frame | SS | BP |
| Data | DS | BX, SI, DI |
| String destination | ES | DI |

الـ **segment override prefix** بيقدر يغيّر الـ segment الافتراضي لتعليمة واحدة.

## 6. Bus Interface Unit وExecution Unit

الـ 8086 بيقسم الشغل بين وحدتين بيشتغلوا بالتوازي:

- **BIU (Bus Interface Unit)** — بيجيب التعليمات، ويقرأ/يكتب في الذاكرة والـ I/O، وبيدير **instruction queue** (6 bytes).
- **EU (Execution Unit)** — بيفك ويشتغل التعليمات، ويعمل العمليات الحسابية والمنطقية، ويحدّث الـ flags.

التداخل ده شكل بسيط من **pipelining**، وبيحسّن الـ throughput.

## 7. الـ Stack

- الـ stack موجود في **stack segment (SS)** وبي grow **لتحت (downward)** ناحية العناوين الأقل.
- **SP** بيشير لقمة الـ stack.
- **PUSH** بتنقص SP بمقدار 2 وتخزن word.
- **POP** بتحمّل word وتزيد SP بمقدار 2.
- الـ stack بيستخدم في **procedure calls** و**interrupts** والتخزين المؤقت.`,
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
# أساسيات الـ Assembly وAddressing Modes

## 1. تعليمات الـ Assembly

تعليمة الـ assembly فيها **mnemonic** (العملية) و**operands** صفر أو أكتر:

    MOV AX, BX
    ADD AL, 5
    INC CX

- **MOV destination, source** — الـ destination بياخد الـ source.
- الـ destination عادةً register أو memory؛ والـ source ممكن register أو memory أو immediate value.
- الـ operandين لازم يكونوا **نفس الحجم** (8-bit مع 8-bit، و16-bit مع 16-bit).

## 2. قواعد MOV

صحيح:

    MOV AX, BX          register to register
    MOV AL, 5           immediate to register
    MOV AX, [BX]        memory to register
    MOV [BX], AX        register to memory
    MOV AX, 1234H       immediate to register

غير صحيح:

    MOV [BX], [SI]      memory to memory غير مسموح
    MOV AL, 1234H       عدم تطابق الحجم (8-bit مقابل 16-bit)
    MOV CS, AX          CS مينفعش تتحمل مباشرة بـ MOV

عشان تنقل memory to memory، استخدم register كوسيط.

## 3. أنماط العنونة (Addressing modes)

| النمط | المثال | المعنى |
|---|---|---|
| **Register** | MOV AX, BX | الـ operand في register |
| **Immediate** | MOV AX, 1234H | ثابت متشفر في التعليمة |
| **Direct** | MOV AX, [1234H] | ذاكرة عند offset 1234H |
| **Register indirect** | MOV AX, [BX] | ذاكرة عند العنوان الموجود في BX |
| **Based** | MOV AX, [BX+10] | BX زائد displacement |
| **Indexed** | MOV AX, [SI+10] | SI (أو DI) زائد displacement |
| **Based-indexed** | MOV AX, [BX+SI+10] | Base + index + displacement |
| **Implied** | INC AX | الـ operand ضمني |

الـ base/index registers المسموحة لـ memory operands: **BX, BP, SI, DI** (BX/BP bases، وSI/DI indexes). أما SP فبتستخدم في عمليات stack محددة بس.

## 4. الـ Directives وتعريف البيانات

الـ Directives تعليمات للـ **assembler**، مش للـ CPU.

| الـ Directive | المعنى |
|---|---|
| **DB** | تعريف byte(s) |
| **DW** | تعريف word(s) |
| **DD** | تعريف doubleword |
| **EQU** | تعريف ثابت (constant) |
| **SEGMENT / ENDS** | بداية/نهاية segment |
| **ASSUME** | تقول للـ assembler أنهي segment register يقابل أنهي segment |
| **END** | نهاية ملف الـ source |

مثال:

    DATA SEGMENT
        num  DB 10
        arr  DW 100, 200, 300
    DATA ENDS

## 5. الـ Stack وPUSH/POP

- الـ stack في **SS**، وبيتعنون بـ **SP**.
- بي grow **لتحت (downward)**.
- **PUSH source**: SP = SP − 2، وبعدين الـ word بيتخزن في SS:SP.
- **POP destination**: الـ word اللي في SS:SP بيتحمّل، وبعدين SP = SP + 2.
- في 8086 بيتدفع/يتشال **16-bit** بس (الـ byte مش مسموح مباشرة).
- الـ stack **LIFO**، وبيستخدم في procedure calls وinterrupts والحفظ المؤقت.

مثال:

    MOV AX, 1234H
    PUSH AX        ; SP بتنقص 2
    POP BX         ; BX = 1234H، وSP بتزيد 2

## 6. الـ Procedures والـ Interrupts

- **CALL** بتدفع return address (IP، وCS في الـ far calls) وتقفز لـ procedure.
- **RET** بتشيل return address من الـ stack وترجع.
- **INT n** بتشغّل software interrupt؛ والـ CPU بتدفع FLAGS وCS وIP، وبعدين تقفز لـ interrupt vector.
- **IRET** بترجع من الـ interrupt وتستعيد FLAGS.

## 7. هيكل البرنامج (Program structure)

أقل برنامج 8086:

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

الـ segment registers مينفعش تتحمل بقيمة immediate مباشرة؛ حمّل general register الأول، وبعدين انقلها إلى DS.`,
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
# الحساب والمنطق والـ Flags والتحكم في التدفق

## 1. الجمع والطرح

| التعليمة | العملية |
|---|---|
| **ADD d, s** | d = d + s |
| **ADC d, s** | d = d + s + CF (جمع مع carry) |
| **INC d** | d = d + 1 (مش بيأثر على CF) |
| **SUB d, s** | d = d − s |
| **SBB d, s** | d = d − s − CF (طرح مع borrow) |
| **DEC d** | d = d − 1 (مش بيأثر على CF) |
| **NEG d** | d = 0 − d (two’s complement negation) |
| **CMP d, s** | بيحسب d − s لكن **مش** بيخزن النتيجة؛ الـ flags بس هي اللي بتتغير |

**ADC وSBB** بيستخدموا في الحساب متعدد الكلمات (multi-word): الـ carry/borrow من الكلمة الأقل بيتضم للكلمة الأعلى.

**CMP** هي أساس الـ conditional jumps: بتضبط الـ flags بالظبط زي SUB، لكن بتسيب الـ operands كما هي.

## 2. الضرب والقسمة

**MUL (unsigned) / IMUL (signed)**

| حجم الـ operand | العملية | النتيجة |
|---|---|---|
| 8-bit | AL × operand | **AX** |
| 16-bit | AX × operand | **DX:AX** |

**DIV (unsigned) / IDIV (signed)**

| حجم الـ operand | المقسوم (Dividend) | خارج القسمة (Quotient) | الباقي (Remainder) |
|---|---|---|---|
| 8-bit | AX | **AL** | **AH** |
| 16-bit | DX:AX | **AX** | **DX** |

القسمة على صفر أو خارج قسمة مش داخل في المدى بيسبب **divide error interrupt**.

## 3. العمليات المنطقية

| التعليمة | العملية |
|---|---|
| **AND** | bitwise AND — بتستخدم لقناع/تصفير bits |
| **OR** | bitwise OR — بتستخدم لضبط bits |
| **XOR** | bitwise XOR — بتستخدم لقلب bits؛ وXOR reg, reg بتصفّر الـ register |
| **NOT** | bitwise complement (مش بتأثر على الـ flags) |
| **TEST** | بتعمل AND لكن مش بتخزن النتيجة؛ الـ flags بس هي اللي بتتغير |

**TEST** بالنسبة لـ AND زي **CMP** بالنسبة لـ SUB.

## 4. الـ Shifts والـ Rotates

| التعليمة | التأثير |
|---|---|
| **SHL / SAL** | Shift left؛ الـ bits الفاضية بتبقى 0؛ بتضرب في 2 لكل shift |
| **SHR** | Logical shift right؛ الـ bits الفاضية بتبقى 0؛ بتقسم الـ unsigned على 2 |
| **SAR** | Arithmetic shift right؛ الـ sign bit بيتنسخ، فبت preserv الإشارة |
| **ROL** | Rotate left؛ الـ bits اللي بتخرج من الشمال بتدخل من اليمين |
| **ROR** | Rotate right؛ الـ bits اللي بتخرج من اليمين بتدخل من الشمال |
| **RCL / RCR** | Rotate through the carry flag |

عدد الـ shift إما 1 أو موجود في **CL**. الـ shifts بتأثر على CF وOF وSF وZF وPF.

**أمثلة (متحققة):**

    AL = 95H, SHR AL,3  → 12H
    AL = 95H, SHL AL,2  → 54H
    AL = 36H, SAR AL,1  → 1BH
    AL = 64H, ROR AL,2  → 19H

## 5. الـ Flags بعد الحساب

- **CF** — carry out من الـ MSB (unsigned overflow/borrow).
- **ZF** — النتيجة صفر.
- **SF** — النتيجة سالبة (MSB = 1).
- **OF** — signed overflow.
- **PF** — even parity للـ low byte.
- **AF** — carry من bit 3 إلى bit 4 (بيستخدم في BCD).

**INC/DEC مش بيأثروا على CF**، ودي حاجة بتفاجئ طلاب كتير.

## 6. الـ Conditional Jumps

الـ conditional jump بتفحص flags اتعملت من تعليمة سابقة (عادةً CMP أو TEST).

| الـ Jump | الشرط |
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

## 7. الـ Loops

**LOOP label** بتعمل تلقائياً:

1. تنقص **CX**.
2. تقفز للـ label لو CX ≠ 0.

وهي مكافئة لـ DEC CX وبعدها JNZ. ولو CX بدأت من 0، الـ LOOP هتلف حواليها لـ 65,535 تكرار — وده bug كلاسيكي.

## 8. الـ Procedures والـ Interrupts

- **CALL** بتدفع return address وتقفز.
- **RET** بتشيل return address.
- **INT n** بتستدعي interrupt رقم n؛ والـ CPU بتدفع FLAGS وCS وIP، وبعدين تقفز للـ vector.
- **IRET** بتستعيد IP وCS وFLAGS.

## 9. أمثلة حسابية محلولة

**ADD AL, BL** مع AL = F5H وBL = 0BH:

    F5 + 0B = 100H → AL = 00H, CF = 1

**SUB AX, BX** مع AX = 56BCH وBX = 47CDH:

    56BC − 47CD = 0EEFH, CF = 0

**ADC AL, BL** مع AL = 35H وBL = 25H وCF = 1:

    35 + 25 + 1 = 5BH

**SBB AL, BL** مع AL = 85H وBL = 95H وCF = 1:

    85 − 95 − 1 = EFH (حصل borrow)

**MUL BL** مع AL = 25H وBL = 15H:

    25H × 15H = 0309H → AX = 0309H

**DIV BL** مع AX = 0095H وBL = 15H:

    95H ÷ 15H = 7 والباقي 2 → AL = 07H, AH = 02H`,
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
