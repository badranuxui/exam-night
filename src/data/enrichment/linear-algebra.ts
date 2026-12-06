import type { ChapterExtra } from '../../types'

export const linearAlgebraExtras: Record<string, ChapterExtra> = {
  'linear-algebra/c1': {
    summaryAr: `
# المعادلات الخطية والأنظمة

## 1. المعادلات الخطية

المعادلة **الخطية (linear equation)** في المتغيرات x1, x2, …, xn بتكون على الشكل:

    a1x1 + a2x2 + … + anxn = b

- كل متغير بيظهر **لأس واحد (first power)** بس.
- مفيش حاصل ضرب بين متغيرين، ولا جذور، ولا دوال مثلثية.
- الـ **system** هو مجموعة من معادلة خطية واحدة أو أكثر تستخدم نفس المتغيرات.
- الـ **solution** هي tuple من القيم بيحقق **كل** معادلة في نفس الوقت.

**المعنى الهندسي**

- معادلة واحدة في متغيرين → **خط (line)** في المستوى.
- معادلتين في متغيرين → **تقاطع** خطين.
- تلات معادلات في تلات متغيرات → تقاطع تلات مستويات (planes).

## 2. الصيغة المصفوفية (Matrix form)

النظام

    a11x1 + a12x2 = b1
    a21x1 + a22x2 = b2

ممكن يتكتب على شكل **Ax = b**، حيث A هي **coefficient matrix**، وx عمود المتغيرات، وb هو **constant vector**.

الـ **augmented matrix** [A | b] بتحتفظ بالمعاملات والثوابت مع بعض:

    [ a11 a12 | b1 ]
    [ a21 a22 | b2 ]

## 3. عمليات الصفوف الابتدائية

العمليات دي **مش بتغيّر مجموعة الحل**:

1. **Swap** صفين: Ri ↔ Rj.
2. **Multiply** صف في scalar غير صفري: Ri → k·Ri، بشرط k ≠ 0.
3. **Add a multiple** من صف لصف تاني: Ri → Ri + k·Rj.

استخدمها عشان تحذف المتغيرات وتوصل لصيغة مثلثية (echelon form).

## 4. REF وRREF

**Row Echelon Form (REF)**

- كل الصفوف غير الصفرية فوق أي صف كله أصفار.
- الـ **leading entry** (أول رقم غير صفر) في كل صف بيكون على يمين الـ leading entry بتاع الصف اللي فوقه.
- القيم تحت أي leading entry بتكون صفر.

**Reduced Row Echelon Form (RREF)** — هي REF بالإضافة إلى:

- كل leading entry بتكون **1**.
- كل leading entry بتكون **القيمة غير الصفرية الوحيدة** في عمودها.

| REF | RREF |
|---|---|
| نمط السلّم (staircase) | سلّم مع leading 1s |
| أصفار تحت الـ pivots | أصفار فوق وتحت الـ pivots |
| سريعة مع back-substitution | بتديك الحل مباشرة |

## 5. Gaussian مقابل Gauss-Jordan

- **Gaussian elimination** → REF، وبعدين **back-substitution**.
- **Gauss-Jordan elimination** → RREF، فالحل بيتقرأ مباشرة.

الاتنين بيستخدموا عمليات الصفوف الابتدائية بس، فالاتنين بيحافظوا على مجموعة الحل.

## 6. النتائج الثلاث المحتملة

لنظام Ax = b، واحدة بالظبط من الحالات دي صحيحة:

| الحالة | اللي بتشوفه في الـ echelon form | الحل |
|---|---|---|
| **Unique solution** | pivot في كل عمود متغير، ومفيش صف متناقض | حل واحد بالظبط |
| **Infinitely many** | pivots أقل من المتغيرات؛ وفيه **free variable** واحدة على الأقل | عائلة parametric |
| **No solution** | صف على شكل [0 0 … 0 \\| c] مع c ≠ 0 | inconsistent |

الـ **free variable** هي متغير عمودها ملهوش pivot؛ عيّن لها parameter (مثلاً t) وعبّر عن الباقي بدلالتها.

> **قاعدة الامتحان:** عدد الـ pivots = عدد الـ basic variables. والـ free variables = إجمالي المتغيرات − عدد الـ pivots.

## 7. الأنظمة المتجانسة (Homogeneous)

النظام بيكون **homogeneous** لما **b = 0**: Ax = 0.

- بيكون **consistent دايماً** — لأن x = 0 (الحل التافه trivial solution) بيحقق دايماً.
- لو عدد **المتغيرات أكبر من عدد المعادلات**، فبيبقى فيه **عدد لا نهائي** من الحلول تلقائياً (non-trivial solutions موجودة).
- مجموعة حل النظام المتجانس بتكون **subspace** (بتحتوي 0 ومقفولة تحت الجمع والضرب في scalar).

في النظام غير المتجانس، الحل العام بيكون على الشكل:

    x = p + xh

حيث p حل خاص (particular solution) وxh الحل العام للنظام المتجانس Ax = 0.

## 8. المتجهات والتركيبات الخطية

الـ **linear combination** للمتجهات v1, …, vk هي:

    c1v1 + c2v2 + … + ckvk

حيث c1, …, ck أرقام scalar.

- السؤال هل b تركيبة خطية من أعمدة A هو نفس السؤال هل **Ax = b consistent**.
- الـ **span** لمجموعة متجهات هو مجموعة كل التركيبات الخطية الممكنة منها.

## 9. مثال محلول

حل:

    x + 2y = 5
    3x + 4y = 11

الـ augmented matrix:

    [ 1 2 | 5 ]
    [ 3 4 | 11 ]

R2 → R2 − 3R1:

    [ 1 2 |  5 ]
    [ 0 −2 | −4 ]

Back-substitution: −2y = −4 → y = 2؛ وبعدين x + 4 = 5 → x = 1.

**الحل: (1, 2).**`,
    examples: [
      {
        title: 'Solve a 2 × 2 system',
        kind: 'problem',
        caption: 'Use an augmented matrix and RREF.',
        captionAr: 'استخدم augmented matrix و RREF.',
        solution: `Solve:
\`x + 2y = 5\`
\`3x − y = 1\`

Augmented matrix:
\`\`\`
[ 1   2 | 5 ]
[ 3  -1 | 1 ]
\`\`\`

\`R2 ← R2 − 3R1\`:
\`\`\`
[ 1   2 |  5 ]
[ 0  -7 | -14 ]
\`\`\`

\`R2 ← −R2 / 7\`:
\`\`\`
[ 1   2 | 5 ]
[ 0   1 | 2 ]
\`\`\`

\`R1 ← R1 − 2R2\`:
\`\`\`
[ 1   0 | 1 ]
[ 0   1 | 2 ]
\`\`\`

So \`x = 1\`, \`y = 2\`. There are **2 pivots** for **2 variables** → a **unique solution**.`,
        solutionAr: `حل:
\`x + 2y = 5\`
\`3x − y = 1\`

الـ augmented matrix:
\`\`\`
[ 1   2 | 5 ]
[ 3  -1 | 1 ]
\`\`\`

\`R2 ← R2 − 3R1\`:
\`\`\`
[ 1   2 |  5 ]
[ 0  -7 | -14 ]
\`\`\`

\`R2 ← −R2 / 7\`:
\`\`\`
[ 1   2 | 5 ]
[ 0   1 | 2 ]
\`\`\`

\`R1 ← R1 − 2R2\`:
\`\`\`
[ 1   0 | 1 ]
[ 0   1 | 2 ]
\`\`\`

إذن \`x = 1\` و \`y = 2\`. فيه **2 pivots** لـ **2 variables** → **حل وحيد**.`,
      },
      {
        title: 'Detect no solution and infinite solutions',
        kind: 'problem',
        caption: 'Read the last row of the reduced matrix.',
        captionAr: 'اقرأ آخر صف في المصفوفة المختزلة.',
        solution: `**No solution** — the last row becomes:
\`[ 0  0  0 | 5 ]\`
This says \`0 = 5\`, which is impossible.

**Infinitely many solutions** — the last row becomes:
\`[ 0  1  −2 | 3 ]\`
There is no pivot in the third column, so \`z\` is a **free variable**. Let \`z = t\`:
\`y = 3 + 2t\`, then back-substitute to get \`x\` in terms of \`t\`.

The number of solutions is decided by the **number of pivots**, not by the number of equations.`,
        solutionAr: `**مفيش حل** — آخر صف بيبقى:
\`[ 0  0  0 | 5 ]\`
ده معناه \`0 = 5\`، وده مستحيل.

**حلول لا نهائية** — آخر صف بيبقى:
\`[ 0  1  −2 | 3 ]\`
مفيش pivot في العمود التالت، فـ \`z\` بتبقى **free variable**. خلي \`z = t\`:
\`y = 3 + 2t\`، وبعدين back-substitution لإيجاد \`x\` بدلالة \`t\`.

عدد الحلول بيتحدد بعدد الـ **pivots**، مش بعدد المعادلات.`,
      },
    ],
  },

  'linear-algebra/c2': {
    summaryAr: `
# جبر المصفوفات والمعكوسات والفضاءات الجزئية

## 1. عمليات المصفوفات

**الجمع / الطرح** — بس للمصفوفات من **نفس الحجم**؛ وبتجمع العناصر المتناظرة.

**الضرب في scalar** — اضرب كل عنصر في الـ scalar.

**ضرب المصفوفات** — A·B بيكون معرّف بس لما عدد **أعمدة A** يساوي عدد **صفوف B**.

- لو A بحجم m × n وB بحجم n × p، فالناتج AB بحجم **m × p**.
- العنصر (i, j) في AB هو dot product بين **الصف i من A** و**العمود j من B**.
- ضرب المصفوفات **مش commutative**: AB ≠ BA في العموم.
- لكنه **associative**: (AB)C = A(BC).
- وبيتوزع على الجمع: A(B + C) = AB + AC.

> **فحص الأبعاد:** (m × n)(n × p) → m × p. الأبعاد الداخلية لازم تتطابق.

## 2. الـ Transpose والمصفوفات الخاصة

الـ **transpose** Aᵀ بيتحصل عليه بتبديل الصفوف والأعمدة: (Aᵀ)ij = Aji.

الخصائص:

- (Aᵀ)ᵀ = A
- (A + B)ᵀ = Aᵀ + Bᵀ
- (AB)ᵀ = BᵀAᵀ — الترتيب بيتعكس.

المصفوفة تكون **symmetric** لو Aᵀ = A. وده بيستلزم إنها مربعة.

مصفوفات خاصة:

- **Identity matrix I** — 1s على القطر و0s في الباقي؛ AI = IA = A.
- **Zero matrix** — كل العناصر 0.
- **Diagonal matrix** — العناصر غير الصفرية على القطر الرئيسي بس.

## 3. معكوس المصفوفة (Inverse)

المصفوفة المربعة A بتكون **invertible** (non-singular) لو فيه A⁻¹ بحيث:

    A A⁻¹ = A⁻¹ A = I

**صيغة 2 × 2**

لـ A = [a b; c d]:

    A⁻¹ = (1 / (ad − bc)) · [ d −b; −c a ]

والمصفوفة بتكون invertible بالظبط لما **ad − bc ≠ 0**.

**الطريقة العامة (Gauss-Jordan)**

كوّن الـ augmented matrix [A | I] واعمل row-reduce لحد ما الناحية الشمال تبقى I. ساعتها الناحية اليمين بتكون A⁻¹:

    [A | I] → [I | A⁻¹]

لو الناحية الشمال مش قادرة تبقى I (ظهر صف أصفار)، فـ A **singular** وملهاش inverse.

**طريقة الـ Adjoint**

    A⁻¹ = adj(A) / det(A)

حيث adj(A) هو transpose بتاع cofactor matrix، بشرط det(A) ≠ 0.

## 4. امتى المصفوفة تكون invertible؟

لأي مصفوفة n × n اسمها A، العبارات دي كلها متكافئة:

- A invertible.
- det(A) ≠ 0.
- A عندها **n pivots** (full rank).
- أعمدة A **linearly independent**.
- Ax = 0 له **الحل التافه بس**.
- Ax = b له **حل وحيد لكل b**.

## 5. حل Ax = b باستخدام الـ inverse

لو A invertible:

    Ax = b  →  x = A⁻¹b

ده حل أنيق لكنه مكلف حسابياً للمصفوفات الكبيرة؛ والـ elimination عادةً أسرع.

## 6. الاستقلال الخطي (Linear independence)

المتجهات v1, …, vk تكون **linearly independent** لو:

    c1v1 + … + ckvk = 0

بيستلزم إن c1 = … = ck = 0. غير كده تكون **linearly dependent** — يعني على الأقل متجه واحد تركيبة خطية من الباقي.

**الاختبار:** حط المتجهات كأعمدة في مصفوفة واعمل row-reduce. المتجهات مستقلة بالظبط لما **كل عمود يكون فيه pivot**.

حقائق مفيدة:

- أي مجموعة فيها zero vector بتكون dependent دايماً.
- أكتر من n متجه في Rⁿ بيكونوا dependent دايماً.
- n متجه في Rⁿ بيكونوا independent بالظبط لما المصفوفة اللي بيكوّنوها تكون invertible.

## 7. الفضاءات الجزئية (Subspaces)

الـ **subspace** في Rⁿ هو مجموعة H بحيث:

1. بتحتوي على **zero vector**.
2. مقفولة تحت **الجمع**: u, v ∈ H → u + v ∈ H.
3. مقفولة تحت **الضرب في scalar**: u ∈ H وc scalar → cu ∈ H.

فضاءات جزئية مهمة مرتبطة بمصفوفة A بحجم m × n:

| الفضاء الجزئي | التعريف | بيوجد في |
|---|---|---|
| **Column space** Col(A) | كل التركيبات الخطية لأعمدة A | Rᵐ |
| **Null space** Nul(A) | كل حلول Ax = 0 | Rⁿ |
| **Row space** Row(A) | كل التركيبات الخطية للصفوف | Rⁿ |

- Col(A) = Rᵐ بالظبط لما Ax = b يكون consistent لكل b.
- Nul(A) دايماً subspace، لأن الأنظمة المتجانسة بتحتوي 0 دايماً.

## 8. الأساس والبُعد والرتبة

الـ **basis** لفضاء جزئي هي مجموعة متجهات بتكون:

- **linearly independent**، و
- **spanning** (كل متجه في الفضاء تركيبة خطية منها).

الـ **dimension** هو عدد المتجهات في أي basis.

- **rank(A)** = dimension بتاع Col(A) = عدد الـ pivots في A.
- **nullity(A)** = dimension بتاع Nul(A) = عدد الـ free variables.

**نظرية Rank–Nullity:**

    rank(A) + nullity(A) = n   (عدد الأعمدة)

ودي واحدة من أكتر الحقائق اللي بتيجي في الامتحان.`,
    examples: [
      {
        title: 'Inverse of a 2 × 2 matrix',
        kind: 'problem',
        caption: 'Compute det first, then swap and negate.',
        captionAr: 'احسب الـ det الأول، بعدين بدّل وغيّر الإشارات.',
        solution: `For \`A = [4 7; 2 6]\`:

\`det(A) = (4)(6) − (7)(2) = 24 − 14 = 10\`

Since \`det(A) ≠ 0\`, the inverse exists:

\`\`\`
A⁻¹ = (1/10) [ 6  -7 ]
             [ -2  4 ]
\`\`\`

Check: \`A A⁻¹ = I\`.

If the determinant had been 0, \`A\` would be **singular** and have no inverse.`,
        solutionAr: `لـ \`A = [4 7; 2 6]\`:

\`det(A) = (4)(6) − (7)(2) = 24 − 14 = 10\`

بما إن \`det(A) ≠ 0\`، المعكوس موجود:

\`\`\`
A⁻¹ = (1/10) [ 6  -7 ]
             [ -2  4 ]
\`\`\`

تحقق: \`A A⁻¹ = I\`.

لو الـ determinant كان 0، كانت \`A\` بقت **singular** ومالهاش معكوس.`,
      },
      {
        title: 'Rank–Nullity in action',
        kind: 'problem',
        caption: 'Find rank and nullity of a 3 × 4 matrix.',
        captionAr: 'احسب rank و nullity لمصفوفة 3 × 4.',
        solution: `A \`3 × 4\` matrix has \`n = 4\` columns. After row reduction, suppose it has **2 pivots**.

- \`rank(A) = 2\` (two independent columns).
- \`nullity(A) = n − rank = 4 − 2 = 2\` (two free variables).

So \`Ax = 0\` has **2 free variables** and therefore infinitely many solutions, forming a 2-dimensional null space.`,
        solutionAr: `مصفوفة \`3 × 4\` عندها \`n = 4\` أعمدة. بعد row reduction، لو فيها **2 pivots**:

- \`rank(A) = 2\` (عمودين مستقلين).
- \`nullity(A) = n − rank = 4 − 2 = 2\` (متغيرين حرين).

إذن \`Ax = 0\` فيه **2 free variables** وبالتالي حلول لا نهائية، بيكوّنوا null space بُعدها 2.`,
      },
    ],
  },

  'linear-algebra/c3': {
    summaryAr: `
# المحددات (Determinants)

## 1. التعريف

الـ **determinant** هو رقم scalar واحد بيتحسب من مصفوفة **مربعة**. بيتكتب det(A) أو |A|.

- معرّف **للمصفوفات المربعة بس**.
- بيقولك هل المصفوفة invertible: det(A) ≠ 0 يعني invertible؛ وdet(A) = 0 يعني singular.
- لمصفوفة 1 × 1: det[a] = a.

## 2. محدد 2 × 2

لـ A = [a b; c d]:

    det(A) = ad − bc

يعني حاصل ضرب القطر الرئيسي ناقص حاصل ضرب القطر التاني.

**مثال:** A = [4 3; 2 1] → det(A) = (4)(1) − (3)(2) = 4 − 6 = −2.

## 3. محدد 3 × 3 بطريقة Cofactor Expansion

لـ

    A = [ a11 a12 a13 ]
        [ a21 a22 a23 ]
        [ a31 a32 a33 ]

بالنشر على طول الصف الأول:

    det(A) = a11(a22a33 − a23a32)
           − a12(a21a33 − a23a31)
           + a13(a21a32 − a22a31)

الإشارات بتتبادل **+ − +** على طول الصف الأول.

## 4. الـ Minors والـ Cofactors

- **Minor Mij** — المحدد اللي بيفضل بعد حذف **الصف i** و**العمود j**.
- **Cofactor Cij = (−1)^(i+j) · Mij** — الـ minor مع إشارته.

نمط الإشارات لمصفوفة 3 × 3:

    [ + − + ]
    [ − + − ]
    [ + − + ]

الـ determinant هو مجموع كل عنصر في صف مضروب في الـ cofactor بتاعه:

    det(A) = a11C11 + a12C12 + a13C13

ممكن تنشر على طول **أي صف أو أي عمود** وتوصل لنفس النتيجة. اختار الصف أو العمود اللي فيه **أكبر عدد أصفار** توفر مجهود.

## 5. خصائص المحددات

خلي A وB مصفوفتين n × n.

| الخاصية | النتيجة |
|---|---|
| محدد الـ identity | det(I) = 1 |
| الـ Transpose | det(Aᵀ) = det(A) |
| الضرب | det(AB) = det(A)·det(B) |
| المعكوس | det(A⁻¹) = 1 / det(A) |
| الضرب في scalar | det(kA) = kⁿ · det(A) |
| صف أو عمود أصفار | det(A) = 0 |
| صفين أو عمودين متساويين | det(A) = 0 |
| تبديل صفين (Row swap) | بيغيّر إشارة الـ det |
| إضافة multiple من صف لصف تاني | **مش** بيغيّر الـ det |
| ضرب صف في k | بيضرب الـ det في k |
| مصفوفة مثلثية | det = حاصل ضرب عناصر القطر |

الخصائص دي بتساعدك تبسّط الـ determinant قبل ما تنشر.

## 6. الـ Determinant والـ Invertibility

لأي مصفوفة n × n اسمها A، العبارات دي متكافئة:

- det(A) ≠ 0
- A invertible
- A عندها full rank (n pivots)
- أعمدة A linearly independent
- Ax = 0 له الحل التافه بس

لو det(A) = 0، فالمصفوفة **singular**: ملهاش inverse، وأعمدتها dependent، وAx = 0 له حلول non-trivial.

## 7. Cofactor Matrix والـ Adjoint

- الـ **cofactor matrix** بتستبدل كل عنصر aij بالـ cofactor Cij بتاعه.
- الـ **adjoint** adj(A) هو **transpose** بتاع الـ cofactor matrix.
- وبعدين:

    A⁻¹ = adj(A) / det(A)

ودي الطريقة القياسية لعكس مصفوفة 3 × 3 باليد.

## 8. مثال محلول

احسب محدد

    A = [ 1 0 2 ]
        [ −1 3 1 ]
        [ 0 2 4 ]

انشر على طول الصف الأول (الإشارات + − +):

- C11: (3)(4) − (1)(2) = 12 − 2 = 10
- C12: (−1)(4) − (1)(0) = −4
- C13: (−1)(2) − (3)(0) = −2

    det(A) = 1(10) − 0(−4) + 2(−2) = 10 − 0 − 4 = 6

وبما إن 6 ≠ 0، فـ A invertible.

> **اختبار سريع لـ 3 × 3:** قاعدة Sarrus (بتكرار أول عمودين) مناسبة للتأكد، لكن cofactor expansion هي الطريقة المطلوبة في الكورس.`,
    examples: [
      {
        title: '3 × 3 determinant by cofactors',
        kind: 'problem',
        caption: 'Expand along the first row.',
        captionAr: 'فك على الصف الأول.',
        solution: `For
\`\`\`
A = [ 1  2  3 ]
    [ 0  1  4 ]
    [ 5  6  0 ]
\`\`\`

Expand along row 1:

\`det(A) = 1·det[1 4; 6 0] − 2·det[0 4; 5 0] + 3·det[0 1; 5 6]\`

- \`det[1 4; 6 0] = (1)(0) − (4)(6) = −24\`
- \`det[0 4; 5 0] = (0)(0) − (4)(5) = −20\`
- \`det[0 1; 5 6] = (0)(6) − (1)(5) = −5\`

So \`det(A) = 1(−24) − 2(−20) + 3(−5) = −24 + 40 − 15 = 1\`.

\`det ≠ 0\` → the matrix is **invertible**.`,
        solutionAr: `لـ
\`\`\`
A = [ 1  2  3 ]
    [ 0  1  4 ]
    [ 5  6  0 ]
\`\`\`

نفك على الصف الأول:

\`det(A) = 1·det[1 4; 6 0] − 2·det[0 4; 5 0] + 3·det[0 1; 5 6]\`

- \`det[1 4; 6 0] = (1)(0) − (4)(6) = −24\`
- \`det[0 4; 5 0] = (0)(0) − (4)(5) = −20\`
- \`det[0 1; 5 6] = (0)(6) − (1)(5) = −5\`

إذن \`det(A) = 1(−24) − 2(−20) + 3(−5) = −24 + 40 − 15 = 1\`.

\`det ≠ 0\` → المصفوفة **invertible**.`,
      },
      {
        title: 'Use properties instead of expanding',
        kind: 'problem',
        caption: 'Spot the zero without full calculation.',
        captionAr: 'اكتشف الصفر من غير حساب كامل.',
        solution: `1. If two rows are identical, \`det = 0\`.
2. If one row is a multiple of another, \`det = 0\`.
3. If a row is all zeros, \`det = 0\`.
4. Swapping two rows flips the sign: \`det(B) = −det(A)\`.
5. Adding \`3 × R1\` to \`R2\` leaves the determinant unchanged.
6. For an upper-triangular matrix, multiply the diagonal:
\`det = 2 × 5 × (−1) = −10\`.

These rules let you answer many exam questions in seconds.`,
        solutionAr: `1. لو صفين متطابقين → \`det = 0\`.
2. لو صف مضاعف لصف تاني → \`det = 0\`.
3. لو صف كله أصفار → \`det = 0\`.
4. تبديل صفين بيقلب الإشارة: \`det(B) = −det(A)\`.
5. إضافة \`3 × R1\` للـ \`R2\` مش بتغيّر الـ determinant.
6. للمصفوفة المثلثية العليا، اضرب القطر:
\`det = 2 × 5 × (−1) = −10\`.

القواعد دي بتخليك تحل أسئلة كتير في ثواني.`,
      },
    ],
  },
}
