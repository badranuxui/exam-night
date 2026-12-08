import type { Subject } from '../types'

export const linearAlgebra: Subject = {
  id: 'linear-algebra',
  name: 'Linear Algebra',
  nameAr: 'الجبر الخطي',
  code: 'BS-201',
  tagline: 'Linear systems, matrices, inverses and determinants.',
  taglineAr: 'النظم الخطية والمصفوفات والمعكوس والمحددات.',
  description:
    'A focused exam-night guide to Linear Algebra: solving linear systems, matrix algebra and inverses, subspaces and rank, and determinants with their properties — plus exam-style questions and a matrix calculator.',
  descriptionAr:
    'مراجعة مركّزة للجبر الخطي: حل النظم الخطية وجبر المصفوفات والمعكوس والفضاءات الجزئية والرتبة والمحددات وخواصها — مع أسئلة على نمط الامتحان وحاسبة للمصفوفات.',
  color: '#6d3fc4',
  soft: '#f1ebff',
  icon: 'sigma',
  status: 'ready',
  chapters: [
    /* ============================================================
       CHAPTER 1 — Linear Equations and Systems
       ============================================================ */
    {
      id: 'c1',
      number: 1,
      title: 'Linear Equations and Systems',
      subtitle: 'Augmented matrices, row reduction, REF/RREF and solution cases',
      summary: `
# Linear Equations and Systems

## 1. Linear equations

A **linear equation** in the variables x1, x2, …, xn has the form:

    a1x1 + a2x2 + … + anxn = b

- Each variable appears to the **first power** only.
- No products of variables, no roots, no trig functions.
- A **system** is a collection of one or more linear equations using the same variables.
- A **solution** is a tuple of values that satisfies **every** equation at once.

**Geometric meaning**

- One equation in two variables → a **line** in the plane.
- Two equations in two variables → the **intersection** of two lines.
- Three equations in three variables → the intersection of three planes.

## 2. Matrix form

The system

    a11x1 + a12x2 = b1
    a21x1 + a22x2 = b2

can be written as **Ax = b**, where A is the **coefficient matrix**, x is the column of variables, and b is the **constant vector**.

The **augmented matrix** [A | b] keeps the coefficients and constants together:

    [ a11 a12 | b1 ]
    [ a21 a22 | b2 ]

## 3. Elementary row operations

These operations do **not** change the solution set:

1. **Swap** two rows: Ri ↔ Rj.
2. **Multiply** a row by a non-zero scalar: Ri → k·Ri, k ≠ 0.
3. **Add a multiple** of one row to another: Ri → Ri + k·Rj.

Use them to eliminate variables and reach a triangular (echelon) form.

## 4. REF and RREF

**Row Echelon Form (REF)**

- All non-zero rows are above any all-zero rows.
- The **leading entry** (first non-zero) of each row is to the right of the leading entry of the row above.
- Entries below a leading entry are zero.

**Reduced Row Echelon Form (RREF)** — REF plus:

- Every leading entry is **1**.
- Every leading entry is the **only non-zero** entry in its column.

| REF | RREF |
|---|---|
| Staircase pattern | Staircase with leading 1s |
| Zeros below pivots | Zeros above and below pivots |
| Fast for back-substitution | Gives the solution directly |

## 5. Gaussian vs Gauss-Jordan elimination

- **Gaussian elimination** → REF, then **back-substitution**.
- **Gauss-Jordan elimination** → RREF, so the solution is read directly.

Both use only elementary row operations, so both preserve the solution set.

## 6. The three possible outcomes

For a system Ax = b, exactly one of these is true:

| Case | What you see in the echelon form | Solution |
|---|---|---|
| **Unique solution** | A pivot in every variable column, no contradictory row | Exactly one |
| **Infinitely many** | Fewer pivots than variables; at least one **free variable** | Parametric family |
| **No solution** | A row of the form [0 0 … 0 | c] with c ≠ 0 | Inconsistent |

A **free variable** is a variable whose column has no pivot; assign it a parameter (for example t) and express the others in terms of it.

> **Exam rule:** number of pivots = number of basic variables. Free variables = total variables − pivots.

## 7. Homogeneous systems

A system is **homogeneous** when **b = 0**: Ax = 0.

- It is **always consistent** — x = 0 (the trivial solution) always works.
- If there are **more variables than equations**, there are automatically **infinitely many** solutions (non-trivial solutions exist).
- The solution set of a homogeneous system is a **subspace** (it contains 0 and is closed under addition and scalar multiplication).

For a non-homogeneous system, the general solution has the form:

    x = p + xh

where p is one particular solution and xh is the general solution of the homogeneous system Ax = 0.

## 8. Vectors and linear combinations

A **linear combination** of vectors v1, …, vk is:

    c1v1 + c2v2 + … + ckvk

for scalars c1, …, ck.

- Asking whether b is a linear combination of the columns of A is the same as asking whether **Ax = b is consistent**.
- The **span** of a set of vectors is the set of all their linear combinations.

## 9. Worked example

Solve:

    x + 2y = 5
    3x + 4y = 11

Augmented matrix:

    [ 1 2 | 5 ]
    [ 3 4 | 11 ]

R2 → R2 − 3R1:

    [ 1 2 |  5 ]
    [ 0 −2 | −4 ]

Back-substitution: −2y = −4 → y = 2; then x + 4 = 5 → x = 1.

**Solution: (1, 2).**

## 10. Rank and the consistency theorem

The **rank** of a matrix is the number of pivots in its echelon form, which equals the number of linearly independent rows (and columns).

For a system of **m equations in n variables**, compare:

- **rank(A)** — pivots in the coefficient part.
- **rank([A | b])** — pivots in the whole augmented matrix.

| Condition | Conclusion |
|---|---|
| rank(A) **<** rank([A \| b]) | **Inconsistent** — no solution |
| rank(A) **=** rank([A \| b]) **= n** | **Unique** solution |
| rank(A) **=** rank([A \| b]) **< n** | **Infinitely many** solutions, with **n − rank** free variables |

A pivot appearing in the **constant column** is exactly the contradictory row \`[0 … 0 | c]\`, \`c ≠ 0\`. That is why rank([A | b]) jumps above rank(A) in the inconsistent case.

**Consequences worth memorising:**

- More variables than equations (\`n > m\`) means at most \`m\` pivots, so there are at least \`n − m\` free variables. A consistent system in that case therefore has **infinitely many** solutions — never exactly one.
- A **square** system \`n × n\` has a unique solution **iff** rank(A) = n (the matrix is invertible, det A ≠ 0).
- Every **homogeneous** system with more variables than equations has non-trivial solutions, because rank(A) ≤ m < n.

## 11. Worked example: infinitely many solutions

Solve:

    x + 2y + z = 4
    2x + 4y + 2z = 8

The second equation is exactly twice the first, so it adds no information. In the augmented matrix, R2 → R2 − 2R1:

    [ 1 2 1 | 4 ]
    [ 0 0 0 | 0 ]

There is **one pivot** and **three variables**, so there are \`3 − 1 = 2\` free variables. Let \`y = s\` and \`z = t\`. From the first row:

    x = 4 − 2s − t

The general solution is:

    (x, y, z) = (4, 0, 0) + s(−2, 1, 0) + t(−1, 0, 1)

The first vector is one **particular solution**; the other two span the solution set of the homogeneous system. The solution set is a **plane** in 3D, not a single point.

## 12. Worked example: no solution and a geometric check

Solve:

    x + y = 2
    x + y = 5

The augmented matrix:

    [ 1 1 | 2 ]
    [ 1 1 | 5 ]

R2 → R2 − R1 gives \`[0 0 | 3]\`, which says \`0 = 3\` — impossible. Here rank(A) = 1 but rank([A | b]) = 2, so the system is **inconsistent**. Geometrically the two equations describe **parallel lines** that never meet.

In 3D, three planes can be inconsistent in two ways: two parallel planes, or three planes that pairwise intersect along three different parallel lines (a triangular "prism" with no common point). Row reduction distinguishes these without any drawing.

## 13. Choosing a solving strategy

| Situation | Fastest approach |
|---|---|
| 2 × 2 system | Substitution or Cramer's rule; check det A ≠ 0 |
| 3 × 3 or larger, unique solution wanted | Gaussian elimination + back-substitution |
| Need the full solution set or free variables | Gauss-Jordan to RREF |
| Many right-hand sides with the same A | Compute A⁻¹ once, or factor A (LU) |
| Theoretical question about number of solutions | Compare ranks; do not solve |

Row reduction is **O(n³)** arithmetic operations for an n × n matrix, which is why large systems use specialised numerical methods rather than hand elimination.

## 14. Exam traps

- **REF is not RREF.** Back-substitution works on REF; the solution is read directly only from RREF.
- Multiplying a row by **zero** is **not** an elementary row operation — it destroys information.
- **rank(A) = rank([A | b])** is required for consistency; equality alone does not give uniqueness.
- A **free variable** is one whose **column** has no pivot, not a variable that is allowed to be zero.
- **Homogeneous systems are always consistent**, but that does not mean every non-homogeneous system is.
- "n equations in n unknowns" does **not** guarantee a unique solution; the determinant or rank must be checked.
- The number of solutions is **not** changed by elementary row operations, so you may stop as soon as the pattern is clear.
`,
      keyTerms: [
        { term: 'Linear equation', definition: 'An equation in which every variable appears to the first power, with no products of variables.' },
        { term: 'System of linear equations', definition: 'A set of linear equations that must be satisfied simultaneously.' },
        { term: 'Augmented matrix', definition: 'The coefficient matrix with the constant vector appended as an extra column: [A | b].' },
        { term: 'Elementary row operation', definition: 'Row swap, row scaling by a non-zero constant, or adding a multiple of one row to another.' },
        { term: 'REF', definition: 'Row Echelon Form — staircase form with zeros below each leading entry.' },
        { term: 'RREF', definition: 'Reduced Row Echelon Form — REF with leading 1s and zeros above and below each pivot.' },
        { term: 'Pivot', definition: 'The first non-zero entry in a row of an echelon form; it identifies a basic variable.' },
        { term: 'Free variable', definition: 'A variable whose column has no pivot; it can be assigned a parameter.' },
        { term: 'Consistent system', definition: 'A system that has at least one solution.' },
        { term: 'Homogeneous system', definition: 'A system of the form Ax = 0; it always has the trivial solution.' },
        { term: 'Linear combination', definition: 'A sum c1v1 + … + ckvk of vectors multiplied by scalars.' },
      ],
      formulas: [
        { label: 'Matrix form', expr: 'Ax = b' },
        { label: 'Basic vs free variables', expr: 'basic = pivots, free = n − pivots' },
        { label: 'Homogeneous solution', expr: 'Ax = 0 always consistent (x = 0)' },
        { label: 'Non-homogeneous general solution', expr: 'x = p + xh' },
      ],
      hintsAr: [
        { title: 'إزاي تعرف عدد الحلول بسرعة', body: 'بعد ما توصل للـ echelon form: لو لقيت صف زي [0 0 0 | رقم مش صفر] يبقى مفيش حل. لو كل المتغيرات ليها pivot يبقى حل وحيد. لو فيه متغير من غير pivot يبقى فيه free variable والحلول لانهائية.' },
        { title: 'العمليات المسموحة', body: 'مسموح تبدّل صفوف، تضرب صف في رقم مش صفر، أو تجمع مضاعف من صف على صف تاني. ممنوع تضرب صف في صفر أو تجمع صفين في صف واحد من غير ما تحافظ على التاني.' },
        { title: 'النظام المتجانس', body: 'Ax = 0 دايمًا فيه حل x = 0 (trivial). لو عدد المتغيرات أكبر من عدد المعادلات، لازم يبقى فيه حلول غير صفرية (non-trivial) — دي نقطة بتتكرر في الامتحانات.' },
      ],
      questions: [
        {
          id: 'la-c1-q1',
          type: 'mcq',
          prompt: 'Which of the following is a linear equation?',
          options: ['x² + y = 3', '2x − 5y = 7', 'xy = 4', '√x + y = 1'],
          answer: 1,
          explanation: 'A linear equation has every variable to the first power with no products. x², xy and √x are non-linear.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q2',
          type: 'mcq',
          prompt: 'The augmented matrix of a system contains:',
          options: [
            'Only the coefficients',
            'The coefficients and the constants',
            'Only the constants',
            'The variables and their powers',
          ],
          answer: 1,
          explanation: 'The augmented matrix [A | b] appends the constant vector b as an extra column to the coefficient matrix.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q3',
          type: 'mcq',
          prompt: 'Which operation is NOT an elementary row operation?',
          options: [
            'Swapping two rows',
            'Multiplying a row by a non-zero constant',
            'Adding a multiple of one row to another',
            'Multiplying a row by zero',
          ],
          answer: 3,
          explanation: 'Multiplying a row by zero destroys information and changes the solution set, so it is not allowed.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q4',
          type: 'mcq',
          prompt: 'A row of the form [0 0 0 | 5] in an echelon form means the system has:',
          options: ['A unique solution', 'Infinitely many solutions', 'No solution', 'Exactly two solutions'],
          answer: 2,
          explanation: 'The row represents 0 = 5, a contradiction, so the system is inconsistent and has no solution.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q5',
          type: 'mcq',
          prompt: 'If a system has 4 variables and 3 pivots, how many free variables are there?',
          options: ['0', '1', '3', '4'],
          answer: 1,
          explanation: 'Free variables = total variables − pivots = 4 − 3 = 1, so the system has infinitely many solutions (if consistent).',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q6',
          type: 'mcq',
          prompt: 'A homogeneous system Ax = 0 is:',
          options: [
            'Always inconsistent',
            'Always consistent, because x = 0 is a solution',
            'Consistent only if A is invertible',
            'Solvable only with a unique solution',
          ],
          answer: 1,
          explanation: 'The zero vector always satisfies Ax = 0, so a homogeneous system always has at least the trivial solution.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q7',
          type: 'mcq',
          prompt: 'A homogeneous system with more variables than equations:',
          options: [
            'Has only the trivial solution',
            'Has infinitely many solutions',
            'Is always inconsistent',
            'Has exactly one non-zero solution',
          ],
          answer: 1,
          explanation: 'There cannot be a pivot in every column, so at least one free variable exists and non-trivial solutions appear.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q8',
          type: 'mcq',
          prompt: 'Gauss-Jordan elimination differs from Gaussian elimination because it:',
          options: [
            'Stops at REF and uses back-substitution',
            'Continues to RREF, eliminating above the pivots too',
            'Only works on square matrices',
            'Avoids row swaps completely',
          ],
          answer: 1,
          explanation: 'Gauss-Jordan continues until every pivot is 1 and every other entry in a pivot column is 0, so the solution is read directly.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q9',
          type: 'mcq',
          prompt: 'In RREF, every leading entry must be:',
          options: ['0', '1', 'Any non-zero number', 'Equal to the constant term'],
          answer: 1,
          explanation: 'By definition each pivot in RREF is 1 and is the only non-zero entry in its column.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q10',
          type: 'mcq',
          prompt: 'The system x + y = 2, 2x + 2y = 4 has:',
          options: ['No solution', 'A unique solution', 'Infinitely many solutions', 'Exactly two solutions'],
          answer: 2,
          explanation: 'The second equation is twice the first, so the rows are dependent. One pivot for two variables leaves a free variable.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q11',
          type: 'mcq',
          prompt: 'A linear combination of vectors v1 and v2 has the form:',
          options: ['v1 · v2', 'c1v1 + c2v2', 'v1 × v2', 'v1 / v2'],
          answer: 1,
          explanation: 'A linear combination multiplies each vector by a scalar and adds the results.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q12',
          type: 'mcq',
          prompt: 'Asking whether b is a linear combination of the columns of A is equivalent to asking whether:',
          options: ['A is square', 'Ax = b is consistent', 'det(A) = 0', 'A has a zero row'],
          answer: 1,
          explanation: 'Ax = b expresses b as a linear combination of the columns of A, with x giving the coefficients.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q13',
          type: 'mcq',
          prompt: 'The general solution of a consistent non-homogeneous system can be written as:',
          options: ['x = xh only', 'x = p + xh', 'x = 0', 'x = A − b'],
          answer: 1,
          explanation: 'p is one particular solution and xh is the general solution of the associated homogeneous system.',
          difficulty: 'hard',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q14',
          type: 'tf',
          prompt: 'Elementary row operations can change the solution set of a linear system.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'They are reversible and preserve the solution set; that is why elimination is valid.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q15',
          type: 'tf',
          prompt: 'A system with a pivot in every variable column has a unique solution if it is consistent.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'No free variables remain, so every variable is determined by back-substitution.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q16',
          type: 'tf',
          prompt: 'Every homogeneous system has at least one solution.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'The trivial solution x = 0 always satisfies Ax = 0.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
      ],
      flashcards: [
        { id: 'la-c1-f1', front: 'Define a linear equation.', back: 'An equation where every variable appears to the first power, with no products of variables.' },
        { id: 'la-c1-f2', front: 'What is an augmented matrix?', back: '[A | b] — the coefficient matrix with the constants appended as an extra column.' },
        { id: 'la-c1-f3', front: 'Three elementary row operations?', back: 'Swap rows; multiply a row by a non-zero scalar; add a multiple of one row to another.' },
        { id: 'la-c1-f4', front: 'REF vs RREF?', back: 'REF has zeros below pivots. RREF also has leading 1s and zeros above and below each pivot.' },
        { id: 'la-c1-f5', front: 'How do you detect no solution?', back: 'A row [0 0 … 0 | c] with c ≠ 0 appears — a contradiction.' },
        { id: 'la-c1-f6', front: 'How do you count free variables?', back: 'Free variables = total variables − number of pivots.' },
        { id: 'la-c1-f7', front: 'Why is Ax = 0 always consistent?', back: 'x = 0 always satisfies it (the trivial solution).' },
        { id: 'la-c1-f8', front: 'General solution of a non-homogeneous system?', back: 'x = p + xh, where p is one particular solution and xh solves Ax = 0.' },
        { id: 'la-c1-f9', front: 'What does Ax = b mean in terms of columns?', back: 'b is a linear combination of the columns of A, with x as the coefficients.' },
      ],
    },

    /* ============================================================
       CHAPTER 2 — Matrix Algebra, Inverses and Subspaces
       ============================================================ */
    {
      id: 'c2',
      number: 2,
      title: 'Matrix Algebra, Inverses and Subspaces',
      subtitle: 'Operations, transpose, inverse, independence, rank and dimension',
      summary: `
# Matrix Algebra, Inverses and Subspaces

## 1. Matrix operations

**Addition / subtraction** — only for matrices of the **same size**; add corresponding entries.

**Scalar multiplication** — multiply every entry by the scalar.

**Matrix multiplication** — A·B is defined only when the number of **columns of A** equals the number of **rows of B**.

- If A is m × n and B is n × p, then AB is **m × p**.
- Entry (i, j) of AB is the dot product of **row i of A** and **column j of B**.
- Matrix multiplication is **not commutative**: AB ≠ BA in general.
- It **is associative**: (AB)C = A(BC).
- It distributes over addition: A(B + C) = AB + AC.

> **Dimension check:** (m × n)(n × p) → m × p. The inner dimensions must match.

## 2. Transpose and special matrices

The **transpose** Aᵀ is obtained by swapping rows and columns: (Aᵀ)ij = Aji.

Properties:

- (Aᵀ)ᵀ = A
- (A + B)ᵀ = Aᵀ + Bᵀ
- (AB)ᵀ = BᵀAᵀ — the order reverses.

A matrix is **symmetric** if Aᵀ = A. This requires a square matrix.

Special matrices:

- **Identity matrix I** — 1s on the diagonal, 0s elsewhere; AI = IA = A.
- **Zero matrix** — all entries 0.
- **Diagonal matrix** — non-zero entries only on the main diagonal.

## 3. Inverse of a matrix

A square matrix A is **invertible** (non-singular) if there exists A⁻¹ such that:

    A A⁻¹ = A⁻¹ A = I

**2 × 2 formula**

For A = [a b; c d]:

    A⁻¹ = (1 / (ad − bc)) · [ d −b; −c a ]

The matrix is invertible exactly when **ad − bc ≠ 0**.

**General method (Gauss-Jordan)**

Form the augmented matrix [A | I] and row-reduce until the left side becomes I. The right side is then A⁻¹:

    [A | I] → [I | A⁻¹]

If the left side cannot become I (a zero row appears), A is **singular** and has no inverse.

**Adjoint method**

    A⁻¹ = adj(A) / det(A)

where adj(A) is the transpose of the cofactor matrix, and det(A) ≠ 0.

## 4. When is a matrix invertible?

For an n × n matrix A, the following are equivalent:

- A is invertible.
- det(A) ≠ 0.
- A has **n pivots** (full rank).
- The columns of A are **linearly independent**.
- Ax = 0 has **only the trivial solution**.
- Ax = b has a **unique solution for every b**.

## 5. Solving Ax = b with the inverse

If A is invertible:

    Ax = b  →  x = A⁻¹b

This is elegant but computationally expensive for large matrices; elimination is usually faster.

## 6. Linear independence

Vectors v1, …, vk are **linearly independent** if:

    c1v1 + … + ckvk = 0

implies c1 = … = ck = 0. Otherwise they are **linearly dependent** — at least one vector is a linear combination of the others.

**Test:** put the vectors as the columns of a matrix and row-reduce. The vectors are independent exactly when **every column has a pivot**.

Useful facts:

- A set containing the zero vector is always dependent.
- More than n vectors in Rⁿ are always dependent.
- n vectors in Rⁿ are independent exactly when the matrix they form is invertible.

## 7. Subspaces

A **subspace** of Rⁿ is a set H that:

1. Contains the **zero vector**.
2. Is closed under **addition**: u, v ∈ H → u + v ∈ H.
3. Is closed under **scalar multiplication**: u ∈ H, c scalar → cu ∈ H.

Important subspaces associated with an m × n matrix A:

| Subspace | Definition | Lives in |
|---|---|---|
| **Column space** Col(A) | All linear combinations of the columns of A | Rᵐ |
| **Null space** Nul(A) | All solutions of Ax = 0 | Rⁿ |
| **Row space** Row(A) | All linear combinations of the rows | Rⁿ |

- Col(A) = Rᵐ exactly when Ax = b is consistent for every b.
- Nul(A) is always a subspace, because homogeneous systems always include 0.

## 8. Basis, dimension and rank

A **basis** of a subspace is a set of vectors that is both:

- **linearly independent**, and
- **spanning** (every vector in the subspace is a combination of them).

The **dimension** is the number of vectors in any basis.

- **rank(A)** = dimension of Col(A) = number of pivots in A.
- **nullity(A)** = dimension of Nul(A) = number of free variables.

**Rank–Nullity Theorem:**

    rank(A) + nullity(A) = n   (number of columns)

This is one of the most examinable facts in the course.

## 9. Worked inverse: Gauss-Jordan on a 3 × 3 matrix

Find the inverse of:

    A = [ 1 2 0 ]
        [ 0 1 3 ]
        [ 2 1 1 ]

Write [A | I] and eliminate:

    [ 1 2 0 | 1 0 0 ]
    [ 0 1 3 | 0 1 0 ]
    [ 2 1 1 | 0 0 1 ]

R3 → R3 − 2R1:

    [ 1 2  0 |  1 0 0 ]
    [ 0 1  3 |  0 1 0 ]
    [ 0 −3 1 | −2 0 1 ]

R3 → R3 + 3R2:

    [ 1 2 0 |  1  0 0 ]
    [ 0 1 3 |  0  1 0 ]
    [ 0 0 10| −2  3 1 ]

R3 → R3 / 10:

    [ 1 2 0 |  1    0   0 ]
    [ 0 1 3 |  0    1   0 ]
    [ 0 0 1 | −0.2 0.3 0.1 ]

R2 → R2 − 3R3, then R1 → R1 − 2R2:

    [ 1 0 0 | −0.2 −0.2  0.6 ]
    [ 0 1 0 |  0.6  0.1 −0.3 ]
    [ 0 0 1 | −0.2  0.3  0.1 ]

The right-hand block is A⁻¹. **Verify:** row 1 of A times column 1 of A⁻¹ is \`1(−0.2) + 2(0.6) + 0(−0.2) = 1\`, and the other entries give 0, so \`A A⁻¹ = I\`.

The lesson is the **verification habit**: always multiply A by your candidate inverse and confirm the identity. A single wrong sign in elimination propagates everywhere.

## 10. Determinants: what they encode

For a **2 × 2** matrix, \`det [a b; c d] = ad − bc\`.

For larger matrices use **cofactor expansion along any row or column**:

    det(A) = Σ (−1)^(i+j) · a_ij · det(M_ij)

where \`M_ij\` is the minor obtained by deleting row i and column j. Expanding along the row or column with the most zeros minimises work.

Key properties:

| Property | Consequence |
|---|---|
| \`det(I) = 1\` | Identity has volume 1 |
| \`det(AB) = det(A)det(B)\` | Determinant is multiplicative |
| \`det(Aᵀ) = det(A)\` | Row and column properties match |
| Swapping two rows | Changes the sign |
| Multiplying a row by k | Multiplies the determinant by k |
| Adding a multiple of a row to another | **Does not change** the determinant |
| A has a zero row or two equal rows | \`det(A) = 0\` |
| \`det(A) ≠ 0\` | A is invertible |

Geometrically, |det(A)| is the **area scale factor** in 2D or the **volume scale factor** in 3D. A zero determinant collapses space onto a lower dimension, which is exactly why the matrix cannot be inverted.

## 11. Worked example: column space, null space, rank and nullity

Let:

    A = [ 1 2 3 ]
        [ 2 4 6 ]

Row-reduce:

    [ 1 2 3 ]
    [ 0 0 0 ]

- **rank(A) = 1** (one pivot).
- **n = 3** columns, so **nullity = 3 − 1 = 2** by rank–nullity.
- A basis for **Col(A)** is the pivot column of the original matrix: \`{(1, 2)}\`. It spans a line in R².
- Solve \`Ax = 0\`: \`x1 + 2x2 + 3x3 = 0\`, so \`x1 = −2x2 − 3x3\`. With \`x2 = s\`, \`x3 = t\`:

    x = s(−2, 1, 0) + t(−3, 0, 1)

A basis for **Nul(A)** is \`{(−2, 1, 0), (−3, 0, 1)}\`, which has dimension 2 — matching the nullity.

Notice the bases live in **different spaces**: Col(A) ⊂ R² while Nul(A) ⊂ R³. An exam trap is to mix the two.

## 12. The invertible-matrix theorem as one web of facts

For an n × n matrix A, all of these are **equivalent** — proving one proves all:

1. A is invertible.
2. \`det(A) ≠ 0\`.
3. rank(A) = n.
4. The columns are linearly independent.
5. The rows are linearly independent.
6. \`Ax = 0\` has only \`x = 0\`.
7. \`Ax = b\` has a unique solution for every b.
8. Col(A) = Rⁿ.
9. Nul(A) = {0}.
10. The transpose Aᵀ is invertible.

Exam questions often give one fact and ask which others follow. If the matrix is **not square**, the theorem does not apply: a 2 × 3 matrix can have independent columns but still no inverse.

## 13. Exam traps

- \`AB ≠ BA\` in general; never cancel matrices as if they were numbers.
- \`(AB)ᵀ = BᵀAᵀ\` and \`(AB)⁻¹ = B⁻¹A⁻¹\` — the order **reverses** in both.
- \`A² = 0\` does **not** imply \`A = 0\`; nilpotent matrices exist.
- \`AB = AC\` does **not** imply \`B = C\` unless A is invertible.
- **rank** counts pivots in the **coefficient** matrix; adding the constant column can raise the rank only when the system is inconsistent.
- **nullity** is \`n − rank\`, where n is the number of **columns**, not rows.
- Col(A) lives in Rᵐ and Nul(A) lives in Rⁿ for an m × n matrix.
- A basis must be **both** independent and spanning; either property alone is not enough.
`,
      keyTerms: [
        { term: 'Matrix multiplication', definition: 'Defined when columns of A equal rows of B; entry (i,j) is row i of A times column j of B.' },
        { term: 'Transpose', definition: 'The matrix obtained by swapping rows and columns; (Aᵀ)ij = Aji.' },
        { term: 'Symmetric matrix', definition: 'A square matrix equal to its transpose: Aᵀ = A.' },
        { term: 'Identity matrix', definition: 'A square matrix with 1s on the diagonal and 0s elsewhere; AI = IA = A.' },
        { term: 'Invertible matrix', definition: 'A square matrix A for which A⁻¹ exists with AA⁻¹ = A⁻¹A = I.' },
        { term: 'Singular matrix', definition: 'A square matrix with no inverse; equivalently det(A) = 0.' },
        { term: 'Adjoint', definition: 'The transpose of the cofactor matrix; A⁻¹ = adj(A)/det(A).' },
        { term: 'Linear independence', definition: 'A set of vectors where the only zero combination has all coefficients zero.' },
        { term: 'Subspace', definition: 'A set containing 0 and closed under addition and scalar multiplication.' },
        { term: 'Rank', definition: 'The dimension of the column space, equal to the number of pivots.' },
        { term: 'Nullity', definition: 'The dimension of the null space, equal to the number of free variables.' },
      ],
      formulas: [
        { label: 'Multiplication dimensions', expr: '(m × n)(n × p) = m × p' },
        { label: '2 × 2 inverse', expr: 'A⁻¹ = (1/(ad − bc)) [d −b; −c a]' },
        { label: 'Adjoint formula', expr: 'A⁻¹ = adj(A) / det(A)' },
        { label: 'Transpose of a product', expr: '(AB)ᵀ = BᵀAᵀ' },
        { label: 'Rank–Nullity', expr: 'rank(A) + nullity(A) = n' },
      ],
      hintsAr: [
        { title: 'ضرب المصفوفات', body: 'شرط الضرب: عدد أعمدة الأولى = عدد صفوف التانية. الناتج بياخد عدد صفوف الأولى × عدد أعمدة التانية. وافتكر إن AB مش بالضرورة يساوي BA.' },
        { title: 'معكوس 2×2', body: 'بدّل места a و d، غيّر إشارة b و c، واقسم على ad − bc. لو ad − bc = 0 يبقى المصفوفة مالهاش معكوس (singular).' },
        { title: 'الرانك والـ nullity', body: 'rank = عدد الـ pivots، و nullity = عدد المتغيرات الحرة (free variables). ومجموعهم دايمًا = عدد الأعمدة n. لو نسيت، ارجع للـ rank-nullity theorem.' },
      ],
      questions: [
        {
          id: 'la-c2-q1',
          type: 'mcq',
          prompt: 'If A is 3 × 4 and B is 4 × 2, what is the size of AB?',
          options: ['3 × 2', '4 × 4', '2 × 3', 'Undefined'],
          answer: 0,
          explanation: 'The inner dimensions match (4 = 4), so the product is 3 × 2 (rows of A × columns of B).',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q2',
          type: 'mcq',
          prompt: 'Which statement about matrix multiplication is generally true?',
          options: ['AB = BA always', 'AB ≠ BA in general', 'AB is always defined', 'AB is always symmetric'],
          answer: 1,
          explanation: 'Matrix multiplication is not commutative; AB and BA may differ, or one may not even be defined.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q3',
          type: 'mcq',
          prompt: 'The transpose of a product satisfies:',
          options: ['(AB)ᵀ = AᵀBᵀ', '(AB)ᵀ = BᵀAᵀ', '(AB)ᵀ = AB', '(AB)ᵀ = A⁻¹B⁻¹'],
          answer: 1,
          explanation: 'Transposing a product reverses the order: (AB)ᵀ = BᵀAᵀ.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q4',
          type: 'mcq',
          prompt: 'A square matrix A is symmetric if:',
          options: ['A = A⁻¹', 'Aᵀ = A', 'A = I', 'det(A) = 1'],
          answer: 1,
          explanation: 'Symmetry means the matrix equals its transpose, so entry (i,j) equals entry (j,i).',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q5',
          type: 'mcq',
          prompt: 'For A = [2 1; 5 3], what is det(A)?',
          options: ['1', '6', '11', '−1'],
          answer: 0,
          explanation: 'det = (2)(3) − (1)(5) = 6 − 5 = 1.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q6',
          type: 'mcq',
          prompt: 'The 2 × 2 matrix [a b; c d] is invertible exactly when:',
          options: ['a + d ≠ 0', 'ad − bc ≠ 0', 'ab − cd ≠ 0', 'a = d'],
          answer: 1,
          explanation: 'The determinant ad − bc must be non-zero; otherwise the matrix is singular.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q7',
          type: 'mcq',
          prompt: 'Which row operation is used in the Gauss-Jordan method to find A⁻¹?',
          options: [
            'Reduce A to REF only',
            'Row-reduce [A | I] until the left side becomes I',
            'Multiply A by its transpose',
            'Replace A by its cofactor matrix',
          ],
          answer: 1,
          explanation: 'Applying the same row operations to I produces A⁻¹ on the right: [A | I] → [I | A⁻¹].',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q8',
          type: 'mcq',
          prompt: 'If det(A) = 0, then A is:',
          options: ['Invertible', 'Singular', 'The identity matrix', 'Symmetric'],
          answer: 1,
          explanation: 'A zero determinant means no inverse exists; the matrix is singular.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q9',
          type: 'mcq',
          prompt: 'The vectors v1, …, vk are linearly independent when:',
          options: [
            'Some vi is a combination of the others',
            'The only solution of c1v1 + … + ckvk = 0 is all ci = 0',
            'They span Rⁿ',
            'One of them is the zero vector',
          ],
          answer: 1,
          explanation: 'Independence means no non-trivial combination gives the zero vector.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q10',
          type: 'mcq',
          prompt: 'Any set of more than n vectors in Rⁿ is:',
          options: ['Independent', 'Dependent', 'A basis', 'Orthogonal'],
          answer: 1,
          explanation: 'There are not enough dimensions to keep more than n vectors independent, so the set must be dependent.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q11',
          type: 'mcq',
          prompt: 'A subspace of Rⁿ must contain:',
          options: ['Only the zero vector', 'The zero vector and be closed under addition and scalar multiplication', 'A basis of n vectors', 'An identity matrix'],
          answer: 1,
          explanation: 'Those three conditions define a subspace. Every subspace contains 0.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q12',
          type: 'mcq',
          prompt: 'The null space of an m × n matrix A consists of:',
          options: [
            'All vectors b for which Ax = b is consistent',
            'All solutions of Ax = 0',
            'All linear combinations of the rows of A',
            'The pivot columns of A',
          ],
          answer: 1,
          explanation: 'Nul(A) = {x : Ax = 0}, a subspace of Rⁿ.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q13',
          type: 'mcq',
          prompt: 'The rank of a matrix equals:',
          options: [
            'The number of rows',
            'The number of pivots',
            'The number of zero rows',
            'The determinant',
          ],
          answer: 1,
          explanation: 'Rank is the dimension of the column space, which equals the number of pivots in an echelon form.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q14',
          type: 'mcq',
          prompt: 'For an m × n matrix A, the Rank–Nullity Theorem states:',
          options: [
            'rank(A) = nullity(A)',
            'rank(A) + nullity(A) = n',
            'rank(A) + nullity(A) = m',
            'rank(A) · nullity(A) = n',
          ],
          answer: 1,
          explanation: 'The pivots plus the free variables account for all n columns.',
          difficulty: 'hard',
          source: 'Chapter 2',
          hintAr: 'rank = عدد الـ pivots، nullity = عدد المتغيرات الحرة. مجموعهم = عدد الأعمدة n. متغلطش وتقول m (عدد الصفوف).',
        },
        {
          id: 'la-c2-q15',
          type: 'tf',
          prompt: 'If A is invertible, then Ax = b has a unique solution for every b.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'The unique solution is x = A⁻¹b, which exists for any b.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q16',
          type: 'tf',
          prompt: 'A set containing the zero vector can still be linearly independent.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'If 0 is in the set, a non-trivial combination (coefficient 1 on the zero vector) gives 0, so the set is dependent.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
      ],
      flashcards: [
        { id: 'la-c2-f1', front: 'When is AB defined?', back: 'When the number of columns of A equals the number of rows of B. Result size: rows of A × columns of B.' },
        { id: 'la-c2-f2', front: 'Is matrix multiplication commutative?', back: 'No — AB ≠ BA in general.' },
        { id: 'la-c2-f3', front: 'Transpose of a product?', back: '(AB)ᵀ = BᵀAᵀ — the order reverses.' },
        { id: 'la-c2-f4', front: 'Inverse of a 2 × 2 matrix?', back: 'A⁻¹ = (1/(ad − bc)) [d −b; −c a], provided ad − bc ≠ 0.' },
        { id: 'la-c2-f5', front: 'Gauss-Jordan method for A⁻¹?', back: 'Row-reduce [A | I] to [I | A⁻¹].' },
        { id: 'la-c2-f6', front: 'Equivalent conditions for invertibility?', back: 'det(A) ≠ 0, n pivots, independent columns, Ax = 0 has only x = 0, Ax = b unique for every b.' },
        { id: 'la-c2-f7', front: 'Definition of linear independence?', back: 'c1v1 + … + ckvk = 0 implies every ci = 0.' },
        { id: 'la-c2-f8', front: 'Three subspace conditions?', back: 'Contains 0, closed under addition, closed under scalar multiplication.' },
        { id: 'la-c2-f9', front: 'Rank and nullity?', back: 'rank = number of pivots; nullity = number of free variables.' },
        { id: 'la-c2-f10', front: 'Rank–Nullity Theorem?', back: 'rank(A) + nullity(A) = n (number of columns).' },
      ],
    },

    /* ============================================================
       CHAPTER 3 — Determinants
       ============================================================ */
    {
      id: 'c3',
      number: 3,
      title: 'Determinants',
      subtitle: 'Definition, cofactor expansion, properties and singularity',
      summary: `
# Determinants

## 1. Definition

The **determinant** is a single scalar computed from a **square** matrix. It is written det(A) or |A|.

- It is defined **only for square matrices**.
- It tells you whether the matrix is invertible: det(A) ≠ 0 means invertible; det(A) = 0 means singular.
- For a 1 × 1 matrix: det[a] = a.

## 2. 2 × 2 determinant

For A = [a b; c d]:

    det(A) = ad − bc

That is the product of the main diagonal minus the product of the other diagonal.

**Example:** A = [4 3; 2 1] → det(A) = (4)(1) − (3)(2) = 4 − 6 = −2.

## 3. 3 × 3 determinant by cofactor expansion

For

    A = [ a11 a12 a13 ]
        [ a21 a22 a23 ]
        [ a31 a32 a33 ]

expanding along the first row:

    det(A) = a11(a22a33 − a23a32)
           − a12(a21a33 − a23a31)
           + a13(a21a32 − a22a31)

The signs alternate **+ − +** along the first row.

## 4. Minors and cofactors

- **Minor Mij** — the determinant left after deleting **row i** and **column j**.
- **Cofactor Cij = (−1)^(i+j) · Mij** — the minor with its sign.

Sign pattern for a 3 × 3 matrix:

    [ + − + ]
    [ − + − ]
    [ + − + ]

The determinant is the sum of each entry of a row multiplied by its cofactor:

    det(A) = a11C11 + a12C12 + a13C13

You may expand along **any row or any column** and get the same result. Choose the row or column with the **most zeros** to save work.

## 5. Properties of determinants

Let A and B be n × n matrices.

| Property | Result |
|---|---|
| Determinant of the identity | det(I) = 1 |
| Transpose | det(Aᵀ) = det(A) |
| Product | det(AB) = det(A)·det(B) |
| Inverse | det(A⁻¹) = 1 / det(A) |
| Scalar multiple | det(kA) = kⁿ · det(A) |
| Zero row or zero column | det(A) = 0 |
| Two equal rows or columns | det(A) = 0 |
| Row swap | Changes the sign of det |
| Adding a multiple of a row to another | Does **not** change det |
| Multiplying a row by k | Multiplies det by k |
| Triangular matrix | det = product of the diagonal entries |

These properties let you simplify a determinant before expanding.

## 6. Determinant and invertibility

For an n × n matrix A, the following are equivalent:

- det(A) ≠ 0
- A is invertible
- A has full rank (n pivots)
- The columns of A are linearly independent
- Ax = 0 has only the trivial solution

If det(A) = 0, the matrix is **singular**: it has no inverse, its columns are dependent, and Ax = 0 has non-trivial solutions.

## 7. Cofactor matrix and adjoint

- The **cofactor matrix** replaces each entry aij with its cofactor Cij.
- The **adjoint** adj(A) is the **transpose** of the cofactor matrix.
- Then:

    A⁻¹ = adj(A) / det(A)

This is the standard way to invert a 3 × 3 matrix by hand.

## 8. Worked example

Compute the determinant of

    A = [ 1 0 2 ]
        [ −1 3 1 ]
        [ 0 2 4 ]

Expand along the first row (signs + − +):

- C11: (3)(4) − (1)(2) = 12 − 2 = 10
- C12: (−1)(4) − (1)(0) = −4
- C13: (−1)(2) − (3)(0) = −2

    det(A) = 1(10) − 0(−4) + 2(−2) = 10 − 0 − 4 = 6

Since 6 ≠ 0, A is invertible.

> **Shortcut check for 3 × 3:** Sarrus' rule (repeat the first two columns) is fine for checking, but cofactor expansion is the method expected in the course.

## 9. Using row operations before expanding

Expanding a determinant is expensive, so simplify first. The operation "add a multiple of one row to another" **does not change the determinant**, which makes it ideal for creating zeros.

Start again with:

    A = [ 1 0 2 ]
        [ −1 3 1 ]
        [ 0 2 4 ]

Apply R2 → R2 + R1:

    [ 1 0 2 ]
    [ 0 3 3 ]
    [ 0 2 4 ]

Expand along the first **column** — two entries are zero:

    det(A) = 1 · det[3 3; 2 4] = (3)(4) − (3)(2) = 12 − 6 = 6

Same answer as before, with much less arithmetic. This is the strategy to use in the exam: **create zeros, then expand along the row or column with the most zeros.**

Remember the effects of the other operations:

- Swapping two rows **multiplies** the determinant by −1.
- Multiplying a row by k **multiplies** the determinant by k.

If you use either operation, adjust the result at the end. Adding a multiple of a row never needs adjustment.

## 10. Cramer's rule

For a square system \`Ax = b\` with \`det(A) ≠ 0\`, each variable is a ratio of determinants:

    xi = det(Ai) / det(A)

where \`Ai\` is A with column i replaced by b.

Solve:

    x + y + z = 6
    2x − y + z = 3
    x + 2y − z = 2

Compute the coefficient determinant:

    D = det [ 1  1  1 ]
            [ 2 −1  1 ]
            [ 1  2 −1 ]

    D = 1(1 − 2) − 1(−2 − 1) + 1(4 + 1) = −1 + 3 + 5 = 7

Replace column 1 by \`(6, 3, 2)\`:

    Dx = det [ 6  1  1 ]
             [ 3 −1  1 ]
             [ 2  2 −1 ]
       = 6(1 − 2) − 1(−3 − 2) + 1(6 + 2) = −6 + 5 + 8 = 7

So \`x = 7/7 = 1\`. Replacing column 2 gives \`Dy = 14\`, so \`y = 2\`. Replacing column 3 gives \`Dz = 21\`, so \`z = 3\`.

**Answer: (1, 2, 3).** Check in the second equation: \`2(1) − 2 + 3 = 3\`. ✓

Cramer's rule is elegant for 2 × 2 and 3 × 3 but requires \`n + 1\` determinants, so it is far slower than elimination for large systems. It is mainly an exam tool and a theoretical formula.

## 11. Geometric meaning: area, volume and orientation

For two vectors \`u = (a, c)\` and \`v = (b, d)\` in the plane, the matrix \`[a b; c d]\` has:

    |det| = |ad − bc| = area of the parallelogram spanned by u and v

If the vectors are parallel, the parallelogram collapses to a segment and the area is 0 — which matches \`det = 0\` and linear dependence.

In 3D, \`|det(A)|\` is the **volume** of the parallelepiped spanned by the three columns. In n dimensions it is the n-dimensional volume scale factor of the linear transformation.

The **sign** encodes orientation:

- positive → the transformation preserves orientation;
- negative → it flips orientation (a reflection);
- zero → it collapses the space into a lower dimension.

This is why a matrix with dependent columns is singular: it squashes a whole direction onto nothing, and no inverse can recover the lost information.

## 12. Exam traps

- A determinant is defined **only for square matrices**; a 2 × 3 matrix has no determinant.
- \`det(kA) = kⁿ det(A)\`, **not** \`k det(A)\` — every row is scaled.
- \`det(A + B) ≠ det(A) + det(B)\` in general; the determinant is **not** additive.
- \`det(AB) = det(A)det(B)\` but \`det(A + B)\` has no simple formula.
- A row swap changes the **sign**; forgetting to restore it is the most common lost mark.
- Adding a multiple of a row to another leaves the determinant **unchanged**.
- \`det(A) = 0\` means **singular**, not "the determinant does not exist".
- Cramer's rule needs \`det(A) ≠ 0\`; if it is zero, the rule cannot be applied.
`,
      keyTerms: [
        { term: 'Determinant', definition: 'A scalar computed from a square matrix that indicates invertibility and scales volumes.' },
        { term: 'Minor', definition: 'The determinant obtained after deleting one row and one column.' },
        { term: 'Cofactor', definition: 'A minor multiplied by the sign (−1)^(i+j).' },
        { term: 'Cofactor expansion', definition: 'Computing a determinant as a sum of entries times their cofactors along a row or column.' },
        { term: 'Singular matrix', definition: 'A square matrix with determinant zero, hence no inverse.' },
        { term: 'Adjoint', definition: 'The transpose of the cofactor matrix, used in A⁻¹ = adj(A)/det(A).' },
        { term: 'Triangular matrix', definition: 'A matrix with zeros on one side of the diagonal; its determinant is the product of the diagonal entries.' },
      ],
      formulas: [
        { label: '2 × 2 determinant', expr: 'det[a b; c d] = ad − bc' },
        { label: 'Cofactor', expr: 'Cij = (−1)^(i+j) Mij' },
        { label: 'Product rule', expr: 'det(AB) = det(A) det(B)' },
        { label: 'Transpose rule', expr: 'det(Aᵀ) = det(A)' },
        { label: 'Inverse rule', expr: 'det(A⁻¹) = 1 / det(A)' },
        { label: 'Scalar rule', expr: 'det(kA) = kⁿ det(A)' },
        { label: 'Adjoint inverse', expr: 'A⁻¹ = adj(A) / det(A)' },
      ],
      hintsAr: [
        { title: 'الإشارات', body: 'في الـ cofactor expansion الإشارة بتعتمد على (i + j): لو زوجي يبقى +، لو فردي يبقى −. جدول 3×3 هو + − + / − + − / + − +.' },
        { title: 'أسرع طريقة', body: 'افتح على الصف أو العمود اللي فيه أكبر عدد من الأصفار، لأن الحدود اللي فيها صفر بتختفي. ده بيوفر وقت كبير في الامتحان.' },
        { title: 'خصائص بتتسأل كتير', body: 'det(AB) = det(A)det(B)، و det(Aᵀ) = det(A)، ولو فيه صفين متساويين أو صف أصفار يبقى الـ det = 0. وتبديل صفين بيغيّر إشارة الـ det.' },
      ],
      questions: [
        {
          id: 'la-c3-q1',
          type: 'mcq',
          prompt: 'The determinant is defined only for:',
          options: ['Square matrices', 'Rectangular matrices', 'Symmetric matrices', 'Identity matrices'],
          answer: 0,
          explanation: 'Determinants require the same number of rows and columns.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q2',
          type: 'mcq',
          prompt: 'For A = [3 2; 1 4], det(A) equals:',
          options: ['10', '14', '5', '12'],
          answer: 0,
          explanation: 'det = (3)(4) − (2)(1) = 12 − 2 = 10.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q3',
          type: 'mcq',
          prompt: 'A 2 × 2 matrix has determinant 0. The matrix is:',
          options: ['Invertible', 'Singular', 'Symmetric', 'The identity'],
          answer: 1,
          explanation: 'A zero determinant means no inverse exists; the matrix is singular.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q4',
          type: 'mcq',
          prompt: 'The cofactor Cij is defined as:',
          options: ['Mij', '(−1)^(i+j) Mij', '(−1)^i Mij', 'Mij / det(A)'],
          answer: 1,
          explanation: 'The cofactor is the minor multiplied by the sign determined by the position (i, j).',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q5',
          type: 'mcq',
          prompt: 'Expanding a determinant along a row with many zeros is useful because:',
          options: [
            'It changes the determinant',
            'Terms multiplied by zero vanish, reducing the work',
            'It makes the matrix triangular',
            'It guarantees a positive determinant',
          ],
          answer: 1,
          explanation: 'Each term is entry × cofactor, so zero entries contribute nothing.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q6',
          type: 'mcq',
          prompt: 'If A is an n × n matrix and k is a scalar, det(kA) equals:',
          options: ['k det(A)', 'kⁿ det(A)', 'k² det(A)', 'det(A)'],
          answer: 1,
          explanation: 'Every one of the n rows is multiplied by k, and each row scaling multiplies the determinant by k.',
          difficulty: 'hard',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q7',
          type: 'mcq',
          prompt: 'For square matrices A and B of the same size, det(AB) equals:',
          options: ['det(A) + det(B)', 'det(A) · det(B)', 'det(A) − det(B)', 'det(A)/det(B)'],
          answer: 1,
          explanation: 'The determinant is multiplicative: det(AB) = det(A) det(B).',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q8',
          type: 'mcq',
          prompt: 'Swapping two rows of a matrix:',
          options: [
            'Leaves the determinant unchanged',
            'Multiplies the determinant by −1',
            'Makes the determinant zero',
            'Doubles the determinant',
          ],
          answer: 1,
          explanation: 'A row swap reverses orientation, so the determinant changes sign.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q9',
          type: 'mcq',
          prompt: 'If a matrix has two identical rows, its determinant is:',
          options: ['1', '0', 'Undefined', 'Equal to the trace'],
          answer: 1,
          explanation: 'Identical rows make the rows linearly dependent, so the determinant is zero.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q10',
          type: 'mcq',
          prompt: 'The determinant of a triangular matrix equals:',
          options: [
            'The sum of the diagonal entries',
            'The product of the diagonal entries',
            'Always 1',
            'Always 0',
          ],
          answer: 1,
          explanation: 'All cofactor terms except the diagonal product vanish, so det = a11·a22·…·ann.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q11',
          type: 'mcq',
          prompt: 'Adding a multiple of one row to another row:',
          options: [
            'Changes the sign of the determinant',
            'Multiplies the determinant by that multiple',
            'Leaves the determinant unchanged',
            'Sets the determinant to zero',
          ],
          answer: 2,
          explanation: 'This is an elementary row operation of the third type, and it preserves the determinant.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q12',
          type: 'mcq',
          prompt: 'Which formula gives the inverse using the adjoint?',
          options: ['A⁻¹ = adj(A) · det(A)', 'A⁻¹ = adj(A) / det(A)', 'A⁻¹ = det(A) / adj(A)', 'A⁻¹ = adj(A) + det(A)'],
          answer: 1,
          explanation: 'A⁻¹ = adj(A)/det(A), valid only when det(A) ≠ 0.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q13',
          type: 'mcq',
          prompt: 'det(Aᵀ) is equal to:',
          options: ['1/det(A)', 'det(A)', '−det(A)', 'det(A)²'],
          answer: 1,
          explanation: 'Transposing does not change the determinant.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q14',
          type: 'mcq',
          prompt: 'For an invertible matrix A, det(A⁻¹) equals:',
          options: ['det(A)', '1/det(A)', '−det(A)', '0'],
          answer: 1,
          explanation: 'From det(A·A⁻¹) = det(I) = 1, we get det(A⁻¹) = 1/det(A).',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q15',
          type: 'tf',
          prompt: 'A square matrix with det(A) = 0 can still be invertible.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'det(A) = 0 means the matrix is singular and has no inverse.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q16',
          type: 'tf',
          prompt: 'The determinant can be expanded along any row or any column.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Cofactor expansion works along any row or column, provided the correct sign pattern is used.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
      ],
      flashcards: [
        { id: 'la-c3-f1', front: 'Determinant of [a b; c d]?', back: 'ad − bc.' },
        { id: 'la-c3-f2', front: 'What does det(A) = 0 mean?', back: 'A is singular: no inverse, dependent columns, Ax = 0 has non-trivial solutions.' },
        { id: 'la-c3-f3', front: 'Cofactor formula?', back: 'Cij = (−1)^(i+j) · Mij, where Mij is the minor after deleting row i and column j.' },
        { id: 'la-c3-f4', front: 'Determinant sign pattern for 3 × 3?', back: '+ − + / − + − / + − +.' },
        { id: 'la-c3-f5', front: 'det(AB)?', back: 'det(A) · det(B).' },
        { id: 'la-c3-f6', front: 'det(Aᵀ)?', back: 'det(A) — transpose does not change the determinant.' },
        { id: 'la-c3-f7', front: 'Effect of swapping two rows?', back: 'The determinant changes sign (multiplied by −1).' },
        { id: 'la-c3-f8', front: 'Determinant of a triangular matrix?', back: 'The product of its diagonal entries.' },
        { id: 'la-c3-f9', front: 'Inverse using the adjoint?', back: 'A⁻¹ = adj(A) / det(A), with det(A) ≠ 0.' },
      ],
    },
  ],
  resources: [
    { label: 'Linear Algebra — Comprehensive Question Bank (Chapters 1–3)', file: 'Linear Algebra/Linear Algebra (BS-201) — Comprehensive Question Bank (Chapters 1–3).pdf', kind: 'pdf' },
    { label: 'Arabic summary — Linear Algebra (BS-201)', file: 'Linear Algebra/ملخص شرح Linear Algebra (BS-201).md', kind: 'pdf' },
  ],
}
