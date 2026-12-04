import type { ChapterExtra } from '../../types'

export const logicalProgrammingExtras: Record<string, ChapterExtra> = {
  'logical-programming/c1': {
    summaryAr: `
# مقدمة في البرمجة المنطقية

## 1. paradigms
- **Imperative**: بتقول للكمبيوتر **إزاي** تنفذ خطوة بخطوة (C, Java).
- **Declarative**: بتوصف **إيه** اللي عايزه، والـ engine بيحدد إزاي.
- **Logic programming** (Prolog) فرع من الـ declarative: البرنامج **facts** و **rules**، والتنفيذ **query**.

## 2. Facts و Rules و Queries
- **Fact**: حقيقة مؤكدة.
  \`parent(ali, omar).\`
- **Rule**: استنتاج بيعتمد على شروط.
  \`ancestor(X, Y) :- parent(X, Y).\`
- **Query**: سؤال بنسأله للـ engine.
  \`?- ancestor(ali, omar).\`

## 3. Rule form
\`Head :- Body.\`
- \`:-\` تتقري **if**.
- **Comma** في الـ body = **AND**.
- **Semicolon** = **OR**.

## 4. Resolution
الـ engine بيحاول يثبت الـ **goal** عن طريق:
1. إيجاد **fact** أو **rule head** بيتوافق مع الـ goal (**unification**).
2. استبدال الـ goal بـ **body** الـ rule.
3. تكرار العملية لحد ما الـ body تفضى (success) أو مفيش حل (failure).

## 5. Declarative vs Procedural
- **Declarative semantics**: معنى البرنامج من ناحية الـ logic (إيه الحقيقة اللي بيوصفها).
- **Procedural semantics**: إزاي Prolog بينفذ فعليًا (search order و backtracking).

## 6. Horn clause
Rule أو fact فيه **head** واحد على الأكثر و body من **goals** موجبة. Prolog مبني على **Horn clauses**.

> **Exam focus:** اكتب facts/rules، افرق بين declarative و procedural، واشرح خطوات resolution.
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
# Syntax و Semantics في Prolog

## 1. Terms
كل حاجة في Prolog **term**:
- **Atom**: بيبدأ بحرف صغير أو بين quotes: \`ali\`, \`'New York'\`.
- **Variable**: بيبدأ بحرف **كبير** أو \`_\`: \`X\`, \`Who\`, \`_\`.
- **Number**: \`42\`, \`3.14\`.
- **Compound term**: \`functor(arg1, arg2, …)\`، زي \`parent(ali, omar)\`.

## 2. Facts و Rules
- Fact: \`likes(ali, tea).\`
- Rule: \`Head :- Goal1, Goal2.\`
- **Arity** = عدد الـ arguments. \`parent/2\` معناها functor اسمه parent وليه 2 arguments.

## 3. Unification
**Unification** = محاولة جعل termين متساويين عن طريق **substitution** للمتغيرات.
- \`X = ali\` → \`X\` اتحدد بـ \`ali\`.
- \`f(X, b) = f(a, Y)\` → \`X = a\`, \`Y = b\`.
- لو مفيش substitution ممكن → **fail**.

## 4. Occurs check
\`X = f(X)\` بيعمل **infinite term**. الـ occurs check بيمنع ده، لكنه **مش مفعّل افتراضيًا** في معظم implementations للسرعة.

## 5. Lists
- \`[]\` = empty list.
- \`[a, b, c]\` = \`[a | [b | [c | []]]]\`.
- \`[Head | Tail]\` بتفصل أول عنصر عن الباقي.

## 6. Arithmetic
- \`X is Expr\` **بيقيّم** التعبير ويحسبه.
- \`=\` unification مش حساب: \`X = 2 + 3\` بتدي \`X = 2 + 3\` (مش 5).
- \`=:=\` numeric equality، و \`=\\=\` not equal.
- \`+ - * / mod\` محتاجة \`is\` عشان تتقيّم.

## 7. Equality operators
| Operator | المعنى |
|---|---|
| \`=\` | unify |
| \`\\=\` | not unifiable |
| \`==\` | identical |
| \`=\\=\` | not identical |
| \`=:=\` | numeric equal |
| \`is\` | evaluate |

## 8. Recursion
Prolog بيستخدم recursion بدل loops، ولازم يكون فيه **base case** عشان يوقف.

> **Exam focus:** افرق بين \`=\` و \`is\` و \`=:=\`، اكتب predicates على الـ lists، وتتبع unification.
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
# الـ Interpreter و Execution Model

## 1. الـ Interpreter
بيقرأ البرنامج بـ \`consult\`، وبيحول الـ **query** لـ **goal**، وبيحاول يثبتها.

## 2. Unification
هي العملية الأساسية: مطابقة الـ goal مع **head** كل clause. لو نجحت، الـ body بتاع الـ clause بيتحول لـ **subgoals** جديدة.

## 3. Search strategy
Prolog بيستخدم:
- **Depth-first search** (ينزل في أول فرع لآخره).
- **Left-to-right** في الـ body (أول goal الأول).

## 4. Choice points و Backtracking
- **Choice point**: مكان فيه أكتر من clause ممكن تنجح.
- لما goal يفشل، Prolog بيرجع لآخر **choice point** ويجرب البديل (**backtracking**).
- الـ **trail** بيحتفظ بالـ bindings عشان تترجع عند الـ backtracking.

## 5. SLD resolution
1. اختار الـ leftmost goal.
2. اختار clause بيتوحد معاه.
3. استبدل الـ goal بـ body الـ clause.
4. كرر لحد النجاح أو الفشل.

## 6. Recursion و Termination
لازم **base case**، ولازم كل recursive call تقرب من الـ base case. وإلا → **infinite loop**.

## 7. Cut \`!\`
- بيمنع الـ **backtracking** على الـ choice points اللي قبله في نفس الـ clause.
- \`!\` **بيقطع** البحث، فممكن يخلي الـ predicate أدق وأسرع، لكنه بيغيّر الـ declarative meaning.

## 8. Negation as failure
\`\\+ Goal\` بتنجح لو \`Goal\` **فشلت**. مش negation منطقي حقيقي، وبتتأثر بترتيب الـ clauses.

## 9. fail
\`fail\` بتفشل دايمًا، وبتستخدم مع \`!\` عشان تجبر الـ backtracking أو تمنع حل معين.

## 10. findall
\`findall(Template, Goal, List)\` بتجمع كل حلول \`Goal\` في \`List\`.

> **Exam focus:** اتبع trace لـ query، اشرح choice point و backtracking، واعرف تأثير الـ cut.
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
