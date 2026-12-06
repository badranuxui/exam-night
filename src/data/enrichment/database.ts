import type { ChapterExtra } from '../../types'

export const databaseExtras: Record<string, ChapterExtra> = {
  'database/c1': {
    summaryAr: `
# مقدمة في نظم قواعد البيانات

## 1. البيانات والمعلومات وقواعد البيانات

- **Data** — حقائق خام ملهاش معنى لوحدها: اسم، رقم، تاريخ، سعر.
- **Information** — بيانات اتعالجت واتنظمت واتعطى لها معنى، فتقدر تساعد في اتخاذ قرار.
- **Database** — مستودع منظم لبيانات مترابطة، مصمم للتخزين والاسترجاع والصيانة بكفاءة.
- **DBMS** — نظام البرمجيات اللي بيسمح للمستخدم بـ **define, construct, manipulate and share** قاعدة البيانات.

> صيغة الامتحان: *A DBMS is a computerized system that enables users to create and maintain a database.*
> متلخبطش بين الاتنين: الـ **database** هي البيانات نفسها، والـ **DBMS** هو البرنامج اللي بيديرها.

**ليه المعلومات مهمة:** المعلومات الجيدة وفي وقتها ومناسبة للموضوع هي مفتاح اتخاذ القرار، والقرارات الجيدة هي مفتاح بقاء أي منظمة.

## 2. أنواع قواعد البيانات

| النوع | طريقة تخزين البيانات | الاستخدام المعتاد |
|---|---|---|
| **Relational** | جداول (صفوف وأعمدة) | معظم أنظمة الأعمال، وهو محور الكورس |
| **Hierarchical** | هيكل شجرة (parent–child) | الأنظمة القديمة وأنظمة الملفات |
| **Network** | Graph من الكائنات والعلاقات | علاقات many-to-many المعقدة |
| **Object-oriented / NoSQL** | Objects، documents، key-value، graphs | البيانات الحديثة الكبيرة والمرنة |

قواعد البيانات كمان ممكن تتخصص حسب المحتوى: multimedia (صور وفيديو وصوت)، و**GIS** (خرائط وطقس وصور أقمار صناعية)، و**data warehouses / OLAP** (تحليل لدعم القرار)، وreal-time وactive databases (تحكم صناعي)، وweb search indexes.

## 3. ليه قواعد البيانات؟ مشاكل أسلوب الملفات

قبل الـ DBMS، كل قسم كان بيحتفظ بملفاته لوحده. ده خلق ست مشاكل كلاسيكية:

1. **Data redundancy** — نفس الحقيقة متخزنة في كذا ملف، فبتضيع مساحة ومجهود.
2. **Data inconsistency** — نسخ مختلفة من نفس الحقيقة بتتناقض (مثلاً عنوانين مختلفين لعميل واحد).
3. **Data isolation** — البيانات مبعترة في ملفات، فأي تطبيق جديد بيتعب في إيجادها ودمجها.
4. **Integrity problems** — قواعد الاتساق مدفونة جوه كود التطبيقات، فتفعيل قاعدة جديدة معناه تعديل برامج كتير.
5. **Security problems** — صعب تفرض صلاحيات الوصول لما كل ملف له قواعد وصول عشوائية خاصة بيه.
6. **Concurrency problems** — في نظام الملفات، فتح الملف عادةً **بيقفله (locks)**، فمستخدمين تانيين ميعرفوش يشتغلوا عليه في نفس الوقت.

## 4. مميزات الـ DBMS

1. تحسين مشاركة البيانات (data sharing).
2. تحسين أمان البيانات (data security).
3. تكامل بيانات أفضل (data integration).
4. تقليل عدم الاتساق (data inconsistency) لأقل حد.
5. تحسين الوصول للبيانات (data access).
6. تحسين اتخاذ القرار (decision making).

**أهداف الـ DBMS:** **availability** و**integrity** و**security** و**independence** للبيانات.

- **Data availability** — البيانات متاحة لعدد كبير من المستخدمين بصيغة مفيدة وسهلة الوصول.
- **Data integrity** — البيانات صحيحة وموثوقة.
- **Data security** — بس المستخدمين المصرح لهم يقدروا يوصلوا للبيانات (مثلاً بكلمات السر والصلاحيات).
- **Data independence** — التطبيقات محصنة ضد التغييرات في تعريف البيانات وتنظيمها.

## 5. قاموس البيانات والـ metadata

- **Data dictionary** (ويسمى كذلك **system catalog**) — مخزن مركزي لمعلومات عن قاعدة البيانات: الجداول والحقول وأنواع البيانات وprimary keys والـ indexes والـ joins والـ referential integrity والـ cascade update والـ cascade delete.
- **Metadata** — بيانات عن البيانات. كل حاجة متخزنة في data dictionary هي metadata.

> إجابة امتحان في سطر: *Metadata is the information (data) about the data in a database.*

## 6. معمارية الـ DBMS

| المعمارية | الهيكل | ملاحظات |
|---|---|---|
| **1-tier** | المستخدم بيشتغل مباشرة على الـ DBMS وقاعدة البيانات على جهاز واحد | بسيطة ومحلية وغير قابلة للتوسع |
| **2-tier (client–server)** | Client (UI) ↔ database server (DBMS + data) | شائعة في تطبيقات الـ LAN |
| **3-tier** | Client ↔ application server ↔ database server | أمان وتوسع وفصل للمنطق أفضل |

في نشر **web-based**، المتصفح هو الـ client، والـ web/application server بيحمل business logic، والـ database server بيخزن البيانات.

## 7. مدير قاعدة البيانات (DBA)

الـ **DBA** مسؤول عن **maintenance, performance, integrity and security** لقاعدة البيانات. من أدواره المعتادة:

- تحديد احتياجات المستخدمين؛ ومتابعة الوصول والأمان.
- متابعة الأداء وضبط المعاملات لسرعة استجابة الاستعلامات.
- تحويل التصميم الـ conceptual ثم تحسين التصميم الـ logical والـ physical.
- تركيب واختبار إصدارات DBMS الجديدة.
- الحفاظ على معايير البيانات وكتابة الوثائق، ومنها data dictionary.
- التحكم في صلاحيات الوصول والامتيازات.
- تطوير وإدارة واختبار خطط الـ backup والـ recovery.
- التخطيط للسعة والعمل مع IT project managers وdatabase programmers وweb developers.

## Exam focus

- اقدر **تفرّق بين data وinformation وdatabase وDBMS** كل واحد في جملة.
- احفظ **مشاكل أسلوب الملفات الستة** و**مميزات الـ DBMS الستة**.
- اعرف **أهداف الـ DBMS الأربعة** و**المعماريات الثلاث**.
- متوقع فخ True/False: *"A DB is a computerized system that enables users to create and maintain a database"* — دي تعريف الـ **DBMS** مش الـ DB.`,
    examples: [
      {
        title: 'File-based vs DBMS: a university case',
        kind: 'problem',
        caption: 'Spot the problems the file-based system creates.',
        captionAr: 'شوف المشاكل اللي بيسببها نظام الملفات.',
        solution: `A university keeps **Students.txt** for registration and **Grades.txt** for results. The student's name and phone are stored in both files.

- The same phone number appears twice → **data redundancy**.
- The phone is updated in \`Students.txt\` but not in \`Grades.txt\` → **data inconsistency**.
- A report that needs name + grade must merge two unrelated files → **data isolation**.
- Two clerks edit the same record at once → **concurrency problem**.

A **DBMS** stores the student once in a \`Student\` table and lets both applications share it, which removes all four problems.`,
        solutionAr: `جامعة بتخزن اسم ورقم تليفون الطالب في ملف **Students.txt** وملف **Grades.txt**.

- نفس رقم التليفون متكرر في الملفين → **data redundancy**.
- الرقم اتعدل في \`Students.txt\` بس ومنساش \`Grades.txt\` → **data inconsistency**.
- تقرير محتاج الاسم + الدرجة لازم يدمج ملفين مش مترابطين → **data isolation**.
- موظفين بيعدلوا نفس السجل في نفس الوقت → **concurrency problem**.

الـ **DBMS** بيخزن الطالب مرة واحدة في جدول \`Student\` وكل التطبيقات بتشارك نفس البيانات، فالمشاكل الأربعة بتختفي.`,
      },
      {
        title: 'Three-level architecture',
        kind: 'problem',
        caption: 'Map each view to the correct level.',
        captionAr: 'حدد كل view على الـ level الصح.',
        solution: `- A clerk sees only \`StudentName, Course, Grade\` through a view → **external level**.
- The designer defines \`Student(Id, Name, Phone, DeptId)\` and \`Enrollment(StudentId, CourseId, Grade)\` → **conceptual level**.
- The DBA decides to store \`Student\` in a B+ tree index on \`Id\` → **internal level**.

Changing the index does not change the conceptual schema or the clerk's view: that is **physical data independence**.`,
        solutionAr: `- الموظف بيشوف \`StudentName, Course, Grade\` بس من خلال view → **external level**.
- المصمم بيعرّف \`Student(Id, Name, Phone, DeptId)\` و \`Enrollment(StudentId, CourseId, Grade)\` → **conceptual level**.
- الـ DBA بيقرر يخزن \`Student\` في B+ tree index على \`Id\` → **internal level**.

تغيير الـ index مش بيغيّر الـ conceptual schema ولا الـ view بتاع الموظف: ده اسمه **physical data independence**.`,
      },
    ],
  },

  'database/c2': {
    summaryAr: `
# تصميم قواعد البيانات والـ ERD

## 1. مراحل تصميم قاعدة البيانات الأربعة

1. **Conceptual design** — تحديد الـ entities والعلاقات بينها. بيحدد النطاق والقواعد العامة بأقل تفاصيل.
2. **Logical design (data modelling / mapping)** — تحويل الـ ER أو class diagram إلى **relation schemas** بقواعد mapping ميكانيكية.
3. **Normalization** — آخر جزء من الـ logical design. هدفها إزالة **superfluity (redundancy)** و**update anomalies** المحتملة. كل خطوة normalization عادةً بتضيف جدول جديد.
4. **Physical design** — تنفيذ التصميم على DBMS مختار: التخزين والـ indexes وأنواع البيانات والهياكل الفيزيائية.

> الترتيب اللي تحفظه: **Conceptual → Logical → Normalization → Physical.**

## 2. إيه هو الـ ERD؟

**Entity Relationship Diagram (ERD)** بيوضح الـ entities وخصائصها (attributes) والعلاقات بينها. وبيوضح الهيكل المنطقي لقاعدة البيانات.

**ليه نستخدم ERD؟**

- توثيق هيكل قاعدة بيانات موجودة
- التصحيح واستكشاف المشاكل والتحليل (debug, troubleshoot and analyse)
- تصميم قاعدة بيانات جديدة
- جمع متطلبات التصميم
- دعم إعادة هندسة العمليات (BPR)

## 3. مكونات الـ ERD ورموزها

| المكوّن | الرمز | المعنى |
|---|---|---|
| **Entity** | مستطيل | كائن أو مفهوم واقعي بنخزن عنه معلومات |
| **Weak entity** | مستطيل مزدوج | entity ميقدرش يتميز بخصائصه لوحده |
| **Attribute** | شكل بيضاوي (oval) | خاصية أو صفة للـ entity |
| **Key attribute** | oval تحته خط | يميز الـ entity بشكل فريد |
| **Relationship** | معيّن (diamond) | يوضح إزاي اتنين entities بيتشاركوا معلومات |
| **Connecting line** | خط | يربط الـ attributes بالـ entities |

**Entity set** هي مجموعة entities من نفس النوع وبتشترك في نفس الخصائص. و**اسم العلاقة (relationship name)** لازم يكون **فعل (verb)**.

## 4. أنواع الـ attributes

- **Simple** — ميقدرش يتقسم أكتر (مثلاً Age).
- **Composite** — ممكن يتقسم لأجزاء ذات معنى (مثلاً Name → First name, Middle initial, Last name).
- **Multivalued** — ممكن يكون له أكتر من قيمة لنفس الـ entity (مثلاً أرقام تليفونات أو مهارات متعددة لموظف).
- **Derived** — بيتحسب من attribute تاني (مثلاً monthly salary مشتق من annual salary؛ وAge مشتق من Date of Birth).
- **Mandatory** — لازم تكون له قيمة.
- **Optional** — ممكن يكون null.
- **Unique identifier / key** — بيفرّق بين instance وinstance تاني.

> مهم: الـ derived attributes **مش بتتخزن فيزيائياً** في الـ relation بعد الـ mapping؛ بتتحسب وقت الحاجة.

## 5. المفاتيح (Keys)

- **Candidate key** — attribute أو مجموعة attributes بتميز سجل بشكل فريد.
- **Primary key (PK)** — واحد من الـ candidate keys بيتم اختياره. كل relation لازم يكون له واحد، ومينفعش يكون null.
- **Simple key** — attribute واحد.
- **Composite key** — أكتر من attribute مع بعض.
- **Foreign key (FK)** — attribute في relation بيشير إلى primary key في relation تاني؛ وبيكوّن العلاقة بين الاتنين.

## 6. العلاقات (Relationships)

- **Recursive (unary)** — entity مرتبط بنفسه (مثلاً موظف بيدير موظف تاني).
- **Binary** — اتنين entities مرتبطين (الحالة الأشهر).
- **Ternary** — تلات entities مرتبطين.
- **Degree** — عدد الـ entities المشاركة في العلاقة.

**Cardinality** بتحدد كام instance من entity معينة ممكن ترتبط بـ instances من entity تانية:

- **One-to-one (1:1)** — كل طالب له ID card واحدة.
- **One-to-many (1:M)** — عميل واحد يقدر يعمل أوردرات كتير.
- **Many-to-one (M:1)** — طلاب كتير لهم advisor واحد.
- **Many-to-many (M:N)** — الطلاب بيسجلوا في كورسات كتير؛ وكل كورس فيه طلاب كتير.

## 7. القيود (Constraints)

- **Domain integrity** — بتحدد القيم المسموحة وصيغة الـ attribute (مثلاً الراتب لازم يكون بين 10 و100؛ وتاريخ الميلاد لازم يكون في نطاق صحيح).
- **Entity integrity** — كل جدول لازم يكون له primary key، وأي جزء من الـ PK مينفعش يكون null.
- **Referential integrity** — الـ foreign key لازم إما يطابق primary key موجود أو يكون null.

مثال:

~~~text
Customer(CustID, CustName)
Order(OrderID, CustID, OrderDate)
~~~

الـ Order.CustID هو foreign key بيشير إلى Customer.CustID. أي قيمة في Order.CustID لازم تكون موجودة في Customer، أو تكون null.

## 8. نماذج الـ ERD الثلاثة

| النموذج | مستوى التفاصيل | الاستخدام |
|---|---|---|
| **Conceptual ERD** | أعلى تجريد وأقل تفاصيل؛ entities وrelationships بس | المشاريع الكبيرة وbusiness analysts |
| **Logical ERD** | تفاصيل أكتر؛ بيضيف operational وtransactional entities | تحسين التصميم |
| **Physical ERD** | المخطط الفعلي: columns وأنواع البيانات والـ cardinality والـ PK والـ FK | التنفيذ |

## Exam focus

- احفظ **مراحل التصميم الأربعة بترتيبها** وإيه اللي بتنتجه كل مرحلة.
- اعرف **الرمز** اللي بيمثل entity وweak entity وattribute وrelationship وkey.
- اقدر تصنّف أي attribute: simple ولا composite ولا multivalued ولا derived.
- اعرف **قيود التكامل الثلاثة** واقدر تدّي مثال على كل واحد.
- فخ شائع: الـ weak entity **مش** بيتميز بخصائصه لوحده؛ محتاج primary key بتاع الـ owner.`,
    examples: [
      {
        title: 'ERD for a small library',
        kind: 'problem',
        caption: 'Identify entities, relationships and cardinality.',
        captionAr: 'حدد الـ entities والـ relationships والـ cardinality.',
        solution: `**Entities:** \`Book\`, \`Member\`, \`Loan\`.

- A member borrows many books over time, and a book can be borrowed by many members → **M:N** between \`Member\` and \`Book\`.
- \`Loan\` is an **associative entity** that resolves the M:N relationship; it carries \`LoanDate\` and \`DueDate\`.
- \`Book.Title\` is **simple**, \`Member.Name\` is **composite** (First, Last), \`Member.Phone\` is **multivalued**, and \`Member.Age\` is **derived** from \`DateOfBirth\`.
- \`Book.ISBN\` is the **primary key** of \`Book\`; \`Loan\` is weak and uses \`(MemberId, BookId, LoanDate)\` as a **composite key**.

Cardinality: \`Member (1) —— (M) Loan (M) —— (1) Book\`.`,
        solutionAr: `**Entities:** \`Book\` و \`Member\` و \`Loan\`.

- العضو بيستعير كتب كتير، والكتاب ممكن يستعيره أعضاء كتير → علاقة **M:N** بين \`Member\` و \`Book\`.
- \`Loan\` هو **associative entity** بيحل علاقة الـ M:N، وبيحمل \`LoanDate\` و \`DueDate\`.
- \`Book.Title\` **simple**، و\`Member.Name\` **composite** (First, Last)، و\`Member.Phone\` **multivalued**، و\`Member.Age\` **derived** من \`DateOfBirth\`.
- \`Book.ISBN\` هو **primary key** للـ \`Book\`؛ و\`Loan\` weak entity ومفتاحه **composite** من \`(MemberId, BookId, LoanDate)\`.

الـ cardinality: \`Member (1) —— (M) Loan (M) —— (1) Book\`.`,
      },
      {
        title: 'Which constraint is violated?',
        kind: 'problem',
        caption: 'Match each violation to its integrity rule.',
        captionAr: 'طابق كل مخالفة مع قاعدة الـ integrity.',
        solution: `1. \`Student.Age = 'twenty'\` → **domain integrity** (wrong data type).
2. Two students have \`Id = 101\` → **entity integrity** (primary key must be unique).
3. \`Enrollment.StudentId = 999\` but no student 999 exists → **referential integrity** (foreign key must reference an existing row).
4. \`Student.Name = NULL\` while \`Name\` is the primary key → **entity integrity** (primary key cannot be NULL).`,
        solutionAr: `1. \`Student.Age = 'twenty'\` → **domain integrity** (نوع البيانات غلط).
2. طالبين عندهم \`Id = 101\` → **entity integrity** (الـ primary key لازم تكون unique).
3. \`Enrollment.StudentId = 999\` ومفيش طالب 999 → **referential integrity** (الـ foreign key لازم تشير لـ row موجود).
4. \`Student.Name = NULL\` والـ \`Name\` هي الـ primary key → **entity integrity** (الـ primary key مش ينفع NULL).`,
      },
    ],
  },

  'database/c3': {
    summaryAr: `
# التصميم المنطقي والـ Mapping

التصميم المنطقي (ويسمى كذلك **data modelling mapping**) بيحوّل الـ ER أو class diagram إلى **relation schemas**. العملية أغلبها ميكانيكي: طبّق القواعد اللي جاية.

## 1. تحويل entity عادية

- كل **entity** بتتحول إلى **relation (table)**.
- كل **simple attribute** بيتحول إلى **column**.
- اختار primary key من الـ candidate keys.

~~~text
Student(StudentID, Name, GPA)
~~~

## 2. تحويل composite attribute

كل **مكوّن (component)** من الـ composite attribute بيتحول إلى **column منفصل**.

~~~text
Name → FirstName, MiddleName, LastName
~~~

## 3. تحويل multivalued attribute

الـ multivalued attribute بيتحول إلى **relation منفصل** فيه:

- عمود قيمته الخاصة،
- **foreign key** بيشير للـ entity الأصلية،
- primary key مكوّن من القيمة + مفتاح الـ owner (عشان نسمح بتكرار القيم بين owners مختلفين).

ده بيتعامل كعلاقة **1:M** بين الـ entity الأصلية والـ relation الجديد.

~~~text
Employee(EmpID, Name)
EmployeePhone(EmpID, Phone)
~~~

## 4. تحويل weak entity

الـ weak entity بتتحول إلى **relation منفصل** فيه foreign key للـ owner. الـ primary key بتاعه بيتكوّن من:

1. **partial identifier** بتاع الـ weak entity، و
2. **primary key بتاع الـ owner (strong) entity**.

~~~text
Order(OrderID, ...)
OrderLine(OrderID, LineNo, ...)
~~~

## 5. تحويل العلاقات الثنائية (binary)

| العلاقة | القاعدة |
|---|---|
| **1:M** | الـ primary key في ناحية الـ **one** بيتحول إلى **foreign key** في ناحية الـ **many**. |
| **M:N** | اعمل **relation جديد** الـ primary key بتاعه مكوّن من دمج الـ primary keys بتاعة الـ entities الاتنين. |
| **1:1** | الـ primary key في الناحية الـ **mandatory** بيتحول إلى **foreign key** في الناحية الـ **optional**. |

أمثلة:

~~~text
-- 1:M: عميل واحد، أوردرات كتير
Customer(CustomerID, Name)
Order(OrderID, OrderDate, CustomerID)   -- CustomerID هو FK

-- M:N: طلاب وكورسات
Student(StudentID, Name)
Course(CourseID, Title)
Enrollment(StudentID, CourseID, Grade)  -- composite PK
~~~

## 6. تحويل associative entities

- **بدون identifier متعين** — الـ primary key الافتراضي هو دمج الـ primary keys بتاعة الـ entities الاتنين (بالظبط زي M:N).
- **مع identifier متعين** — استخدم الـ identifier المتعين لو طبيعي ومألوف للمستخدمين؛ لأن الـ composite key الافتراضي ممكن ميكونش فريد.

## 7. تحويل العلاقات recursive

- **1:M recursive** — ضيف **recursive foreign key** في نفس الـ relation (مثلاً Employee.ManagerID بيشير إلى Employee.EmpID).
- **M:N recursive** — اعمل **اتنين relations**: واحد للـ entity، وواحد associative relation الـ primary key بتاعه فيه اتنين attributes، الاتنين مأخوذين من primary key بتاع الـ entity.

## 8. تحويل العلاقات ternary (و n-ary)

- relation واحد لكل entity.
- relation واحد للـ **associative entity**.
- الـ associative relation فيه **foreign key لكل entity مشاركة**.
- الـ primary key بتاعه عادةً دمج الـ foreign keys دي.

## Exam focus

- القواعد ميكانيكية — احفظ **الناحية** اللي الـ foreign key بيروحها.
- في **M:N**، اعمل **جدول جديد** دايماً؛ متحطش المفتاحين في جدول entity واحد.
- في **1:1**، الـ FK بيروح للناحية الـ **optional** ويشير للناحية الـ **mandatory**.
- الـ derived attributes **مش** بتتحول لأعمدة.
- الـ PK بتاع الـ weak entity دايماً بيشمل **PK بتاع الـ owner**.`,
    examples: [
      {
        title: 'Mapping 1:M and M:N',
        kind: 'code',
        language: 'sql',
        caption: 'Turn the ERD into tables.',
        captionAr: 'حوّل الـ ERD لجداول.',
        code: `-- 1:M: one Department has many Employees
CREATE TABLE Department (
  DeptId   INT PRIMARY KEY,
  Name     VARCHAR(60) NOT NULL
);

CREATE TABLE Employee (
  EmpId    INT PRIMARY KEY,
  Name     VARCHAR(60) NOT NULL,
  DeptId   INT NOT NULL,
  FOREIGN KEY (DeptId) REFERENCES Department(DeptId)
);

-- M:N: Student <-> Course
CREATE TABLE Enrollment (
  StudentId INT,
  CourseId  INT,
  Grade     CHAR(2),
  PRIMARY KEY (StudentId, CourseId),
  FOREIGN KEY (StudentId) REFERENCES Student(StudentId),
  FOREIGN KEY (CourseId)  REFERENCES Course(CourseId)
);`,
        solution: `- In **1:M**, the foreign key goes on the **many** side (\`Employee.DeptId\`).
- In **M:N**, a new table holds both keys; together they form the **composite primary key**.
- Extra attributes of the relationship (\`Grade\`) live in the junction table.`,
        solutionAr: `- في **1:M** الـ foreign key بتتحط على ناحية الـ **many** (\`Employee.DeptId\`).
- في **M:N** بنعمل جدول جديد فيه المفتاحين، والاتنين مع بعض بيكوّنوا **composite primary key**.
- أي attributes للعلاقة (\`Grade\`) بتتحط في الـ junction table.`,
      },
      {
        title: 'Mapping a weak entity',
        kind: 'problem',
        caption: 'A Dependent is identified only through its Employee.',
        captionAr: 'الـ Dependent بيتعرف بس من خلال الـ Employee.',
        solution: `\`Dependent\` has a **partial key** \`DepName\` and belongs to \`Employee\`.

\`\`\`sql
CREATE TABLE Dependent (
  EmpId    INT,
  DepName  VARCHAR(40),
  Relation VARCHAR(20),
  PRIMARY KEY (EmpId, DepName),
  FOREIGN KEY (EmpId) REFERENCES Employee(EmpId)
);
\`\`\`

The primary key is **composite**: the owner key (\`EmpId\`) + the partial key (\`DepName\`).`,
        solutionAr: `الـ \`Dependent\` عنده **partial key** اسمها \`DepName\` وتابع للـ \`Employee\`.

\`\`\`sql
CREATE TABLE Dependent (
  EmpId    INT,
  DepName  VARCHAR(40),
  Relation VARCHAR(20),
  PRIMARY KEY (EmpId, DepName),
  FOREIGN KEY (EmpId) REFERENCES Employee(EmpId)
);
\`\`\`

الـ primary key **composite**: مفتاح الـ owner (\`EmpId\`) + الـ partial key (\`DepName\`).`,
      },
    ],
  },

  'database/c4': {
    summaryAr: `
# SQL ولغة تعريف البيانات (DDL)

## 1. إيه هي SQL؟

**SQL (Structured Query Language)** هي لغة عالية المستوى للتعامل مع البيانات العلائقية. أنت بتوصف **إيه** اللي محتاجه، والـ DBMS بيحدد **إزاي** يرجعه. SQL بتشتغل على مستوى **المجموعة (set level)**: الاستعلام بيرجع صفوف من جدول أو أكتر.

SQL ليها تلات فئات وظيفية:

| الفئة | الاسم الكامل | الغرض | أمثلة |
|---|---|---|---|
| **DDL** | Data Definition Language | تعريف أو تغيير أو حذف كائنات قاعدة البيانات | CREATE, ALTER, DROP |
| **DML** | Data Manipulation Language | قراءة وتعديل البيانات | SELECT, INSERT, UPDATE, DELETE |
| **DCL** | Data Control Language | منح وإلغاء الصلاحيات | GRANT, REVOKE |

العمليات الأربعة الأساسية بتتسمى كمان **CRUD**: **C**reate, **R**ead, **U**pdate, **D**elete.

## 2. إنشاء قاعدة بيانات

~~~sql
CREATE DATABASE myDB;
~~~

## 3. إنشاء جدول

الصيغة العامة:

~~~sql
CREATE TABLE table_name (
  column1 datatype [constraints],
  column2 datatype [constraints],
  ...
  CONSTRAINT c1 PRIMARY KEY (column_name),
  CONSTRAINT c2 FOREIGN KEY (column_name) REFERENCES other_table(pk_column)
);
~~~

مثال:

~~~sql
CREATE TABLE CUSTOMER (
  CUSTOMER_ID INT NOT NULL PRIMARY KEY,
  CUSTOMER_NAME VARCHAR(9),
  DEPT SMALLINT CHECK (DEPT BETWEEN 10 AND 100),
  JOB CHAR(5) CHECK (JOB IN ('Sales', 'Mgr', 'Clerk')),
  HIREDATE DATE,
  SALARY DECIMAL
);
~~~

## 4. القيود المهمة (Constraints)

| القيد | وظيفته |
|---|---|
| **NOT NULL** | العمود مينفعش يحتوي على null |
| **UNIQUE** | كل القيم في العمود لازم تكون مختلفة |
| **PRIMARY KEY** | يميز كل صف بشكل فريد؛ ويعني ضمناً NOT NULL + UNIQUE |
| **FOREIGN KEY** | بيشير إلى primary key في جدول تاني |
| **CHECK** | بيقيد القيم بشرط أو بقائمة |
| **DEFAULT** | بيوفر قيمة لما مفيش قيمة متعطية |

مثال فيه foreign key:

~~~sql
CREATE TABLE ORDERS (
  ORDER_ID INT NOT NULL PRIMARY KEY,
  ORDER_DATE DATE,
  CUSTOMER_ID INT,
  CONSTRAINT c1 FOREIGN KEY (CUSTOMER_ID)
    REFERENCES CUSTOMER(CUSTOMER_ID)
);
~~~

## 5. تعديل جدول (ALTER)

**إضافة قيد:**

~~~sql
ALTER TABLE department
ADD CONSTRAINT fk_dept FOREIGN KEY (ID)
REFERENCES base_table(primary_key);
~~~

**إضافة عمود:**

~~~sql
ALTER TABLE department
ADD dept_description VARCHAR(20);
~~~

**حذف عمود:**

~~~sql
ALTER TABLE department
DROP COLUMN dept_description;
~~~

## 6. حذف الكائنات

~~~sql
DROP TABLE department;
DROP DATABASE myDB;
~~~

- **DROP TABLE** بيشيل **هيكل الجدول وكل بياناته**.
- **DELETE FROM** بيشيل **الصفوف** لكن بيسيب هيكل الجدول.
- **TRUNCATE TABLE** بيشيل **كل الصفوف** بسرعة لكن بيسيب هيكل الجدول.

## 7. تفاصيل SQL مفيدة

- **AS** بيعيد تسمية عمود في النتيجة أو بيدّي اسم لعمود محسوب.
- **Aggregate functions** بترجع **قيمة واحدة**: COUNT, SUM, AVG, MIN, MAX. (COMPUTE مش aggregate function قياسية.)
- \`COUNT(*)\` بترجع عدد الصفوف.
- **IN** بتقارن قيمة بقائمة قيم محددة.
- **BETWEEN** بتفحص نطاق.

## Exam focus

- اعرف الفرق بين **DDL وDML وDCL** واقدر تصنّف أي أمر.
- احفظ **كلمات الـ constraints** وكل واحد بيفرض إيه.
- فرّق بين **DROP TABLE** (هيكل + بيانات)، و**DELETE** (صفوف بس)، و**TRUNCATE** (كل الصفوف مع الاحتفاظ بالهيكل).
- خد بالك من الصيغة: **ALTER TABLE … DROP COLUMN**، مش DELETE COLUMN.
- متوقع سؤال عن **AS** (column alias) و**aggregate functions** (قيمة واحدة).`,
    examples: [
      {
        title: 'CREATE TABLE with constraints',
        kind: 'code',
        language: 'sql',
        caption: 'A complete student table.',
        captionAr: 'جدول طلبة كامل بالـ constraints.',
        code: `CREATE TABLE Student (
  StudentId  INT          PRIMARY KEY,
  Name       VARCHAR(60)  NOT NULL,
  Email      VARCHAR(80)  UNIQUE,
  Age        INT          CHECK (Age >= 17),
  DeptId     INT,
  EnrolledOn DATE         DEFAULT CURRENT_DATE,
  FOREIGN KEY (DeptId) REFERENCES Department(DeptId)
);`,
        solution: `- \`PRIMARY KEY\` makes \`StudentId\` unique and NOT NULL.
- \`UNIQUE\` on \`Email\` allows several NULLs but no duplicates.
- \`CHECK (Age >= 17)\` is a **domain** rule.
- \`DEFAULT CURRENT_DATE\` fills the date automatically.
- \`FOREIGN KEY\` enforces **referential integrity**.`,
        solutionAr: `- \`PRIMARY KEY\` بتخلي \`StudentId\` unique و NOT NULL.
- \`UNIQUE\` على \`Email\` بتسمح بأكتر من NULL لكن بتمنع التكرار.
- \`CHECK (Age >= 17)\` قاعدة **domain**.
- \`DEFAULT CURRENT_DATE\` بيملا التاريخ أوتوماتيك.
- \`FOREIGN KEY\` بتفرض **referential integrity**.`,
      },
      {
        title: 'ALTER and DROP',
        kind: 'code',
        language: 'sql',
        caption: 'Change an existing schema safely.',
        captionAr: 'عدّل schema موجود بأمان.',
        code: `-- add a column
ALTER TABLE Student ADD Phone VARCHAR(15);

-- add a named constraint
ALTER TABLE Student
  ADD CONSTRAINT chk_age CHECK (Age BETWEEN 17 AND 60);

-- remove a column
ALTER TABLE Student DROP COLUMN Phone;

-- remove all rows, keep the table
TRUNCATE TABLE Student;

-- remove the table itself
DROP TABLE Student;`,
        solution: `\`ALTER\` changes the **structure** without losing the data. \`TRUNCATE\` empties the rows but keeps the table. \`DROP\` deletes the table **and** its data. \`DELETE FROM Student;\` would also empty the rows but is slower and can be rolled back.`,
        solutionAr: `\`ALTER\` بتغيّر الـ **structure** من غير ما تضيع البيانات. \`TRUNCATE\` بتفضي الـ rows لكن بتسيب الجدول. \`DROP\` بتمسح الجدول **وده** بياناته. \`DELETE FROM Student;\` برضه بتفضي الـ rows لكن أبطأ ويمكن التراجع عنها.`,
      },
    ],
  },
}
