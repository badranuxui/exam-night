import type { ChapterExtra } from '../../types'

export const logicalProgrammingExtras: Record<string, ChapterExtra> = {
  'logical-programming/c1': {
    summaryAr: `
# مقدمة في البرمجة المنطقية (Logic Programming)

## 1. نماذج البرمجة (Programming paradigms)

الـ **paradigm** هو أسلوب تفكير في طريقة كتابة البرنامج.

| النموذج | الفكرة الأساسية | لغات نموذجية |
|---|---|---|
| **Imperative** | تقول **إزاي** تحل المشكلة: تسلسل أوامر وتغييرات في الحالة | C, Pascal |
| **Procedural** | Imperative مع procedures/functions | C, Fortran |
| **Object-oriented** | نظّم الحالة والسلوك في objects | Java, C++ |
| **Functional** | الحساب كتقييم دوال؛ immutability وrecursion | Haskell, Lisp |
| **Declarative** | تقول **إيه** اللي صحيح / إيه اللي لازم يتحسب، مش إزاي | SQL, Prolog |
| **Logic** | أعلن facts وrules؛ والنظام بيستنتج الإجابات | Prolog |

الـ **imperative** بيشبه معمارية **Von Neumann** (ذاكرة + تعليمات متسلسلة).

الـ **functional** بيركّز على first-class functions وimmutability وrecursion — **مش** mutable state.

والـ **declarative** بيسيب الـ "how" (search strategy والتحسين) لـ runtime بتاع اللغة.

## 2. إيه اللي يميز الـ logic programming؟

برنامج الـ logic هو **مجموعة عبارات عن إيه اللي صحيح**، مش تسلسل خطوات. والنظام بيستخدم **logical deduction** عشان يجاوب الأسئلة.

- الأساس النظري: **first-order predicate logic**.
- الحساب = **theorem proving**: الاستعلام هو theorem لازم يتثبت من البرنامج.
- المبرمج بيوفّر **facts** و**rules**؛ والمحرك بيوفّر البحث.

## 3. Facts وRules وQueries

**Fact** — حقيقة غير مشروطة:

    parent(sarah, emma).

ده بيعلن إن Sarah parent لـ Emma. الـ facts مش محتاجة إثبات؛ بتتقبل كصحيحة.

**Rule** — حقيقة شرطية، وتسمى **Horn clause**:

    grandparent(X, Z) :- parent(X, Y), parent(Y, Z).

تتقرأ: *X هو grandparent لـ Z **لو** X parent لـ Y **و** Y parent لـ Z.*

- **Head** — النتيجة (grandparent(X, Z)).
- **Body** — الشروط (parent(X, Y), parent(Y, Z)).
- **:-** تتقرأ **"if"**.
- **,** بين الأهداف معناها **AND**.
- **;** معناها **OR**.

**Query** — سؤال بيتوجه للبرنامج:

    ?- grandparent(sarah, Who).

الاستعلام بيشبه fact أو rule head. وبيبدأ عملية **theorem-proving**:

1. وحّد (unify) الاستعلام مع fact أو rule head.
2. لو كان rule، فـ body بتاعه بيبقى sub-goals جديدة.
3. كمّل لحد ما كل الـ sub-goals تتحقق، أو كل البدائل تخلص.

**yes/no query** فيها constants بس. و**generative query** فيها variables وبتطلب من Prolog يلاقي كل القيم اللي بتخليها صحيحة.

## 4. ليه الـ Rules مهمة

الـ Rules بتوفر **abstraction**. بدل ما تكتب كل grandparent facts صريحة، rule واحدة بتستنتجهم كلهم من parent facts. ده **knowledge representation + inference**: معرفة جديدة بتُستنتج عن طريق **chaining** للـ rules.

## 5. Resolution

- **Resolution Principle** قدّمها **Alan Robinson** (1965).
- الـ logic programming بيستخدم صيغة مقيدة وفعّالة اسمها **SLD resolution**:
  - **S**elective
  - **L**inear
  - **D**efinite clause resolution
- الـ **SLD** بتشتغل على **definite clauses** (Horn clauses فيها literal موجب واحد بالظبط).
- Prolog اتطورت بواسطة **Alain Colmerauer** و**Philippe Roussel** (مرسيليا)، بمساهمات من **Robert Kowalski** (المنطق) و**David Warren** (Warren Abstract Machine, WAM).

## 6. المعنى Declarative مقابل Procedural

برنامج Prolog له قراءتين:

| القراءة | السؤال اللي بتجاوب عليه |
|---|---|
| **Declarative** | *إيه اللي صحيح منطقياً؟* — معنى الـ facts والـ rules |
| **Procedural** | *إزاي Prolog بتبحث عن الإثبات؟* — ترتيب الـ clauses وترتيب الأهداف والـ backtracking |

المفروض الاتنين يتفقوا. لكن عملياً، **ترتيب الـ clauses** و**ترتيب الأهداف** بيأثروا على هل البرنامج المنطقي الصحيح بينتهي وكام سرعته. وعشان كده Prolog بتوصف بأنها **procedural interpretation of a declarative language**.

## 7. مصطلحات أساسية

- **Horn clause** — clause فيها literal موجب واحد على الأكثر؛ rule أو fact.
- **Predicate** — علاقة لها اسم، مثل parent/2 (الاسم + الـ arity).
- **Arity** — عدد الـ arguments بتاع الـ predicate.
- **Goal** — استدعاء predicate وProlog بتحاول تحققه.
- **Knowledge base** — مجموعة الـ facts والـ rules.

## 8. مصطلحات Prolog وقواعد الـ syntax

كل حاجة في Prolog عبارة عن **term**. فيه أربع أنواع:

| النوع | أمثلة | القاعدة |
|---|---|---|
| **Atom** | \`sarah\`, \`emma\`, \`likes\` | يبدأ بحرف **صغير**، أو يكون بين quotes: \`'New York'\` |
| **Variable** | \`X\`, \`Who\`, \`_Temp\` | يبدأ بحرف **كبير** أو \`_\` |
| **Number** | \`42\`, \`3.14\` | integer أو float |
| **Compound term** | \`parent(sarah, emma)\`, \`f(X, g(Y))\` | functor + arguments |

الـ predicate بتتعرف بـ **اسمها وarity**، وتتكتب \`parent/2\`. و\`parent/2\` و\`parent/3\` predicates مختلفين.

حقائق syntax بيستغلها الامتحان:

- كل clause بتنتهي بـ **نقطة** \`.\` — نسيانها syntax error.
- \`,\` جوه الـ body معناها **AND**؛ و\`;\` معناها **OR**؛ و\`->\` معناها if-then.
- \`_\` هو الـ **anonymous variable**: كل \`_\` متغير مختلف ومش بيتم ربطه للاستخدام بعدين.
- \`%\` بيبدأ تعليق سطر؛ و\`/* … */\` تعليق بلوك.
- الـ atoms اللي فيها مسافات أو حروف كبيرة لازم تتكتب بين quotes: \`'John'\` atom، بينما \`John\` variable.

## 9. الـ Unification واستعلام متتبع

**Unification** بيخلي termين متطابقين عن طريق إيجاد **substitution** لمتغيراتهم. ده العملية الأساسية ورا كل خطوة في Prolog.

البرنامج:

    parent(sarah, emma).
    parent(emma, john).
    grandparent(X, Z) :- parent(X, Y), parent(Y, Z).

الاستعلام:

    ?- grandparent(sarah, Who).

التتبع:

1. وحّد الاستعلام مع رأس الـ rule \`grandparent(X, Z)\`: \`X = sarah\`، \`Z = Who\`.
2. الـ body بيبقى أهداف جديدة: \`parent(sarah, Y)\`، \`parent(Y, Who)\`.
3. \`parent(sarah, Y)\` بتتوحد مع الـ fact الأول: \`Y = emma\`.
4. \`parent(emma, Who)\` بتتوحد مع الـ fact التاني: \`Who = john\`.
5. مفيش أهداف باقية، فالاستعلام بينجح بـ **\`Who = john\`**.

لو المستخدم كتب \`;\`، Prolog بتعمل **backtrack** لآخر choice point وتدور على حل تاني. ولو مفيش، بتطبع \`false\` (أو \`no\`).

**Unification مش comparison.** \`X = Y\` بتحاول التوحيد؛ \`X == Y\` بتختبر التطابق من غير ربط؛ \`X \= Y\` بتنجح لما مفيش توحيد. \`2 = 1 + 1\` بيفشل لأن \`1 + 1\` مش بيتقيّم بـ \`=/2\`؛ بينما \`2 =:= 1 + 1\` بينجح لأن \`=:=\` بتقيّم الحساب.

## 10. ترتيب البحث والـ Backtracking

Prolog بتدور **من فوق لتحت** في الـ clauses و**من الشمال لليمين** في الأهداف. كل clause ممكن تطابق بتعمل **choice point**.

معطى:

    likes(mary, wine).
    likes(john, wine).
    likes(john, beer).

الاستعلام \`?- likes(john, X).\` بيربط \`X = wine\` الأول. وعند الـ backtracking بيلاقي \`X = beer\`. ترتيب الإجابات بيتبع ترتيب الـ facts في الملف — وده الجانب الـ **procedural** في Prolog.

نتيجتين:

- **ترتيب الـ clauses بيغيّر الإجابات والانتهاء.** rule متكررة قبل الـ base case ممكن تلف للأبد.
- **الهدف اللي بيفشل بيطلق backtracking** لآخر choice point، وبيلغي الربط اللي حصل بعده.

مثال infinite loop كلاسيكي:

    loop :- loop.

\`?- loop.\` عمره ما ينتهي لأن كل محاولة بتعمل نفس الهدف من جديد. منطقيًا الـ clause سليمة؛ عمليًا قاتلة.

## 11. الـ Recursion مع Base Case

علاقة الـ ancestor هي المثال المتكرر القياسي:

    ancestor(X, Y) :- parent(X, Y).                 % base case
    ancestor(X, Y) :- parent(X, Z), ancestor(Z, Y). % recursive case

تتبع \`?- ancestor(sarah, Who).\` مع الـ parent facts اللي فوق:

1. جرّب الـ base case: \`parent(sarah, Who)\` بيدّي \`Who = emma\`.
2. عند الـ backtracking، جرّب الـ recursive case: \`parent(sarah, Z)\` بيدّي \`Z = emma\`، وبعدين \`ancestor(emma, Who)\`.
3. بالتكرار، \`parent(emma, Who)\` بيدّي \`Who = john\`.
4. الـ backtracking تاني ممكن يلاقي أحفاد أكتر.

الـ **base case لازم تيجي الأول** في الصيغة دي. لو الـ recursive clause كانت الأول، Prolog هيفضل يتكرر قبل ما يجرّب الـ parent fact المباشر، والاستعلام ممكن يلف.

## 12. فخاخ الامتحان

- الـ **fact** غير شرطية؛ والـ **rule** عندها body. \`parent(sarah, emma).\` fact مش rule.
- \`:-\` معناها **if**، والـ head هو **النتيجة** مش الشرط.
- \`,\` هي **AND**، و\`;\` هي **OR**، و\`.\` بتنتهي الـ clause.
- **الـ atoms تبدأ صغيرة؛ والمتغيرات تبدأ كبيرة.** \`john\` atom؛ \`John\` variable.
- \`_\` مجهول وكل ظهور مستقل؛ \`_X\` متغير مسمّى (تحذير بس لو مش مستخدم).
- Prolog **declarative في المعنى لكن procedural في التنفيذ**؛ ترتيب الـ clauses والأهداف مهم.
- الـ Unification **بتربط** المتغيرات؛ مش نفس المساواة الحسابية.
- الـ SLD resolution بتشتغل على **Horn clauses**؛ والـ resolution العامة في first-order logic أقوى من اللي Prolog بتنفذه.
`,
    examples: [
      {
        title: 'A family knowledge base',
        kind: 'code',
        language: 'prolog',
        caption: 'Facts plus a recursive rule.',
        captionAr: 'facts مع rule متكررة.',
        code: `parent(ali, omar).
parent(omar, sara).
parent(sara, nour).

male(ali).
male(omar).
female(sara).
female(nour).

% X is an ancestor of Y if X is a parent of Y
ancestor(X, Y) :- parent(X, Y).

% ...or if X is a parent of someone who is an ancestor of Y
ancestor(X, Y) :- parent(X, Z), ancestor(Z, Y).

% queries
?- ancestor(ali, nour).     % true
?- ancestor(nour, ali).     % false
?- ancestor(ali, Who).      % Who = omar ; Who = sara ; Who = nour`,
        solution: `The first rule is the **base case**; the second is the **recursive case**. Prolog proves \`ancestor(ali, nour)\` by chaining \`parent(ali, omar)\` → \`parent(omar, sara)\` → \`parent(sara, nour)\`. The query with \`Who\` returns **three solutions** on backtracking.`,
        solutionAr: `القاعدة الأولى هي **base case**، والتانية **recursive case**. Prolog بيثبت \`ancestor(ali, nour)\` بسلسلة \`parent(ali, omar)\` → \`parent(omar, sara)\` → \`parent(sara, nour)\`. الاستعلام بـ \`Who\` بيرجع **3 حلول** مع الـ backtracking.`,
      },
      {
        title: 'Rule with AND and OR',
        kind: 'code',
        language: 'prolog',
        caption: 'Comma means AND, semicolon means OR.',
        captionAr: 'الفاصلة AND والفاصلة المنقوطة OR.',
        code: `% AND: both goals must succeed
grandparent(X, Z) :- parent(X, Y), parent(Y, Z).

% OR: either goal is enough
sibling(X, Y) :-
    parent(P, X),
    parent(P, Y),
    X \\= Y.

% OR written explicitly
can_enter(X) :- adult(X) ; has_ticket(X).`,
        solution: `\`grandparent\` uses a **comma** to join two goals: both must be true. \`can_enter\` uses a **semicolon**: Prolog tries \`adult(X)\` first, and if it fails it tries \`has_ticket(X)\`. The same rule could be written as two separate clauses.`,
        solutionAr: `\`grandparent\` بتستخدم **comma** بين هدفين: لازم الاتنين ينجحوا. \`can_enter\` بتستخدم **semicolon**: Prolog بيجرب \`adult(X)\` الأول، ولو فشل بيجرب \`has_ticket(X)\`. نفس القاعدة ممكن تتكتب كـ clause منفصلة لكل حالة.`,
      },
    ],
  },

  'logical-programming/c2': {
    summaryAr: `
# Syntax وSemantics في Prolog

## 1. المصطلحات (Terms)

كل حاجة في Prolog هي **term**. وفيه أربع أنواع:

| النوع | أمثلة | القاعدة |
|---|---|---|
| **Atom** | john, cat, 'CS 312' | يبدأ بحرف **صغير (lowercase)**، أو يكون بين علامات اقتباس |
| **Number** | 42, 3.14, −7 | Integer أو real |
| **Variable** | X, Who, _Temp, _ | يبدأ بحرف **كبير (uppercase)** أو underscore |
| **Compound term** | parent(ali, omar), book(prolog, 2026) | functor(arg1, …, argn) |

- الـ **functor** هو اسم الـ compound term: في book(prolog, 2026)، الـ functor هو **book**.
- الـ **arity** هو عدد الـ arguments: parent(ali, omar) عنده arity **2**، وبيتكتب parent/2.
- الـ compound term ممكن يحتوي compound terms، فيكوّن هيكل **شبه شجرة**: owns(john, book(prolog, clocksin)).
- أي atom فيه مسافات أو رموز خاصة لازم يكون **بين علامات اقتباس**: 'CS 312'.
- الـ anonymous variable **_** بتستخدم لما تكون محتاج قيمة شكلياً بس مش هتستخدمها. وكل _ بتعتبر متغير جديد.

## 2. Facts

الـ fact هو predicate متبوع بنقطة:

    cat(tom).
    parent(ali, omar).

بيعلن حقيقة غير مشروطة: Tom قط؛ وAli parent لـ Omar.

## 3. Rules

    Head :- Body.

- **:-** معناها **if**.
- الـ body ممكن يحتوي كذا goal مفصولين بفواصل (**AND**) أو semicolons (**OR**).
- الـ rule بتعبّر عن **conditional truth**: الـ head صحيح لما كل goals الـ body تكون صحيحة.

    grandparent(X, Z) :- parent(X, Y), parent(Y, Z).

المتغيرات **local to the clause**. نفس اسم المتغير جوه نفس الـ clause معناه نفس القيمة؛ ونفس الاسم في clauses مختلفة ملهوش علاقة ببعضه.

## 4. Unification

الـ **unification** بتخلي termين متطابقين عن طريق **binding variables**. وهي العملية الأساسية في Prolog.

قواعد الـ unification:

1. الـ atomين يتوحدوا بس لو كانوا متطابقين.
2. المتغير يتوحد مع أي حاجة (وبيتعمله binding).
3. الرقمين يتوحدوا بس لو كانوا متساويين.
4. الـ compound termين يتوحدوا بس لو **functors وarities متطابقة**، وarguments بتوعهم تتوحد **recursively**.

مثال:

    ?- likes(john, X) = likes(john, pizza).

بينجح مع **X = pizza**.

الـ unification مختلفة عن فحص المساواة العادي: المساواة بتقارن بس، بينما unification بتقدر **تعمل bind للمتغيرات** وتنشر الـ bindings دي على الاستعلام كله.

لو الـ unification فشلت في أي نقطة، Prolog بتعمل **backtrack** لآخر choice point.

## 5. الـ Occurs check

بشكل افتراضي Prolog بتتجاهل الـ **occurs check**، فـ X = f(X) ممكن تنجح وتكوّن term دائري (cyclic). الـ occurs check (unify_with_occurs_check/2) بيمنع ده لكنه بيكلف وقت.

## 6. القوائم (Lists)

القائمة compound term بـ functor **.**/2 (dot) وarity 2، وبتتكتب بأقواس مربعة.

    [a, b, c]
    []                 القائمة الفاضية
    [H | T]            الـ head H والـ tail T

- **Head** — أول عنصر.
- **Tail** — باقي القائمة (وهي نفسها قائمة).
- [a, b, c] هي بالظبط '.'(a, '.'(b, '.'(c, []))).

Built-ins مفيدة:

- member(X, L) — X عنصر في L.
- append(A, B, C) — C هو concatenation بتاع A وB.
- length(L, N) — N عدد العناصر.
- reverse(L, R) — R هو عكس L.

القوائم بتتعالج recursively: القائمة الفاضية هي الـ base case، و[H|T] هي الـ recursive case.

## 7. الحساب (Arithmetic)

Prolog بتفرّق بين **terms** و**evaluated expressions**.

- 2 + 3 هو term، مش الرقم 5.
- عامل **is** بيقيّم الناحية اليمين ويوحد الناتج مع الناحية الشمال:

    X is 2 + 3.      → X = 5
    X =:= 5.         → مساواة رقمية (بتقيّم الناحيتين)

عوامل المقارنة (الناحيتين بيتقيّموا):

| العامل | المعنى |
|---|---|
| =:= | يساوي |
| \\\\= | لا يساوي |
| < | أصغر من |
| > | أكبر من |
| =< | أصغر من أو يساوي |
| >= | أكبر من أو يساوي |

**مقارنة الـ Terms** (بدون تقييم): ==, \\\\==, @<, @>, @=<, @>=.

## 8. عوامل المساواة

| العامل | المعنى |
|---|---|
| **=** | Unification (ممكن تعمل binding للمتغيرات) |
| **\\\\=** | غير قابل للتوحيد (not unifiable) |
| **==** | Terms متطابقة (بدون binding) |
| **\\\\==** | Terms غير متطابقة |
| **is** | تقييم حسابي وunification |

> **فخ الامتحان:** X = 2 + 3 بتربط X بالـ term 2 + 3؛ أما X is 2 + 3 بتربط X بالرقم 5.

## 9. Recursion

Prolog ملهاش loops؛ التكرار بيتعبّر عنه بـ **recursion**:

    count([], 0).
    count([_|T], N) :- count(T, N1), N is N1 + 1.

أي recursive predicate محتاج **base case** و**recursive case**، والاستدعاء recursive لازم يتقدم ناحية الـ base case.

## 10. معالجة القوائم خطوة بخطوة

القوائم بتتعالج بمطابقة \`[]\` و\`[H|T]\`.

**\`member/2\`:**

    member(X, [X|_]).
    member(X, [_|T]) :- member(X, T).

تتبع \`?- member(b, [a, b, c]).\`

1. الـ clause الأول: \`X = b\`، والـ head \`[b|_]\` مقابل \`[a,b,c]\` → \`b\` ≠ \`a\`، فشل.
2. الـ clause التاني: تخطى \`a\`، وكرر على \`[b, c]\`.
3. الـ clause الأول مع \`[b, c]\`: \`X = b\`، والـ head يطابق → **true**.

**\`append/3\`:**

    append([], L, L).
    append([H|T], L, [H|R]) :- append(T, L, R).

تتبع \`?- append([a, b], [c, d], R).\`

1. الـ clause الـ recursive: \`H = a\`، ومحتاج \`append([b], [c,d], R1)\`.
2. الـ clause الـ recursive: \`H = b\`، ومحتاج \`append([], [c,d], R2)\`.
3. الـ base case: \`R2 = [c, d]\`.
4. الرجوع بيدّي \`R1 = [b, c, d]\` و\`R = [a, b, c, d]\`.

**\`length/2\`:**

    len([], 0).
    len([_|T], N) :- len(T, N1), N is N1 + 1.

تتبع \`?- len([a, b], N).\`

1. \`len([b], N1)\` → \`len([], N2)\` → \`N2 = 0\`.
2. \`N1 is 0 + 1\` → \`N1 = 1\`.
3. \`N is 1 + 1\` → **\`N = 2\`**.

لاحظ إن \`is\` ضرورية للحساب. لو كتبت \`N = N1 + 1\` كان \`N\` هيتربط بالـ **term** \`N1 + 1\`، مش برقم.

## 11. التكرار الحسابي: factorial وgcd

**Factorial:**

    fact(0, 1).
    fact(N, F) :- N > 0, N1 is N - 1, fact(N1, F1), F is N * F1.

تتبع \`?- fact(3, F).\`

1. \`3 > 0\`، \`N1 = 2\`، كرر \`fact(2, F1)\`.
2. \`2 > 0\`، \`N1 = 1\`، كرر \`fact(1, F2)\`.
3. \`1 > 0\`، \`N1 = 0\`، كرر \`fact(0, F3)\` → base case \`F3 = 1\`.
4. الرجوع: \`F2 = 1 × 1 = 1\`، \`F1 = 2 × 1 = 2\`، \`F = 3 × 2 = 6\`.

**Greatest common divisor (Euclid):**

    gcd(X, 0, X).
    gcd(X, Y, G) :- Y > 0, R is X mod Y, gcd(Y, R, G).

تتبع \`?- gcd(48, 18, G).\`

1. \`48 mod 18 = 12\` → \`gcd(18, 12, G)\`.
2. \`18 mod 12 = 6\` → \`gcd(12, 6, G)\`.
3. \`12 mod 6 = 0\` → \`gcd(6, 0, G)\`.
4. الـ base case → **\`G = 6\`**.

الشرط \`Y > 0\` بيمنع الـ clause التاني من اللف لما \`Y\` توصل 0؛ وبعدها الـ base case بتعالجها. ده مكافئ Prolog لشرط loop + حالة توقف.

## 12. الـ Unification بتفصيل

| الهدف | النتيجة | ليه |
|---|---|---|
| \`f(X, b) = f(a, Y)\` | \`X = a, Y = b\` | نفس الـ functor/arity، والـ arguments بتتوحد |
| \`f(X, X) = f(a, b)\` | **بيفشل** | \`X\` لازم تكون \`a\` و\`b\` مع بعض |
| \`f(X) = g(X)\` | **بيفشل** | الـ functors مختلفة |
| \`f(X) = f(a, b)\` | **بيفشل** | الـ arities مختلفة (1 مقابل 2) |
| \`X = f(X)\` | بينجح افتراضيًا | مفيش occurs check → term دائري |
| \`X = 3, X = 4\` | **بيفشل** | \`X\` مش ممكن تكون 3 و4 |

الـ **occurs check** هو اختبار إن المتغير مش موجود جوه الـ term اللي بيتوحد معاه. Prolog القياسية بتسيبه لسرعة الأداء، فـ \`X = f(X)\` بيعمل term لا نهائي. و\`unify_with_occurs_check(X, f(X))\` بيفشل بدل كده. نظريًا الـ occurs check لازم لسلامة المنطق؛ عمليًا Prolog بيقايضه بالسرعة.

## 13. فخاخ الامتحان

- \`X = 2 + 3\` بيدّي الـ **term** \`2 + 3\`؛ و\`X is 2 + 3\` بيدّي **5**.
- \`=:=\` بتقارن أرقام بعد التقييم؛ و\`==\` بتقارن terms بدون تقييم.
- \`=<\` معناها "أصغر من أو يساوي" في Prolog — **مش** \`<=\`.
- \`[_|T]\` بتتجاهل الـ head؛ و\`[H|T]\` بتربطه.
- \`append([], L, L)\` هي الـ base case؛ من غيرها التكرار مش هينتهي.
- المتغير **محلي في الـ clause**؛ نفس الاسم في clause تانية غير مرتبط.
- فشل الـ unification بيطلق **backtracking**، مش exception.
- الـ cyclic term من \`X = f(X)\` قانوني افتراضيًا لكن بيكسر predicates كتير بتمشي عليه.
`,
    examples: [
      {
        title: 'member/2 and length/2',
        kind: 'code',
        language: 'prolog',
        caption: 'Classic recursive list predicates.',
        captionAr: 'أشهر predicates متكررة على الـ lists.',
        code: `% member(X, L): X occurs in list L
member(X, [X | _]).
member(X, [_ | T]) :- member(X, T).

% length(L, N): N is the number of elements in L
length([], 0).
length([_ | T], N) :-
    length(T, N1),
    N is N1 + 1.

% queries
?- member(b, [a, b, c]).      % true
?- member(X, [a, b, c]).      % X = a ; X = b ; X = c
?- length([a, b, c], N).      % N = 3`,
        solution: `\`member\` has two clauses: the **base case** matches when the head equals \`X\`, and the **recursive case** skips the head and searches the tail. \`length\` recurses to \`[]\` (length 0) and adds 1 while unwinding. Note the use of \`is\` to evaluate \`N1 + 1\`.`,
        solutionAr: `\`member\` فيها clause للـ **base case** لما الـ head يساوي \`X\`، وclause **recursive** بتتخطى الـ head وتدور في الـ tail. \`length\` بتفضل تتكرر لحد \`[]\` (طول 0) وتضيف 1 وهي راجعة. لاحظ استخدام \`is\` لتقييم \`N1 + 1\`.`,
      },
      {
        title: 'Unification trace',
        kind: 'problem',
        caption: 'What does Prolog bind?',
        captionAr: 'Prolog هيربط إيه؟',
        solution: `Query: \`?- f(X, b) = f(a, Y).\`

1. Both terms have the same functor \`f/2\`, so unify arguments pairwise.
2. \`X = a\` binds \`X\`.
3. \`b = Y\` binds \`Y\`.
4. Result: \`X = a, Y = b\` → **true**.

Query: \`?- f(X, X) = f(a, b).\`
1. \`X = a\` from the first argument.
2. The second argument now requires \`a = b\`, which fails.
3. Result: **false**.

Query: \`?- X = 2 + 3, Y is X.\`
- \`X\` is bound to the **term** \`2 + 3\`.
- \`is\` evaluates it, so \`Y = 5\`.`,
        solutionAr: `الاستعلام: \`?- f(X, b) = f(a, Y).\`

1. الاتنين نفس الـ functor \`f/2\`، فنوحّد الـ arguments واحد واحد.
2. \`X = a\` بيربط \`X\`.
3. \`b = Y\` بيربط \`Y\`.
4. الناتج: \`X = a, Y = b\` → **true**.

الاستعلام: \`?- f(X, X) = f(a, b).\`
1. \`X = a\` من الـ argument الأول.
2. الـ argument التاني بقى بيلزم \`a = b\`، وده بيفشل.
3. الناتج: **false**.

الاستعلام: \`?- X = 2 + 3, Y is X.\`
- \`X\` اتربط بالـ **term** \`2 + 3\`.
- \`is\` بتقيّمه، فـ \`Y = 5\`.`,
      },
    ],
  },

  'logical-programming/c3': {
    summaryAr: `
# الـ Interpreter ونموذج التنفيذ في Prolog

## 1. الـ Interpreter

Prolog أفضل وصف لها إنها **theorem prover**، مش executor تقليدي.

- لما تعمل **consult** لملف، الـ facts والـ rules بتاعته بتتحمل في الـ **internal database** (knowledge base).
- الاستعلام بيتحول إلى **goal**؛ والـ interpreter بيحاول يثبته من قاعدة البيانات.
- النتيجة بتكون **success مع bindings**، أو **failure**، أو ممكن يدخل في loop.

## 2. العملية الأساسية: Unification

كل خطوة تنفيذ بتعتمد على **unification**:

1. خد الـ goal الحالي.
2. حاول توحده مع head بتاع clause، بالترتيب اللي الـ clauses ظاهرة بيه.
3. لو توحد مع **fact**، الـ goal بينجح فوراً مع الـ bindings.
4. لو توحد مع **rule**، goals الـ body بتاعتها بتبقى sub-goals جديدة.

من غير unification، Prolog هتفقد **قوتها الـ declarative** ومش هتقدر تنشر الـ bindings.

## 3. استراتيجية البحث

Prolog بتستخدم بحث **depth-first, left-to-right**:

- **Left-to-right** — الـ goals في الـ body بتتحل بالترتيب المكتوب.
- **Depth-first** — بعد اختيار clause، Prolog بتلتزم بـ sub-goals بتاعتها قبل ما تجرب الـ clause اللي بعدها.

النتائج المترتبة:

- ترتيب **الـ clauses** مهم: أول clause مطابقة بتتجرب الأول.
- ترتيب **الـ goals** مهم: recursive rule بترتيب سيئ ممكن تلف للأبد.
- البحث بيكوّن **شجرة مسارات إثبات محتملة**.

## 4. Choice points والـ Backtracking

الـ **choice point** بتتعمل كل ما يبقى فيه أكتر من clause (أو أكتر من إجابة) ممكنة تحقق goal.

لما goal **تفشل**، Prolog بتعمل **backtrack**:

1. ترجع لآخر choice point.
2. **تفك (release) الـ bindings** اللي اتعملت من النقطة دي.
3. تجرب البديل اللي بعده.

ده **non-determinism متطبق بالـ backtracking**. وبيخلي الاستعلام الواحد يطلع كذا حل.

مثال:

    parent(mary, john).
    parent(mary, anne).

    ?- parent(mary, X).

X = john الأول؛ وعند الـ backtracking، X = anne.

## 5. SLD Resolution

تنفيذ Prolog هو **SLD resolution**:

- **Selective** — بيتختار goal واحدة في كل مرة (الأقصى شمالاً).
- **Linear** — الـ resolvent عبارة عن تسلسل goals مشتق من اللي قبله.
- **Definite** — الـ clauses هي definite (Horn) clauses.

اجتماع SLD resolution مع depth-first search بيكون **complete للـ Horn clauses بس لما مساحة البحث تكون محدودة (finite)**؛ الفروع اللانهائية ممكن تسبب non-termination.

## 6. Recursion والـ Termination

Prolog ملهاش loop constructs؛ التكرار بيتعمل بالـ recursion.

    count([], 0).
    count([_|T], N) :- count(T, N1), N is N1 + 1.

- الـ **base case** لازم تيجي قبل (أو تكون قابلة للتمييز عن) الـ recursive case.
- كل recursive call لازم تصغّر المشكلة (list أقصر، رقم أصغر).
- recursive rule فيها الـ recursive goal **قبل** الـ base case ممكن تلف للأبد.

## 7. عامل الـ Cut (!)

الـ **cut** هو control operator بيـ**commit** على الاختيارات اللي اتعملت لحد دلوقتي.

- بترمي (discard) الـ choice points اللي اتعملت من وقت الدخول في الـ parent goal.
- بتمنع الـ backtracking للـ clauses الأسبق في الـ predicate.
- **مش** بتأثر على الاختيارات اللي اتعملت قبل استدعاء الـ predicate.

استخدامات شائعة:

- تخلي الـ predicate **deterministic** لما تكون إجابة واحدة صحيحة بس.
- تنفيذ **if-then-else**.
- منع استكشاف غير ضروري.

    max(X, Y, X) :- X >= Y, !.
    max(_, Y, Y).

من غير الـ cut، الـ clause التانية ممكن تنجح كمان عند الـ backtracking، فتدّيك إجابة تانية غلط.

## 8. Negation as Failure

Prolog ملهاش classical negation. بتستخدم **negation as failure**:

    \\+ Goal

بتنجح لو الـ Goal **فشلت**، وتفشل لو الـ Goal نجحت. ودي سليمة (sound) للـ ground goals، لكن ممكن تدّي نتائج غير متوقعة لما المتغيرات تكون unbound.

## 9. fail وإجبار الـ Backtracking

الـ built-in **fail** بتفشل دايماً. وكتير بتتستخدم مع loop لإجبار Prolog تجرب كل البدائل:

    print_all :- parent(mary, X), write(X), nl, fail.
    print_all.

أول clause بتطبع إجابة وبعدين تفشل، فتجبر الـ backtracking؛ والـ clause التانية بتخلي الـ predicate ينجح في الآخر.

## 10. Tracing

- **trace.** بتشغّل الـ debugger.
- **notrace.** بتقفله.
- الـ trace بيوضح ports: **Call** و**Exit** و**Redo** و**Fail**، ودي بتكشف البحث والـ backtracking خطوة بخطوة.

## 11. Built-in Collection Predicates

- **findall(X, Goal, List)** — بتجمع كل الحلول، بما فيهم التكرار.
- **bagof(X, Goal, List)** — بتجمع الحلول مجمعة حسب الـ free variables؛ وتفشل لو مفيش حلول.
- **setof(X, Goal, List)** — زي bagof لكن بترتب وتشيل التكرار.

## 12. التعقيد وتحذيرات عملية

- Depth-first search ممكن تستهلك stack كبير في الـ recursion العميق.
- الـ left-recursive rules ممكن تلف للأبد؛ أعد كتابتها بحيث تستهلك الـ input الأول.
- ترتيب الـ facts بيأثر على أنهي حل يظهر الأول، لكن مش على مجموعة الحلول (لو البحث بينتهي).
- الـ Cut بتغيّر المعنى **procedural** وممكن تدمر القراءة **declarative** لو استخدمت بلا حذر.

## 13. الـ Cut خطوة بخطوة

الـ cut \`!\` بينجح دايمًا، لكن كـ **side effect** بيرمي الـ choice points اللي اتعملت من وقت الدخول في الـ predicate الحالي. وبعد الـ cut، Prolog مش هيقدر يرجع للـ clauses الأسبق في نفس الـ predicate.

**Deterministic maximum:**

    max(X, Y, X) :- X >= Y, !.
    max(_, Y, Y).

- \`?- max(3, 5, M).\` → \`3 >= 5\` بتفشل **قبل** الـ cut، فالـ clause الأول بيفشل عادي والتاني بيدّي \`M = 5\`.
- \`?- max(7, 5, M).\` → \`7 >= 5\` بتنجح، والـ cut بيثبت على الـ clause دي، و\`M = 7\`. ولو طلبت حلول أكتر بيرجع \`false\`، لأن الـ cut شال الـ clause البديلة.

**استخدام خطر — "first" child:**

    parent(mary, john).
    parent(mary, anne).

    first_child(P, C) :- parent(P, C), !.

\`?- first_child(mary, C).\` بيدّي \`C = john\`؛ ولما تكتب \`;\` بيدّي \`false\`. الـ cut رمى الـ parent fact التانية، فالـ predicate مابقاش يقدر يعدّد كل الأطفال. الـ cut بيخلي الـ predicate أسرع لكن **أقل عمومية**.

**If-then-else:**

    classify(N, positive) :- N > 0, !.
    classify(N, zero)     :- N =:= 0, !.
    classify(_, negative).

الـ cuts بتخلي الـ clauses متنافية. نفس المنطق ممكن يتكتب بـ \`-> ;\`:

    classify(N, C) :- ( N > 0 -> C = positive ; C = non_positive ).

## 14. findall مقابل bagof مقابل setof

معطى:

    age(mary, 25).
    age(john, 25).
    age(anne, 30).

| الهدف | الناتج | ملاحظات |
|---|---|---|
| \`findall(X, age(X, _), L)\` | \`L = [mary, john, anne]\` | عمره ما بيفشل؛ و\`[]\` لما مفيش حلول |
| \`setof(X, age(X, _), L)\` | \`L = [anne, john, mary]\` | بيرتب ويشيل التكرار |
| \`bagof(X, age(X, A), L)\` | \`A = 25, L = [mary, john]\` بعدين \`A = 30, L = [anne]\` | بيجمّع حسب المتغير الحر \`A\`؛ و**بيفشل** لو مفيش حلول |

الفرق الجوهري هو **المتغير الحر**. في \`bagof\`، المتغير \`A\` مش مربوط بالـ template \`X\`، فـ \`bagof\` بتطلع حل لكل قيمة لـ \`A\`. أما في \`findall\`، المتغيرات الحرة بتتعامل existentially وكل الحلول بتتجمع في list واحدة.

عشان كده \`bagof\` ممكن تفشل: لو مفيش حلول يبقى مفيش group ترجعه، بينما \`findall\` بترجع الـ list الفاضية بسهولة.

## 15. قراءة الـ Trace

شغّل الـ debugger بـ \`trace.\` وقفله بـ \`notrace.\`. Prolog بتطبع أربع **ports**:

| Port | المعنى |
|---|---|
| **Call** | الهدف على وشك المحاولة |
| **Exit** | الهدف نجح |
| **Redo** | الـ backtracking دخل الهدف تاني لحل تاني |
| **Fail** | الهدف فشل |

لـ \`?- max(7, 5, M).\` التتبع المبسط:

    Call:  max(7, 5, _)
    Call:  7 >= 5
    Exit:  7 >= 5
    Exit:  max(7, 5, 7)

لأي هدف فيه بدائل، الـ \`Exit\` بيتلوه \`Redo\` لما تطلب إجابات أكتر، وبعدها إما \`Exit\` تاني أو \`Fail\`. والمسافات البادئة بتوضح **عمق** شجرة الإثبات، وده بالظبط depth-first stack.

مخرجات الـ trace أسرع طريقة تشخّص بيها \`false\` غير متوقع: بتشوف أنهي sub-goal فشل وانهي clause اتختار.

## 16. فخاخ الامتحان

- الـ cut **مش بترجع** الـ bindings؛ هي بس بترمي الـ choice points. الربط اللي حصل قبل الـ cut بيفضل.
- \`\+ Goal\` هي **negation as failure**، مش classical negation. \`\+ X = 1\` والمتغير \`X\` غير مربوط **بيفشل**، لأن \`X = 1\` بينجح ويربط \`X\`.
- \`findall\` عمرها ما بتفشل؛ \`bagof\` بتفشل لما مفيش حلول؛ \`setof\` بترتب وتشيل التكرار.
- Prolog بتدور **depth-first**، مش breadth-first، فهي **incomplete** على الفروع اللانهائية.
- ترتيب الـ clauses بيغيّر **أنهي** حل يظهر الأول، لكن مش **مجموعة** الحلول لما البحث بينتهي.
- الـ **left-recursive** rule زي \`p(X) :- p(X).\` بتلف قبل ما توصل لأي base case.
- الـ cut جوه predicate بتقص بدائل **نفس الـ predicate**، مش أي اختيارات عشوائية في الـ caller.
- \`fail\` built-in بيفشل دايمًا؛ وبيتستخدم عن قصد لإجبار backtracking شامل.
`,
    examples: [
      {
        title: 'Backtracking with multiple solutions',
        kind: 'code',
        language: 'prolog',
        caption: 'Watch the choice points.',
        captionAr: 'راقب الـ choice points.',
        code: `likes(ali, tea).
likes(ali, coffee).
likes(sara, tea).

?- likes(ali, Drink).
% Drink = tea ;
% Drink = coffee ;
% false.

?- likes(Who, tea).
% Who = ali ;
% Who = sara ;
% false.

?- findall(X, likes(X, tea), L).
% L = [ali, sara].`,
        solution: `The first query creates a **choice point** after \`Drink = tea\`: when the user types \`;\`, Prolog backtracks and tries the next clause, producing \`coffee\`. \`findall\` removes the need for manual backtracking by collecting every solution into a list.`,
        solutionAr: `أول استعلام بيعمل **choice point** بعد \`Drink = tea\`: لما المستخدم يكتب \`;\`، Prolog بيرجع ويجرب الـ clause اللي بعدها ويطلع \`coffee\`. \`findall\` بتلغي الحاجة للـ backtracking اليدوي بجمع كل الحلول في list.`,
      },
      {
        title: 'Cut changes the search',
        kind: 'code',
        language: 'prolog',
        caption: 'Compare max/3 with and without !.',
        captionAr: 'قارن max/3 مع وبدون !.',
        code: `% without cut: both clauses are tried
max(X, Y, X) :- X >= Y.
max(X, Y, Y) :- X < Y.

% with cut: commit to the first matching clause
max2(X, Y, X) :- X >= Y, !.
max2(_, Y, Y).

?- max2(5, 3, M).    % M = 5
?- max2(2, 9, M).    % M = 9`,
        solution: `In \`max2\`, the \`!\` tells Prolog: once \`X >= Y\` succeeds, **do not try** the second clause. The second clause can then drop its guard and still be correct. Without the cut, Prolog would keep a choice point and could return a second, wrong answer if the caller backtracks.`,
        solutionAr: `في \`max2\`، الـ \`!\` بتقول لـ Prolog: بمجرد ما \`X >= Y\` تنجح، **متجربش** الـ clause التانية. عشان كده الـ clause التانية ممكن تشيل الشرط وتبقى صحيحة. من غير الـ cut، Prolog كان هيسيب choice point وممكن يرجع إجابة تانية غلط لو الـ caller عمل backtrack.`,
      },
    ],
  },
}
