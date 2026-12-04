import type { ChapterExtra } from '../../types'

export const linearAlgebraExtras: Record<string, ChapterExtra> = {
  'linear-algebra/c1': {
    summaryAr: `
# المعادلات الخطية والأنظمة

## 1. المعادلة الخطية
معادلة كل متغيراتها من **الدرجة الأولى** (مفيش x² أو xy):
\`a₁x₁ + a₂x₂ + … + aₙxₙ = b\`.

## 2. الصورة المصفوفية
النظام \`Ax = b\`:
- \`A\` = **coefficient matrix**.
- \`x\` = vector المجاهيل.
- \`b\` = **constants vector**.
- **Augmented matrix** \`[A | b]\` بتجمع الاتنين.

## 3. العمليات الأولية على الصفوف
1. تبديل صفين.
2. ضرب صف في عدد **≠ 0**.
3. جمع مضاعف من صف على صف تاني.
العمليات دي **مش بتغيّر الحل**.

## 4. REF و RREF
- **REF (Row Echelon Form)**: أول عنصر غير صفري في كل صف (pivot) على يمين اللي قبله، والصفوف اللي تحت كلها أصفار.
- **RREF**: كل pivot = **1**، وباقي العمود أصفار.
- **Gaussian elimination** → REF ثم back-substitution.
- **Gauss–Jordan** → RREF مباشرة.

## 5. الحالات الثلاثة
| الحالة | الشكل | الحل |
|---|---|---|
| **Unique** | عدد pivots = عدد المجاهيل | حل واحد |
| **Infinite** | فيه **free variable** | عدد لا نهائي |
| **No solution** | صف \`[0 0 … 0 | c]\` مع \`c ≠ 0\` | مفيش حل |

- **Basic variables** مرتبطة بالـ pivots، و**free variables** هي الأعمدة اللي مفيش فيها pivot.

## 6. النظام المتجانس
\`Ax = 0\` دايمًا **consistent** لأن \`x = 0\` حل. ولو فيه free variable يبقى فيه حلول غير الصفر.

## 7. الحل العام
\`x = p + x_h\`: \`p\` حل خاص للنظام غير المتجانس، و\`x_h\` الحل العام للمتجانس.

> **Exam focus:** حوّل لنظام augmented matrix، اعمل row reduction، وحدد نوع الحل من عدد الـ pivots.
`,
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
# جبر المصفوفات والمعكوس والـ Subspaces

## 1. عمليات المصفوفات
- **الجمع**: نفس الأبعاد، عنصر بعنصر.
- **الضرب**: \`(m × n)(n × p) = m × p\` — عدد أعمدة الأولى = عدد صفوف التانية.
- الضرب **مش commutative**: \`AB ≠ BA\` غالبًا.
- **Transpose** \`Aᵀ\`: بتبدّل الصفوف بالأعمدة، و \`(AB)ᵀ = BᵀAᵀ\`.

## 2. أنواع خاصة
- **Identity** \`I\`: \`AI = IA = A\`.
- **Symmetric**: \`Aᵀ = A\`.
- **Diagonal**: كل العناصر خارج القطر = 0.

## 3. المعكوس
\`A⁻¹\` بتحقق \`AA⁻¹ = A⁻¹A = I\`.
- **2 × 2**: \`A⁻¹ = (1/(ad − bc)) [d −b; −c a]\`.
- **عام**: \`A⁻¹ = adj(A) / det(A)\`.
- المصفوفة **invertible** لو \`det(A) ≠ 0\` (non-singular).

## 4. حل \`Ax = b\`
لو \`A\` invertible: \`x = A⁻¹b\`.

## 5. الاستقلال الخطي
المتجهات \`v₁ … vₙ\` **linearly independent** لو:
\`c₁v₁ + … + cₙvₙ = 0\` بيحصل بس لما كل \`cᵢ = 0\`.
لو فيه حل غير الصفر → **dependent**.

## 6. الـ Subspaces
مجموعة \`S\` subspace لو:
1. فيها **zero vector**.
2. **مقفولة تحت الجمع**.
3. **مقفولة تحت الضرب في scalar**.

## 7. Basis و Dimension و Rank
- **Basis**: مجموعة independent وبتولّد الفضاء كله.
- **Dimension**: عدد متجهات الـ basis.
- **Rank**: عدد الـ pivots (بُعد الـ column space).
- **Nullity**: بُعد الـ null space.
- **Rank–Nullity Theorem**: \`rank(A) + nullity(A) = n\` (عدد الأعمدة).

> **Exam focus:** احسب معكوس 2×2، افحص الاستقلال، وطبّق Rank–Nullity.
`,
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
الـ **determinant** رقم بيتحسب من عناصر المصفوفة المربعة، وبيقولنا هل المصفوفة **invertible** ولا لأ.

## 2. 2 × 2
\`det[a b; c d] = ad − bc\`.

## 3. 3 × 3 — Cofactor expansion
- **Minor** \`Mᵢⱼ\`: determinant المصفوفة بعد حذف الصف \`i\` والعمود \`j\`.
- **Cofactor** \`Cᵢⱼ = (−1)^(i+j) Mᵢⱼ\`.
- نفك على أي صف أو عمود:
\`det(A) = Σ aᵢⱼ Cᵢⱼ\`.

## 4. خصائص المحدد
- \`det(AB) = det(A) det(B)\`.
- \`det(Aᵀ) = det(A)\`.
- \`det(A⁻¹) = 1 / det(A)\`.
- \`det(kA) = kⁿ det(A)\` لمصفوفة \`n × n\`.
- لو فيه صف/عمود كله أصفار → \`det = 0\`.
- لو صفين متساويين أو أحدهم مضاعف للآخر → \`det = 0\`.
- تبديل صفين بيغيّر إشارة الـ det.
- إضافة مضاعف من صف لصف تاني **مش بتغيّر** الـ det.
- المصفوفة المثلثية → \`det = حاصل ضرب عناصر القطر\`.

## 5. العلاقة بالمعكوس
\`det(A) ≠ 0\` ⟺ \`A\` invertible.
\`det(A) = 0\` ⟺ **singular** (مفيش معكوس).

## 6. Adjoint
\`adj(A)\` = transpose of the cofactor matrix، و \`A⁻¹ = adj(A) / det(A)\`.

> **Exam focus:** فك الـ determinant بـ cofactor expansion، واستخدم الخصائص من غير ما تحسب كل حاجة.
`,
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
