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
- Two’s complement negation: اعكس كل الـ bits وضيف 1.

## 7. الحساب الثنائي خطوة بخطوة

**قواعد الجمع:** \`0+0=0\`، \`1+0=1\`، \`0+1=1\`، \`1+1=10\` (اكتب 0 وcarry 1)، \`1+1+1=11\` (اكتب 1 وcarry 1).

اجمع \`1011\` و\`0110\` (11 + 6):

      1 0 1 1
    + 0 1 1 0
    ---------
      1 0 0 0 1

الناتج في 4 bits هو \`0001\` مع **carry out** قيمته 1. لو قرأته unsigned 4-bit القيمة المخزنة 1؛ ولو حسبت الـ carry الإجابة 17.

**الطرح بجمع الـ two’s complement:** احسب \`A − B\` كـ \`A + (two’s complement of B)\` و**ارمي الـ carry out الأخير**.

\`7 − 3\` في 4 bits:

    0111
  + 1101   (two's complement of 0011)
  ------
  1 0100   → discard carry → 0100 = 4

\`3 − 7\` في 4 bits:

    0011
  + 1001   (two's complement of 0111)
  ------
    1100   → −4

نفس الـ adder بيجمع ويطرح؛ الطرح بس محتاج يعكس B ويخلي carry-in = 1.

## 8. Sign extension مقابل Zero extension

لما قيمة تتنقل لـ register أوسع، لازم تحافظ على معناها.

- **Zero extension** (unsigned): املأ البتات العليا الجديدة بأصفار.
- **Sign extension** (signed): انسخ **بت الإشارة** في كل بتة عليا جديدة.

\`−52\` في 8 bits هو \`1100 1100\` (CCh).

| الهدف | الامتداد | الناتج |
|---|---|---|
| 16-bit signed | sign-extend | \`1111 1111 1100 1100\` = FF CCh |
| 16-bit unsigned | zero-extend | \`0000 0000 1100 1100\` = 00 CCh |

القيمة الموقعة لازم تبقى FFCC؛ وكتابة 00CC هتحوّل −52 إلى +204. تعليمات 8086 زي \`CBW\` (byte→word) و\`CWD\` (word→doubleword) بتعمل sign extension تلقائيًا.

**Truncation** العكس وخطر: إسقاط البتات العليا بيغيّر القيمة إلا لو الرقم داخل في المدى.

## 9. العمليات البتية والـ Masks

| العملية | التأثير | الاستخدام |
|---|---|---|
| **AND** | بيسيب البتات اللي الماسك فيها 1، وبيصفّر اللي فيه 0 | استخراج field أو اختبار بتة |
| **OR** | بيشغّل البتات اللي الماسك فيها 1 | تشغيل flags |
| **XOR** | بيعكس البتات اللي الماسك فيها 1 | Toggle للبتات |
| **NOT** | بيعكس كل بتة | One’s complement |
| **SHL / SAL** | إزاحة شمال مع تعبئة 0 | الضرب في 2ⁿ |
| **SHR** | إزاحة يمين مع تعبئة 0 | قسمة **unsigned** على 2ⁿ |
| **SAR** | إزاحة يمين مع نسخ بت الإشارة | قسمة **signed** على 2ⁿ |

أمثلة بـ \`AL = 1011 0110\`:

- \`AND AL, 0Fh\` → \`0000 0110\`: بيسيب الـ nibble السفلي.
- \`OR AL, 80h\` → بيشغّل البتة العليا.
- \`XOR AL, 0FFh\` → \`0100 1001\`: one’s complement.
- \`XOR AX, AX\` → 0: أسرع طريقة لتصفير register.
- \`SHL AL, 1\` → \`0110 1100\` مع carry out = 1.

**ASCII وBCD.** الحرف \`'0'\` هو \`30h\`، و\`'9'\` هو \`39h\`، فالرقم يساوي كود ASCII ناقص \`30h\`. و\`'A'\` هو \`41h\`. في **packed BCD**، البايت الواحد بيشيل رقمين عشريين، فـ \`95\` هو \`1001 0101\`. والـ packed BCD مش نفس الـ binary: \`95h\` في BCD معناها خمسة وتسعون، لكن \`95h\` كـ binary = 149.

## 10. تحويلات محلولة وفحص الـ Overflow

**من −100 إلى 8-bit two’s complement:**

1. \`100 = 0110 0100\`
2. اقلب → \`1001 1011\`
3. ضيف 1 → \`1001 1100\` = 9Ch

**الرجوع من 9Ch:** بت الإشارة 1، فاقلب وضيف 1: \`0110 0011 + 1 = 0110 0100 = 100\`؛ والقيمة −100.

**جدول قرار الـ Overflow في الجمع الموقّع:**

| إشارة A | إشارة B | إشارة الناتج | Overflow؟ |
|---|---|---|---|
| + | + | + | لأ |
| + | + | − | **أيوه** |
| − | − | − | لأ |
| − | − | + | **أيوه** |
| mixed | mixed | أي حاجة | لأ |

**Carry مقابل Overflow.** الـ carry out بخصوص المدى **unsigned**؛ والـ overflow flag بخصوص المدى **signed**. \`200 + 100\` في 8 bits بيشغّل carry ويخزن 44، لكنه مش signed overflow لو فسرت المعاملات كـ signed. و\`100 + 50\` بيشغّل overflow (150 > 127) وممكن يشغّل carry أو لأ. الـ flagين بيجاوبوا على سؤالين مختلفين.

**حالة خاصة:** عكس −128 في 8 bits بيرجع −128 تاني، لأن +128 مش ممثل. العملية بتعمل overflow رغم إنها شكلها بسيطة.

## 11. فخاخ الامتحان

- رقم hex واحد = **4 bits بالظبط**؛ وجمّع من **اليمين** لما تحول من binary لـ hex.
- المدى الموقّع **غير متماثل**: −128 … 127، مش −127 … 127.
- فيه **صفر واحد** في two’s complement، لكن صفرين في sign–magnitude وone’s complement.
- **Carry ≠ overflow.** الـ carry unsigned؛ والـ overflow signed.
- **Sign extension ≠ zero extension**؛ استخدم sign extension للقيم الموقعة.
- \`SHR\` إزاحة منطقية (تعبئة 0)؛ و\`SAR\` حسابية (تنسخ الإشارة).
- **BCD ≠ binary.** \`25h\` في BCD خمسة وعشرين؛ وكـ binary 37.
- عكس أصغر قيمة سالبة (−128، −32768) بيعمل overflow.
`,
    examples: [
      {
        title: 'Bit masks and packed BCD',
        kind: 'problem',
        caption: 'Apply logical masks, then decode a BCD byte.',
        captionAr: 'طبّق الأقنعة المنطقية، وبعدين فك بايت BCD.',
        solution: `Start with \`AL = 1011 0110\`.

1. \`AND AL, 0Fh\` → \`0000 0110\` = 06H. AND keeps only the bits where the mask has 1, so the low nibble survives and the high nibble is cleared.
2. \`OR AL, 80h\` → sets bit 7, giving \`1011 0110\` (it was already 1, so no visible change).
3. \`XOR AL, 0FFh\` → \`0100 1001\` = 49H. XOR with all ones is a one's complement.
4. \`TEST AL, 01h\` checks bit 0 without changing AL: ZF = 1 when the bit is 0.

Now decode the packed BCD byte \`95H = 1001 0101\`:

- high nibble \`1001\` = 9
- low nibble \`0101\` = 5
- so the byte means **ninety-five**.

But the same bit pattern read as binary is \`128 + 16 + 4 + 1 = 149\`. **BCD is a decimal encoding, not a number base** — this is the trap. To add BCD correctly you add as binary and then run \`DAA\` (decimal adjust after addition) to fix nibbles that exceeded 9.`,
        solutionAr: `ابدأ بـ \`AL = 1011 0110\`.

1. \`AND AL, 0Fh\` → \`0000 0110\` = 06H. الـ AND بيسيب البتات اللي الماسك فيها 1، فالـ nibble السفلي بيفضل والعلوي بيتصفّر.
2. \`OR AL, 80h\` → بيشغّل البتة 7، فتدّي \`1011 0110\` (كانت 1 أصلًا، فمفيش تغيير ظاهر).
3. \`XOR AL, 0FFh\` → \`0100 1001\` = 49H. الـ XOR مع كل الآحاد = one's complement.
4. \`TEST AL, 01h\` بتفحص البتة 0 من غير ما تغيّر AL: ZF = 1 لما البتة تبقى 0.

دلوقتي فك بايت الـ packed BCD \`95H = 1001 0101\`:

- الـ nibble العلوي \`1001\` = 9
- الـ nibble السفلي \`0101\` = 5
- فالبايت معناه **خمسة وتسعين**.

لكن نفس نمط البتات لو قريته binary = \`128 + 16 + 4 + 1 = 149\`. **BCD ترميز عشري، مش نظام عدّ** — وده الفخ. عشان تجمع BCD صح، بتجمع binary وبعدين تشغّل \`DAA\` (decimal adjust after addition) عشان تصلّح الـ nibbles اللي عدّت 9.`,
      },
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
- الـ stack بيستخدم في **procedure calls** و**interrupts** والتخزين المؤقت.

## 8. العنوان الفيزيائي خطوة بخطوة

القانون \`physical = segment × 10H + offset\` معناه عمليًا "زحزح 4 bits شمال، وبعدين اجمع". اشتغل بالـ hex، مش بالعشري:

| Segment | Offset | Segment × 10H | Physical |
|---|---|---|---|
| \`1234H\` | \`0010H\` | \`12340H\` | \`12350H\` |
| \`2000H\` | \`0100H\` | \`20000H\` | \`20100H\` |
| \`0000H\` | \`FFFFH\` | \`00000H\` | \`0FFFFH\` |
| \`FFFFH\` | \`FFFFH\` | \`FFFF0H\` | \`10FFEFH\` |

الصف الأخير هو المفاجأة المهمة: \`FFFF:FFFF\` محتاج **21 bit**، لكن ناقل عنوان الـ 8086 فيه 20 bit بس، فالعنوان بيلف (**wraps around**) على الشريحة لـ \`0FFEFH\`. دي مشكلة خط **A20** الشهيرة.

**أزواج كتير بتشير لنفس البايت.** \`1000:0010\` و\`1001:0000\` و\`0FFF:0020\` كلهم بيدّوا \`10010H\`. الـ segments **بتتراكب**: الـ segment التاني بيبدأ بعد 16 بايت بس من الأول، مش بعد 64 KB. يعني "الـ segment" مش بيملك منطقة ثابتة 64 KB — هو مجرد base، والـ offset بيتجمع عليه.

نتيجتين للامتحان:

- نفس العنوان الفيزيائي له **أكتر من تمثيل segment:offset**؛ فسؤال "هل العنوان ده فريد؟" إجابته *لأ*.
- تمثيل \`segment:offset\` بيتكتب بنقطتين، والعنوان الفيزيائي دايمًا **20 bit** (خمس خانات hex).

**المسألة العكسية — هات الـ offset:** لو \`DS = 3A00H\` والعنوان الفيزيائي \`3A123H\`، يبقى الـ offset = \`3A123H − 3A000H = 0123H\`.

## 9. الـ Flags خطوة بخطوة

الـ flags بتات فردية في register الـ FLAGS (16-bit)، وكل تعليمة بتحدّث بعضها بس. تتبع \`ADD AL, BL\` مع \`AL = 0F0H\` و\`BL = 20H\`:

    AL = 1111 0000
    BL = 0010 0000
    ----------------
         1 0001 0000   → AL = 10H, carry out = 1

الناتج \`10H\` = 16.

| Flag | القيمة | ليه |
|---|---|---|
| **CF** | 1 | فيه carry طلع من البتة 7 |
| **ZF** | 0 | الناتج مش صفر |
| **SF** | 0 | البتة 7 في الناتج 8-bit هي 0 |
| **PF** | 0 | \`0001 0000\` فيها 1 واحد → parity فردي |
| **AF** | 0 | مفيش carry من البتة 3 للبتة 4 |
| **OF** | 0 | المعاملان "موجبان" كـ signed، والناتج موجب |

دلوقتي \`ADD AL, BL\` مع \`AL = 7FH\` و\`BL = 01H\`:

    0111 1111 + 0000 0001 = 1000 0000 = 80H

لو فسرتها signed: \`+127 + 1 = −128\`؛ موجب + موجب = سالب، يبقى **OF = 1**. لكن **CF = 0**، لأن مفيش carry طلع من البايت. ده أوضح مثال إن **CF وOF مستقلين**.

الـ \`SUB\` بيشغّل CF كـ **borrow**: \`05H − 07H\` بيدّي \`FEH\` مع \`CF = 1\` و\`SF = 1\`.

الـ \`CMP\` هو طرح بيحدّث الـ flags بس. \`CMP AL, 5\` بعديه \`JE\` بيقفز لما \`AL = 5\`، لأن \`ZF = 1\`.

**PF بخصوص البايت السفلي بس**، وبيتشغّل لما عدد البتات 1 يكون **زوجي** — فخ سهل لأن اسمها *parity* لكنها بتتشغّل على parity **زوجي**.

## 10. الـ Stack خطوة بخطوة

الـ stack منطقة **LIFO** في SS. وSP بيشير دايمًا لآخر word اتحطت.

البداية: \`SS = 1000H\`، \`SP = 0100H\`، فقمة الـ stack عند \`10100H\`.

**\`PUSH AX\` و\`AX = 1234H\`:**

1. \`SP = 0100H − 2 = 00FEH\`
2. خزّن \`1234H\` عند \`SS:00FEH\` (البايت السفلي \`34H\` عند \`100FEH\`، والعالي \`12H\` عند \`100FFH\`).

**\`PUSH BX\` تاني و\`BX = 5678H\`:** \`SP = 00FCH\`، والذاكرة عند \`100FCH\` فيها \`5678H\`.

**\`POP CX\`:** اقرأ الـ word عند \`SS:SP\` (\`5678H\`)، وبعدين \`SP = 00FEH\`. و**\`POP DX\`:** اقرأ \`1234H\`، و\`SP = 0100H\`.

لو دفعت وسحبت نفس عدد الـ words، SP بترجع بالظبط — وعشان كده الإجراءات بتتوازن.

تلات حقائق عن الـ stack بتيجي في الأسئلة:

- PUSH/POP بيتحركوا بمقدار **2**، لأن stack الـ 8086 **word-oriented**.
- PUSH بيخزن **البايت العالي عند العنوان الأعلى** (little-endian word order).
- \`PUSH\` لـ immediate و\`PUSH\` لـ segment register قانونيين؛ لكن \`POP CS\` **مش** قانوني.
- \`CALL\` بيدفع **return address** (IP، وCS في الـ far calls)؛ و\`RET\` بيسحبها. و\`INT\` بيدفع **FLAGS ثم CS ثم IP** بالترتيب ده، وعشان كده \`IRET\` بيرجّع التلاتة.

## 11. BIU وEU والـ Instruction Queue

الـ 8086 فيه وحدتين مستقلتين، فبيـ**fetch التعليمة الجاية وهو بينفّذ الحالية**.

- الـ **BIU** بيملأ **queue** بحجم **6 bytes**. في 8086 الـ queue 6 bytes؛ وفي 8088، بناقل خارجي 8-bit، بيكون 4 bytes.
- الـ **EU** بيقرأ التعليمات من الـ queue، ويفكها وينفذها.
- لو الـ EU نفّذ jump أو call، الـ queue بيبقى فيه بايتات قديمة وبيتم **flush** — فميزة الـ prefetch بتختفي. عشان كده الـ loops الضيقة اللي فيها jumps قليلة بتشتغل أسرع.

دي مش pipelining كامل (مفيش تداخل بين مراحل *التنفيذ*)، لكنها أول خطوة ناحيته. الـ bus مشترك، فلما الـ EU يحتاج الذاكرة الـ BIU بيوقف الـ fetching؛ وده بيتسبب في **wait states** لو الذاكرة بطيئة.

## 12. فخاخ الامتحان

- العنوان الفيزيائي = \`segment × 10H + offset\`؛ والـ segment ممكن يبدأ عند **أي** paragraph boundary (مضاعف 16)، فالـ segments **بتتراكب**.
- الـ registers 16-bit لكن ناقل العنوان 20-bit — يعني **الـ registers لوحدها مش قادرة تشيل عنوان فيزيائي**.
- \`SP\` هو **offset داخل SS**، مش عنوان فيزيائي.
- \`PUSH\` **بتنقص** SP الأول؛ و\`POP\` **بتقرأ وبعدين تزيد**. عكس الترتيب بيكسر أي سؤال تتبع.
- \`CS\` مينفعش تتحمل بـ \`MOV\` أو \`POP\`؛ بتتغير عن طريق \`JMP\` و\`CALL\` و\`RET\` والـ interrupts.
- \`IP\` كمان مينفعش تتقرأ أو تتكتب مباشرة بـ \`MOV\` — بتتغير بتعليمات الـ control flow.
- **CF = carry/borrow غير موقّع؛ OF = signed overflow.** \`7FH + 1\` بيشغّل OF مش CF.
- **PF = 1 لما عدد البتات 1 يكون زوجي** في البايت السفلي.
- الـ stack بينمو **لتحت**، ناحية العناوين الأقل.
`,
    examples: [
      {
        title: 'Physical address and a stack trace',
        kind: 'problem',
        caption: 'Convert segment:offset and follow PUSH/POP.',
        captionAr: 'حوّل segment:offset وتابع PUSH/POP.',
        solution: `**Part 1 — physical address.** Given \`DS = 2A00H\` and \`SI = 0134H\`:

\`2A00H × 10H = 2A000H\`, then \`2A000H + 0134H = 2A134H\`.

The address has five hex digits, confirming it is a 20-bit value. Note that \`2A00:0134\` and \`2A10:0024\` name the **same byte**, because segments overlap every 16 bytes.

**Part 2 — stack.** Start with \`SS = 3000H\`, \`SP = 0100H\`; the top of stack is \`30100H\`.

1. \`PUSH AX\` with \`AX = 1111H\`: \`SP = 00FEH\`, \`1111H\` stored at \`3000:00FE\`.
2. \`PUSH BX\` with \`BX = 2222H\`: \`SP = 00FCH\`, \`2222H\` stored at \`3000:00FC\`.
3. \`POP CX\`: \`CX = 2222H\`, then \`SP = 00FEH\`.
4. \`POP DX\`: \`DX = 1111H\`, then \`SP = 0100H\`.

The order proves **LIFO**: the last value pushed (BX) is the first popped. SP returns to 0100H because two pushes were matched by two pops.`,
        solutionAr: `**الجزء الأول — العنوان الفيزيائي.** لو \`DS = 2A00H\` و\`SI = 0134H\`:

\`2A00H × 10H = 2A000H\`، وبعدين \`2A000H + 0134H = 2A134H\`.

العنوان خمس خانات hex، وده بيأكد إنه قيمة 20-bit. لاحظ إن \`2A00:0134\` و\`2A10:0024\` بيشيروا **لنفس البايت**، لأن الـ segments بتتراكب كل 16 بايت.

**الجزء التاني — الـ stack.** ابدأ بـ \`SS = 3000H\` و\`SP = 0100H\`؛ فقمة الـ stack عند \`30100H\`.

1. \`PUSH AX\` و\`AX = 1111H\`: \`SP = 00FEH\`، و\`1111H\` اتخزن عند \`3000:00FE\`.
2. \`PUSH BX\` و\`BX = 2222H\`: \`SP = 00FCH\`، و\`2222H\` اتخزن عند \`3000:00FC\`.
3. \`POP CX\`: \`CX = 2222H\`، وبعدين \`SP = 00FEH\`.
4. \`POP DX\`: \`DX = 1111H\`، وبعدين \`SP = 0100H\`.

الترتيب بيثبت **LIFO**: آخر قيمة اتدفعت (BX) هي أول واحدة اتسحبت. وSP رجعت 0100H لأن دفعتين اتقابلوا بسحبتين.`,
      },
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

الـ segment registers مينفعش تتحمل بقيمة immediate مباشرة؛ حمّل general register الأول، وبعدين انقلها إلى DS.

## 8. الـ Effective Address خطوة بخطوة

الـ **effective address (EA)** هو الـ offset اللي بيتحسب جوه الأقواس: base + index + displacement. أما الـ **segment** فبيتحدد لوحده.

لو \`BX = 1000H\`، \`BP = 2000H\`، \`SI = 0200H\`، \`DI = 0300H\`، \`DS = 2000H\`، \`SS = 3000H\`:

| التعليمة | EA | Segment | Physical |
|---|---|---|---|
| \`MOV AX, [BX+4]\` | \`1004H\` | DS | \`20000H + 1004H = 21004H\` |
| \`MOV AX, [BP+4]\` | \`2004H\` | **SS** | \`30000H + 2004H = 32004H\` |
| \`MOV AX, [BX+SI]\` | \`1200H\` | DS | \`21200H\` |
| \`MOV AX, [BP+DI+8]\` | \`2308H\` | **SS** | \`32308H\` |
| \`MOV AX, [SI]\` | \`0200H\` | DS | \`20200H\` |

القاعدة اللي تتخزن: **BP (وأي حاجة متجمعة مع BP) افتراضيًا SS؛ وأي حاجة تانية افتراضيًا DS.** والـ override prefix زي \`MOV AX, SS:[BX]\` أو \`MOV AX, DS:[BP]\` بيغيّرها للتعليمة دي بس.

التوليفات القانونية محدودة. تقدر تجمع **base واحد** (BX أو BP) و**index واحد** (SI أو DI) زائد displacement. أما \`[BX+BP]\` و\`[SI+DI]\` فـ**غير قانونيين** — مينفعش تجمع baseين أو indexين.

## 9. LEA مقابل MOV

الـ \`LEA\` (Load Effective Address) بيحسب الـ **offset** ويخزنه، من غير ما يلمس الذاكرة:

    LEA SI, [BX+4]      ; SI = BX + 4 (عنوان)
    MOV SI, [BX+4]      ; SI = محتوى الذاكرة عند BX+4

الفرق بين السطرين هو الأقواس. الـ \`LEA\` هو الطريقة الوحيدة لحساب عنوان حسابيًا من غير قراءة ذاكرة، وهو أسرع من \`MOV SI, BX\` + \`ADD SI, 4\` لأن الجمع جزء من التعليمة.

الـ \`OFFSET\` عامل **وقت التجميع (assembler-time)**: \`MOV SI, OFFSET msg\` بيحط عنوان الـ label مباشرة في التعليمة. و\`LEA SI, msg\` بيحسب نفس العنوان وقت التشغيل. استخدم \`OFFSET\` للـ labels البسيطة في نفس الـ segment، و\`LEA\` لما العنوان لازم يتحسب.

## 10. الـ Directives وتخطيط الذاكرة

الـ Directives بتحجز ذاكرة وتهيّئها، ومش بتولّد تعليمات CPU.

    num   DB 10              ; 1 byte  = 0AH
    val   DW 1234H           ; 2 bytes = 34H ثم 12H
    arr   DW 100, 200, 300   ; 6 bytes
    buf   DB 5 DUP(0)        ; 5 بايتات أصفار
    name  DB 'AB'            ; 41H, 42H
    const EQU 64             ; مفيش ذاكرة خالص

الـ 8086 **little-endian**: البايت السفلي للـ word بيقعد عند العنوان الأقل. فـ \`DW 1234H\` بيخزن \`34H\` الأول وبعده \`12H\`.

الـ \`DUP\` بيكرر قيمة: \`DB 10 DUP(?)\` بيحجز عشرة بايتات من غير تهيئة (\`?\` معناها "مفيش قيمة ابتدائية"). ودي طريقة تعريف الـ arrays والـ buffers.

الأحجام مهمة: \`DW 100\` بيخزن \`64H\` كبايتين \`64H 00H\`، مش كحروف ASCII \`'1' '0' '0'\`. أما تخزين نص فيحتاج \`DB '100'\` (\`31H 30H 30H\`). خلط الاتنين أشهر سبب لكلام غريب على الشاشة.

## 11. استدعاء Procedure خطوة بخطوة

    CALL SUBR        ; near call
    ...
    SUBR PROC
        PUSH AX
        MOV AX, 0
        POP AX
        RET
    SUBR ENDP

عند \`CALL SUBR\`، و\`CS = 1000H\` و\`IP = 0200H\`:

1. الـ CPU يكون قدقدّم IP بعد الـ \`CALL\`، خلينا نقول \`IP = 0203H\`.
2. **يدفع IP** (\`0203H\`) — في الـ **near** call بيتدفع IP بس؛ \`SP = SP − 2\`.
3. يحمّل \`IP\` بـ offset الـ \`SUBR\` (في نفس الـ segment).
4. الـ \`RET\` بيسحب \`0203H\` ويرجّعها لـ IP، فالتنفيذ يكمل بعد الـ call.

الـ **far** call بيدفع **CS ثم IP** (\`SP = SP − 4\`) وبعدين يحمّل CS جديدة. و\`RETF\` بيسحب الاتنين.

جوه \`SUBR\`، \`PUSH AX … POP AX\` بيحافظ على AX خلال الإجراء. نمط الحفظ والاسترجاع ده هو سبب ضرورة توازن SP: لو procedure دفعت مرتين وسحبت مرة، كل \`RET\` بعدها هيرجع لعنوان غلط والبرنامج هيكراش.

## 12. الـ Interrupts خطوة بخطوة

الـ interrupt هو **call إجباري** (من hardware أو software) لـ handler ثابت.

- \`INT n\` بيدفع **FLAGS** ثم **CS** ثم **IP** (6 بايتات)، وبيصفّر **IF** و**TF**، ويقفز للـ handler.
- عنوان الـ handler بيتقرأ من **interrupt vector table** في أول الذاكرة: الـ vector بتاع \`INT n\` عند \`0000:(n × 4)\`. وبيشيل 4 بايتات — IP الأول ثم CS.
- الـ \`IRET\` بيسحب IP وCS وFLAGS، وبيرجّع البرنامج المتقطع بالظبط.

مثال: \`INT 21H\` بيستخدم vector \`21H × 4 = 84H\`، فـ IP بتاعه عند \`0000:0084H\` وCS عند \`0000:0086H\`.

الفروق عن \`CALL\`:

| | \`CALL\` | \`INT n\` |
|---|---|---|
| اللي بيتدفع | return address | FLAGS + return address |
| الوجهة | عنوان في البرنامج | vector من الجدول |
| تعليمة الرجوع | \`RET\` / \`RETF\` | \`IRET\` |
| علم IF | ما بيتغيرش | **بيتصفّر** (الـ interrupts بتتعطل) |

الـ 8086 كمان عنده **hardware interrupts** (NMI على الطرف 6، وINTR عن طريق 8259) و**exceptions** زي القسمة على صفر (\`INT 0\`). وكلهم بينتهوا بـ \`IRET\`.

## 13. فخاخ الامتحان

- **memory-to-memory ممنوع دايمًا**؛ لازم register في النص.
- الـ operands لازم يكونوا **نفس الحجم**. \`MOV AL, BX\` غلط؛ استخدم \`MOV AX, BX\` أو \`MOV AL, BL\`.
- \`MOV CS, …\` و\`MOV …, IP\` غير قانونيين؛ \`CS\`/\`IP\` بيتغيروا بتعليمات الـ control flow بس.
- **الـ segment registers مينفعش تاخد immediate**: \`MOV DS, 1000H\` غلط. استخدم \`MOV AX, 1000H\` بعدين \`MOV DS, AX\`.
- في \`[BP+…]\` الـ segment الافتراضي **SS**، مش DS.
- \`[BX+BP]\` و\`[SI+DI]\` توليفات **غير قانونية**.
- \`LEA\` بيحمّل الـ **عنوان**؛ و\`MOV\` مع الأقواس بيحمّل **المحتوى**.
- \`DW\` بيخزن **word ثنائي** (little-endian)؛ و\`DB '12'\` بيخزن **حروف ASCII**. مش بدائل لبعض.
- \`PUSH\` لـ **byte** مش موجود في 8086؛ words بس.
- \`INT n\` بيدفع **تلات** registers وبيترجع بـ \`IRET\`، مش \`RET\`.
`,
    examples: [
      {
        title: 'Memory layout and LEA',
        kind: 'problem',
        caption: 'Read little-endian bytes and distinguish address from content.',
        captionAr: 'اقرأ بايتات little-endian وفرّق بين العنوان والمحتوى.',
        solution: `Assume the data segment starts at offset 0000H:

    val  DW 1234H       ; 0000: 34 12
    arr  DW 100, 200    ; 0002: 64 00 C8 00
    name DB 'AB'        ; 0006: 41 42

Because the 8086 is **little-endian**, \`DW 1234H\` stores \`34H\` at the lower address and \`12H\` at the next one.

- \`MOV AX, val\` loads the **contents**: \`AX = 1234H\`.
- \`MOV AX, [val]\` is the same access written explicitly.
- \`LEA SI, val\` loads the **offset**: \`SI = 0000H\`.
- \`LEA DI, [SI+2]\` gives \`DI = 0002H\`, the address of \`arr\`.
- \`MOV AX, [DI]\` loads \`AX = 0064H\` = 100, the first element of \`arr\`.

The size of each element matters: \`arr\` is an array of **words**, so the second element is at \`arr + 2\`, not \`arr + 1\`. In a byte array you would add 1 per element.`,
        solutionAr: `بفرض إن الـ data segment بيبدأ عند offset 0000H:

    val  DW 1234H       ; 0000: 34 12
    arr  DW 100, 200    ; 0002: 64 00 C8 00
    name DB 'AB'        ; 0006: 41 42

بما إن الـ 8086 **little-endian**، فـ \`DW 1234H\` بيخزن \`34H\` عند العنوان الأقل و\`12H\` اللي بعده.

- \`MOV AX, val\` بيحمّل **المحتوى**: \`AX = 1234H\`.
- \`MOV AX, [val]\` نفس الوصول لكن مكتوب صريح.
- \`LEA SI, val\` بيحمّل **الـ offset**: \`SI = 0000H\`.
- \`LEA DI, [SI+2]\` بيدّي \`DI = 0002H\`، عنوان \`arr\`.
- \`MOV AX, [DI]\` بيحمّل \`AX = 0064H\` = 100، أول عنصر في \`arr\`.

حجم كل عنصر مهم: \`arr\` مصفوفة **words**، فالعنصر التاني عند \`arr + 2\`، مش \`arr + 1\`. وفي مصفوفة بايتات كنت هتزيد 1 لكل عنصر.`,
      },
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

    95H ÷ 15H = 7 والباقي 2 → AL = 07H, AH = 02H

## 10. أنهي flags بتغيّرها كل تعليمة؟

مش كل تعليمة بتحدّث كل الـ flags، وأسئلة الامتحان بتحب الاستثناءات.

| التعليمة | CF | OF | ZF/SF/PF |
|---|---|---|---|
| \`ADD\`, \`SUB\`, \`CMP\` | ✓ | ✓ | ✓ |
| \`ADC\`, \`SBB\` | ✓ | ✓ | ✓ |
| \`INC\`, \`DEC\` | **بدون تغيير** | ✓ | ✓ |
| \`NEG\` | ✓ (صفر إلا لو المعامل 0) | ✓ | ✓ |
| \`MUL\`, \`IMUL\` | ✓ (لو النصف الأعلى ≠ 0) | ✓ | غير معرّفة |
| \`DIV\`, \`IDIV\` | غير معرّفة | غير معرّفة | غير معرّفة |
| \`AND\`, \`OR\`, \`XOR\`, \`TEST\` | **CF = 0 و OF = 0** | 0 | ✓ |
| \`NOT\` | **ما بتأثرش على أي flag** | — | — |
| \`SHL\`, \`SHR\`, \`SAR\` | ✓ | ✓ | ✓ |
| \`ROL\`, \`ROR\` | ✓ | ✓ | ما بتتأثرش |

الـ \`INC\`/\`DEC\` بيسيبوا CF زي ما هو عشان يستخدموا جوه loops متعددة الكلمات من غير ما يدمروا carry. و\`XOR AX, AX\` بيصفّر CF وOF وflags الناتج كلهم — وعشان كده هو الطريقة المعتادة لتصفير register.

## 11. الحساب متعدد الكلمات خطوة بخطوة

عشان تجمع رقمين 32-bit متخزنين كأزواج high:low، اربط \`ADD\` بـ \`ADC\`:

    ; (DX:AX) = 1234:5678H، و(CX:BX) = 0000:9ABCH
    ADD AX, BX      ; الكلمات السفلية: 5678H + 9ABCH = F134H، CF = 1
    ADC DX, CX      ; الكلمات العليا: 1234H + 0000H + 1 = 1235H

الناتج \`DX:AX = 1235:F134H\`، وهو \`12345678H + 9ABCH\`.

والطرح بيستخدم \`SUB\` بعدين \`SBB\`:

    SUB AX, BX      ; الـ borrow بينتقل لـ CF
    SBB DX, CX      ; بيضم الـ borrow ده

ده بيشتغل لأن **CF هو الجسر الوحيد بين الكلمتين**. لو نسيت الـ \`ADC\`/\`SBB\` واستخدمت \`ADD\`/\`SUB\` على النصين، الناتج هيبقى غلط بواحد كل مرة الكلمة السفلية تعمل carry.

## 12. الـ Jumps الموقّعة مقابل غير الموقّعة

نفس المقارنة محتاجة **jumps مختلفة** حسب التفسير.

لو \`AL = 0FFH\` و\`BL = 01H\`، ونفّذت \`CMP AL, BL\`:

- **Unsigned**: \`255 > 1\`، فـ \`JA\` بيقفز و\`JB\` لأ.
- **Signed**: \`−1 < 1\`، فـ \`JL\` بيقفز و\`JG\` لأ.

يعني بعد \`CMP\`:

| السؤال | Unsigned | Signed |
|---|---|---|
| أكبر؟ | \`JA\` (CF=0 وZF=0) | \`JG\` (ZF=0 وSF=OF) |
| أكبر أو يساوي؟ | \`JAE\` (CF=0) | \`JGE\` (SF=OF) |
| أصغر؟ | \`JB\` (CF=1) | \`JL\` (SF≠OF) |
| أصغر أو يساوي؟ | \`JBE\` (CF=1 أو ZF=1) | \`JLE\` (ZF=1 أو SF≠OF) |
| يساوي؟ | \`JE\` | \`JE\` |

**jumps المساواة مشتركة**؛ اللي بيختلف هي jumps الترتيب بس. اختيار \`JA\` لبيانات موقّعة من أشهر أخطاء الامتحان، لأن الـ flags شكلها معقول لكن معناها مقارنة تانية.

## 13. أنماط الـ Loops

الـ \`LOOP\` هو بالظبط \`DEC CX\` + \`JNZ\`:

    MOV CX, 5
again:
    ...
    LOOP again        ; CX = 4,3,2,1,0 → 5 تكرارات

العدّاد صفر خطر: الـ \`LOOP\` بينقص الأول، فـ CX = 0 بيبقى FFFFH والـ loop بيشتغل **65,536** مرة.

أشكال تانية:

- **\`LOOPE\` / \`LOOPZ\`** — يفضل شغال طول ما \`CX ≠ 0\` **و** \`ZF = 1\`.
- **\`LOOPNE\` / \`LOOPNZ\`** — يفضل شغال طول ما \`CX ≠ 0\` **و** \`ZF = 0\`.
- \`JCXZ label\` — يقفز لو CX صفر أصلًا؛ بيتستخدم كحماية قبل الدخول في loop.

الـ pre-tested loop بيتجنب مشكلة الصفر بـ \`JCXZ\`؛ والـ post-tested loop (النمط اللي فوق) بينفّذ مرة واحدة على الأقل.

## 14. فخاخ الامتحان

- **\`INC\`/\`DEC\` مش بيلمسوا CF**، لكن بيضبطوا ZF وSF وOF.
- \`CMP\` و\`TEST\` بيغيّروا **flags بس** — الـ operands زي ما هم.
- الـ \`MUL\` 8-bit بيكتب في **AX**، فبيمسح AH؛ والـ 16-bit بيكتب **DX:AX**.
- الـ \`DIV\` 8-bit بيقسم **AX** (مش AL) ويسيب الباقي في **AH**.
- \`DIV\` على صفر، أو خارج قسمة أكبر من AL/AX، بيرفع **divide error** interrupt — مش بيضبط flag.
- \`SHL\` بتضرب في 2 لكل إزاحة لكن بتزحّز **CF** بتة بتة.
- \`SHR\` بتعبّي بأصفار وهي للقسمة **unsigned**؛ و\`SAR\` بتنسخ الإشارة وهي للـ **signed**.
- \`ROR\`/\`ROL\` مش بيغيّروا SF ولا ZF ولا PF.
- **\`JA\`/\`JB\` للـ unsigned؛ و\`JG\`/\`JL\` للـ signed.** أما jumps المساواة فواحدة للاتنين.
- \`LOOP\` مع \`CX = 0\` بيشتغل 65,536 مرة، مش صفر.
- \`ADC\`/\`SBB\` مش اختياريين في الحساب متعدد الكلمات — CF هو الـ carry بين النصين.
`,
    examples: [
      {
        title: 'Multi-word addition and signed jumps',
        kind: 'problem',
        caption: 'Chain ADD/ADC, then choose JA or JG correctly.',
        captionAr: 'اربط ADD/ADC، وبعدين اختار JA أو JG صح.',
        solution: `**Part 1 — 32-bit addition.** Add \`DX:AX = 0001:FFFFH\` and \`CX:BX = 0000:0001H\`:

    ADD AX, BX      ; FFFFH + 0001H = 0000H, CF = 1
    ADC DX, CX      ; 0001H + 0000H + 1 = 0002H

Result: \`DX:AX = 0002:0000H\`, which equals 131072 in decimal. If you had used \`ADD DX, CX\` instead of \`ADC\`, the high word would stay 0001 and the result would be wrong by exactly the carry.

**Part 2 — signed vs unsigned.** With \`AL = 0FFH\` and \`BL = 01H\`, execute \`CMP AL, BL\`. The subtraction \`FFH − 01H = FEH\` sets:

- \`CF = 0\` (no borrow, because 255 > 1 unsigned)
- \`SF = 1\` (bit 7 of FEH is 1)
- \`OF = 0\` (no signed overflow)
- \`ZF = 0\`

Now:
- \`JA\` (CF = 0 and ZF = 0) → **jumps**, reading the values as 255 > 1.
- \`JG\` (ZF = 0 and SF = OF) → **does not jump**, because SF = 1 while OF = 0, meaning −1 is not greater than 1.

Same flags, opposite answers — the interpretation, not the comparison, decides the jump.`,
        solutionAr: `**الجزء الأول — جمع 32-bit.** اجمع \`DX:AX = 0001:FFFFH\` و\`CX:BX = 0000:0001H\`:

    ADD AX, BX      ; FFFFH + 0001H = 0000H، CF = 1
    ADC DX, CX      ; 0001H + 0000H + 1 = 0002H

الناتج: \`DX:AX = 0002:0000H\`، وده يساوي 131072 بالعشري. لو استخدمت \`ADD DX, CX\` بدل \`ADC\`، الكلمة العليا هتفضل 0001 والناتج هيبقى غلط بمقدار الـ carry بالظبط.

**الجزء التاني — signed مقابل unsigned.** لو \`AL = 0FFH\` و\`BL = 01H\`، نفّذ \`CMP AL, BL\`. الطرح \`FFH − 01H = FEH\` بيضبط:

- \`CF = 0\` (مفيش borrow، لأن 255 > 1 unsigned)
- \`SF = 1\` (البتة 7 في FEH = 1)
- \`OF = 0\` (مفيش signed overflow)
- \`ZF = 0\`

دلوقتي:
- \`JA\` (CF = 0 وZF = 0) → **بيقفز**، وبيقرأ القيم كـ 255 > 1.
- \`JG\` (ZF = 0 وSF = OF) → **مش بيقفز**، لأن SF = 1 وOF = 0، يعني −1 مش أكبر من 1.

نفس الـ flags وإجابات متعاكسة — التفسير، مش المقارنة، هو اللي بيحدد الـ jump.`,
      },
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
