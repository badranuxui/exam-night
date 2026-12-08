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

## 8. مين اللي بيستخدم قاعدة البيانات؟

| الدور | المسؤولية |
|---|---|
| **End user** | بيشغّل التطبيقات والاستعلامات؛ مش بيكتب schemas |
| **Application programmer** | بيبني برامج بتتصل بالـ DBMS عن طريق SQL أو API |
| **Database designer** | بيحدد البيانات ويختار الـ entities والعلاقات ويطلع الـ schemas |
| **DBA** | بيشغّل النظام: security وtuning وbackup وrecovery وcapacity |
| **DBMS نفسه** | بيفرض القيود ويضبط الـ concurrency ويعمل recovery |

في منظمة صغيرة شخص واحد ممكن يلعب كذا دور، لكن الامتحان غالبًا بيطلب منك تربط الدور بالمهمة. "مين اللي بيقرر الـ indexes؟" → الـ DBA في الـ physical design. "مين اللي بيكتب الـ conceptual schema؟" → الـ designer.

## 9. عائلات لغات الـ DBMS الأربعة

| اللغة | الغرض | أوامر نموذجية | بتغيّر إيه؟ |
|---|---|---|---|
| **DDL** (Data Definition Language) | تعريف الـ schema وتعديله | \`CREATE\`, \`ALTER\`, \`DROP\`, \`TRUNCATE\` | الهيكل المتخزن في الـ data dictionary |
| **DML** (Data Manipulation Language) | قراءة البيانات وتغييرها | \`SELECT\`, \`INSERT\`, \`UPDATE\`, \`DELETE\` | الصفوف، مش الـ schema |
| **DCL** (Data Control Language) | التحكم في الصلاحيات | \`GRANT\`, \`REVOKE\` | مين يقدر يعمل إيه |
| **TCL** (Transaction Control Language) | التحكم في حدود الـ transaction | \`COMMIT\`, \`ROLLBACK\`, \`SAVEPOINT\` | هل التغييرات بتبقى دائمة |

**Procedural مقابل non-procedural DML.** الـ **procedural** DML بيقول *إزاي* تجيب البيانات (تنقّل record بـ record). والـ **non-procedural (declarative)** بيقول *إيه* البيانات المطلوبة ويسيب الـ DBMS يلاقيها. الـ \`SELECT\` في SQL declarative: أنت بتوصف النتيجة، والـ optimizer بيختار مسار الوصول.

أوامر الـ DDL بتغيّر الـ schema وعادةً بتتعمل لها **auto-commit** — في معظم أنظمة الـ DBMS مش ممكن تعمل لها rollback زي الـ DML العادي. ده فخ True/False محبوب.

## 10. معمارية الـ Three-Schema والـ Data Independence

الـ DBMS بيفصل تلات مستويات للوصف:

| المستوى | اسمه التاني | بيوصف إيه | مثال |
|---|---|---|---|
| **External** | View level | كل مجموعة مستخدمين مسموح لها تشوف إيه | view بتاع الموظف: \`StudentName, Course, Grade\` |
| **Conceptual** | Logical level | هيكل قاعدة البيانات كلها: جداول وخصائص وقيود | \`Student(Id, Name, Phone, DeptId)\` |
| **Internal** | Physical level | طريقة تخزين البيانات: ملفات وصفحات وindexes وcompression | B+ tree index على \`Student.Id\` |

الـ mappings بتربط المستويات: external↔conceptual وconceptual↔internal. وعن طريقها بييجي نوعا الاستقلال:

- **Logical data independence** — تغيير الـ conceptual schema (تضيف عمود، تقسّم جدول) من غير ما تغيّر الـ external views أو التطبيقات الموجودة.
- **Physical data independence** — تغيير الـ internal schema (تضيف index، تنقل ملف) من غير ما تغيّر الـ conceptual schema.

الـ logical independence **أصعب** من الـ physical، لأن إضافة أو تقسيم attributes ممكن فعلاً تغيّر اللي الـ view لازم ترجعه. أي سؤال بيقول "physical independence معناها تغيير الـ conceptual schema" يبقى غلط.

## 11. بيحصل إيه لما الاستعلام يشتغل؟

1. **Parser and validator** — بيتأكد من الـ syntax ومن إن الجداول والأعمدة المذكورة موجودة في الـ data dictionary.
2. **Optimizer** — بيعيد كتابة الاستعلام ويختار خطة وصول (أنهي index، أنهي join order، أنهي join algorithm) باستخدام **statistics** متخزنة في الـ catalog.
3. **Execution engine** — بينفّذ الخطة المختارة.
4. **Storage manager** — بيقرأ الصفحات من خلال الـ **buffer pool** بالتعاون مع نظام التشغيل والقرص.

السلسلة دي بتفسّر حقيقتين في الامتحان: الـ index ممكن يحوّل full table scan لـ direct lookup، ونفس نص الـ SQL ممكن يشتغل بسرعات مختلفة جدًا حسب الـ statistics واختيار الخطة. الـ optimizer — مش المبرمج — هو اللي بيقرر مسار الوصول الفيزيائي في لغة declarative.

## 12. فخاخ الامتحان

- **Database ≠ DBMS.** الـ database هي البيانات المنظمة؛ والـ DBMS هو البرنامج.
- الـ DBMS **مش بيشيل التكرار تلقائيًا**؛ التصميم الجيد والـ normalization هما اللي بيعملوا كده. هو بيساعد في التحكم فيه.
- **Data independence ≠ data integrity.** الاستقلال عن تغييرات الـ schema؛ والـ integrity عن صحة القيم.
- **DDL بتغيّر الـ schema؛ DML بتغيّر الصفوف.** \`DELETE\` بتشيل صفوف؛ \`DROP\` بتشيل الجدول نفسه.
- الـ **view** استعلام متخزن على الـ external level، مش نسخة تانية من البيانات.
- أنظمة الملفات بتقفل الملف كله؛ والـ DBMS يقدر يقفل على مستوى الصف، وعشان كده الـ concurrency بيتحسن.
- الـ **data dictionary بيخزن metadata**، مش بيانات المستخدم التجارية.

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

## 9. تحويل الـ ERD إلى relation schemas

التحويل ميكانيكي. طبّق القواعد دي بالترتيب:

| عنصر الـ ER | قاعدة التحويل | الناتج |
|---|---|---|
| **Strong entity** | جدول واحد؛ الـ simple attributes تبقى columns | \`Student(Id, Name, Phone)\` |
| **Composite attribute** | فكّكه لأجزائه البسيطة | \`Name\` → \`FirstName, LastName\` |
| **Multivalued attribute** | جدول منفصل فيه PK بتاع الـ owner + القيمة | \`StudentPhone(StudentId, Phone)\` |
| **Derived attribute** | اتركه؛ احسبه وقت الحاجة | \`Age\` مش بيتخزن |
| **Weak entity** | جدول فيه PK بتاع الـ owner + partial key كـ composite PK | \`Dependent(EmpId, Name)\` |
| **1:1 relationship** | حط الـ FK في الجانب اللي عنده total participation (أو أي جانب) | \`Employee(EmpId, …, ParkingId)\` |
| **1:M relationship** | حط الـ FK في جانب الـ **many** | \`Order(OrderId, CustId, …)\` |
| **M:N relationship** | اعمل **junction (associative) table** فيه الـ PKs الاتنين | \`Enroll(StudentId, CourseId, Grade)\` |
| **Ternary relationship** | junction table فيه الـ PKs التلاتة | \`Supply(SupplierId, PartId, ProjectId, Qty)\` |

**ليه الـ 1:M بيحط الـ FK في جانب الـ many؟** عميل واحد له أوردرات كتير؛ وكل أوردر له عميل واحد بالظبط. تخزين \`CustId\` في \`Order\` بيكرر قيمة واحدة لكل أوردر، وده صح. أما تخزين IDs الأوردرات جوه \`Customer\` فهيحتاج repeating group، وده مرفوض في النموذج العلاقي.

**ليه الـ M:N محتاج junction table؟** مفيش جانب يقدر يشيل FK واحد، لأن كل صف محتاج قيم كتير. الـ junction table بتخزن صف لكل اقتران، ومفتاحها المركب عادةً هو الـ pair من الـ FKs.

## 10. Participation والـ Cardinality notation

**Cardinality** بتجاوب "كام؟"؛ و**participation** بتجاوب "هل كل instance لازم تشارك؟".

- **Total participation** (خطين) — كل instance من الـ entity لازم تشارك. كل أوردر لازم يتبع عميل.
- **Partial participation** (خط واحد) — المشاركة اختيارية. مش كل موظف بيدير قسم.

صيغة min-max بتدّي دقة: \`(min, max)\` على كل جانب.

| الصيغة | المعنى |
|---|---|
| \`(0, N)\` | اختياري ومتعدد |
| \`(1, 1)\` | واحد بالظبط وإجباري |
| \`(1, N)\` | واحد على الأقل ومتعدد |
| \`(0, 1)\` | اختياري وعلى الأكثر واحد |

صيغة الـ Crow's-foot بتشفر نفس الحقائق برموز: دايرة معناها صفر (اختياري)، وشرطة معناها واحد (إجباري)، وتلات شعب معناها متعدد. اقرأ الرمز **اللي جنب الـ entity** على أنه "كام من الـ entity دي بيشارك".

## 11. تحويل محلول: قاعدة بيانات متجر

المعطى:

~~~text
Customer(CustId, Name)
Order(OrderId, Date, CustId)          -- 1:M from Customer
Product(ProdId, Title, Price)
OrderLine(OrderId, ProdId, Qty)       -- M:N between Order and Product
~~~

- \`Order.CustId\` هو **foreign key** للـ \`Customer.CustId\`: عميل واحد وأوردرات كتير.
- \`OrderLine\` هي الـ **junction table** لعلاقة الـ M:N: أوردر واحد فيه منتجات كتير، ومنتج واحد بيظهر في أوردرات كتير.
- الـ primary key بتاع \`OrderLine\` هو الـ **composite** \`(OrderId, ProdId)\`؛ و\`Qty\` attribute غير مفتاحي بيوصف الاقتران ده.
- الـ derived attribute \`LineTotal = Qty × Price\` **مش بيتخزن** في \`OrderLine\`؛ بيتحسب في الاستعلام.

راجع الناتج على قواعد التكامل: كل PK مش null (entity integrity)، وكل FK موجود في الجدول الأب (referential integrity)، و\`Qty > 0\` قاعدة domain.

## 12. اختيار الـ Primary Key

الـ primary key الجيد يكون:

- **Unique** — مفيش صفين بيتشاركوه.
- **Not null** — لازم يكون موجود دايمًا.
- **Stable** — مايتغيرش بعد الإدخال (رقم تليفون أو عنوان مفتاح سيئ).
- **Minimal** — أقل عدد attributes ممكن.
- **Simple** — يفضل عمود رقمي واحد.

الـ **natural key** بييجي من بيانات العمل (ISBN، الرقم القومي). والـ **surrogate key** بيتولد من النظام (\`AUTO_INCREMENT\` أو sequence أو UUID). الـ surrogate مستقر ومختصر لكن ملهوش معنى تجاري؛ والـ natural له معنى لكن ممكن يتغير. تصميمات كتير بتحتفظ بـ surrogate PK مع \`UNIQUE\` constraint على الـ natural key — أحسن الاتنين.

## 13. فخاخ الامتحان

- الـ **weak entity** محتاج PK بتاع الـ owner؛ الـ partial key بتاعه لوحده مش كفاية.
- الـ **multivalued attribute بيبقى جدول لوحده**، مش repeating group جوه عمود.
- الـ **derived attribute مش بيتخزن** في الـ schema المحوّل.
- **1:M** بيحط الـ FK في جانب الـ many؛ و**M:N** دايمًا محتاج junction table.
- **Cardinality ≠ participation.** الـ cardinality هي الحد الأقصى؛ والـ participation بتحدد هل الحد الأدنى 0 ولا 1.
- الـ **foreign key ممكن يكون null** بس لما العلاقة اختيارية؛ والـ **primary key عمره ما يكون null**.
- الـ **candidate key** هو أي مفتاح فريد minimal؛ والـ **primary key** هو اللي بيتم اختياره منهم.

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

## 9. تحويل كامل خطوة بخطوة

حوّل الـ ERD ده: \`Department\` (strong)، \`Employee\` (strong، بيشتغل في قسم واحد، وممكن يدير قسم واحد على الأكثر)، \`Project\` (strong)، \`WorksOn\` (M:N بين Employee وProject وفيه \`Hours\`)، \`Dependent\` (weak على Employee، والـ partial key بتاعه \`Name\`).

| الخطوة | القاعدة المطبقة | الـ Schema الناتج |
|---|---|---|
| 1 | Strong entity → table | \`Department(DeptId, Name)\` |
| 2 | Strong entity + 1:M والـ FK على جانب الـ many | \`Employee(EmpId, Name, Salary, DeptId)\` |
| 3 | Strong entity + recursive 1:1 (manages) | \`Employee(…, ManagerOfDeptId)\` مع \`UNIQUE\` |
| 4 | Strong entity → table | \`Project(ProjId, Title, Budget)\` |
| 5 | M:N → junction table | \`WorksOn(EmpId, ProjId, Hours)\` |
| 6 | Weak entity → owner PK + partial key | \`Dependent(EmpId, DepName, Relation)\` |

الـ schema النهائي:

~~~text
Department(DeptId PK, Name)
Employee(EmpId PK, Name, Salary, DeptId FK→Department,
         ManagerOfDeptId FK→Department UNIQUE)
Project(ProjId PK, Title, Budget)
WorksOn(EmpId PK FK→Employee, ProjId PK FK→Project, Hours)
Dependent(EmpId PK FK→Employee, DepName PK, Relation)
~~~

تلات تفاصيل هي اللي بتقرر الدرجة:

- علاقة الـ **1:M** بين Department وEmployee بتحط \`DeptId\` في \`Employee\`، مش لستة موظفين في \`Department\`.
- علاقة الـ **1:1** "manages" محتاجة \`UNIQUE\` على الـ foreign key؛ من غير \`UNIQUE\` ممكن كذا موظف يديروا نفس القسم.
- الـ primary key بتاع \`Dependent\` هو **\`(EmpId, DepName)\`**؛ ممكن موظفين مختلفين لكل واحد منهم dependent اسمه "Ali"، فـ \`DepName\` لوحده مش فريد.

## 10. تحويل participation وcardinality إلى قيود SQL

معلومات الـ optional/mandatory في الـ ERD بتفضل موجودة بعد التحويل:

| حقيقة الـ ER | الترجمة لـ SQL |
|---|---|
| Attribute إجباري | \`NOT NULL\` |
| Attribute اختياري | بدون \`NOT NULL\` |
| علاقة 1:1 | \`FOREIGN KEY … UNIQUE\` (و\`NOT NULL\` لو total) |
| علاقة 1:M | \`FOREIGN KEY\` على جانب الـ many |
| علاقة M:N | جدول منفصل فيه \`PRIMARY KEY\` مركب |
| Total participation على جانب الـ many | \`NOT NULL\` على عمود الـ FK |
| قائمة قيم domain | \`CHECK (col IN (…))\` أو lookup table |
| Derived attribute | مش بيتحول؛ بيتحسب في view أو query |

الـ referential actions بتقرر هيحصل إيه لما صف الأب يتحذف أو مفتاحه يتغير:

- **RESTRICT / NO ACTION** — ارفض الحذف طالما فيه أطفال (الافتراضي الأأمن).
- **CASCADE** — احذف أو عدّل الأطفال تلقائيًا.
- **SET NULL** — خلي FK الطفل null (العمود لازم يسمح بـ null).
- **SET DEFAULT** — خلي FK الطفل قيمته الافتراضية.

الـ CASCADE مريح لكنه خطر: حذف قسم واحد ممكن يمسح كل الموظفين اللي فيه من غير ما تحس.

## 11. أخطاء التحويل الشائعة

| الغلطة | ليه غلط | التصحيح |
|---|---|---|
| تحط الـ PKs الاتنين لعلاقة M:N في جدول entity واحد | العمود مش بيشيل list | اعمل الـ junction table |
| تنسى \`UNIQUE\` على FK في 1:1 | العلاقة تتحول 1:M | ضيف \`UNIQUE\` |
| تستخدم الـ partial key بس لـ weak entity | \`Name\` مش فريد عبر الـ owners | composite PK مع owner PK |
| تحوّل derived attribute | بيكرر البيانات وممكن يقدم (stale) | احسبه |
| تنسى الـ FK على جانب الـ many | العلاقة بتضيع | ضيف FK + constraint |
| تخلي كل FK \`NOT NULL\` | العلاقات الاختيارية هترفض صفوف صحيحة | \`NOT NULL\` للـ total participation بس |

## 12. فخاخ الامتحان

- عدد الجداول بعد التحويل **مش** عدد الـ entities: كل M:N وmultivalued attribute وweak entity ممكن يضيفوا جدول.
- **1:1** **مش** معناها "جدول واحد"؛ معناها صف واحد على كل جانب، وبتتفرض بـ \`UNIQUE\`.
- الـ **composite primary key** مش زي الـ **composite attribute**. الأول مفتاح من كذا عمود؛ والتاني attribute من كذا جزء.
- الـ **associative entity** اللي لها identifier خاص ممكن تستخدمه كـ PK، لكن الـ FKs الاتنين لازم يفضلوا موجودين وعادةً \`UNIQUE\` مع بعض.
- الـ **recursive M:N** محتاج associative table فيها FKين الاتنين بيشاوروا على نفس الجدول.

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

## 8. أنواع البيانات ومقايضاتها

| عائلة النوع | بتخزن | الاستخدام | خد بالك |
|---|---|---|---|
| \`INT\`, \`SMALLINT\`, \`BIGINT\` | أعداد صحيحة | IDs وcounts وquantities | المدى بيختلف بالحجم؛ والـ overflow خطأ |
| \`DECIMAL(p, s)\` / \`NUMERIC\` | fixed-point دقيق | الفلوس والدرجات والقياسات | أبطأ من binary floats لكنه دقيق |
| \`FLOAT\` / \`REAL\` / \`DOUBLE\` | floating point تقريبي | القيم العلمية | \`0.1 + 0.2\` مش بالظبط \`0.3\` |
| \`CHAR(n)\` | نص ثابت الطول مع padding بمسافات | أكواد ثابتة الطول (\`'M'\`, \`'EG'\`) | بيهدر مساحة لما القيمة أقصر |
| \`VARCHAR(n)\` | نص متغير الطول | الأسماء والعناوين والإيميلات | بيخزن المستخدم بس + الطول |
| \`DATE\`, \`TIME\`, \`TIMESTAMP\` | تواريخ وأوقات | تواريخ الميلاد وأوقات الأوردر | الصيغ بتختلف بين الأنظمة |
| \`BOOLEAN\` | TRUE / FALSE / NULL | Flags | بعض الأنظمة بتستخدم \`CHAR(1)\` |
| \`BLOB\` / \`CLOB\` | Binary / character large objects | صور ومستندات | بطيء في المسح؛ وعادةً بيتخزن بره الصف |

**قاعدة الفلوس:** ماتخزنش العملة في \`FLOAT\`. الـ binary floating point مش بيمثل معظم الكسور العشرية بدقة، فالمجاميع بتنحرف بالسنتات. استخدم \`DECIMAL(10,2)\`.

**قاعدة الحجم:** اختار أصغر نوع يشيل الـ domain بأمان، وبعدين افرض المدى بـ \`CHECK\`. \`SMALLINT\` للراتب ممكن يعمل overflow؛ و\`VARCHAR(4000)\` للإيميل بيهدر ميموري في بعض المحركات.

## 9. القيود بتفصيل

القيد ممكن يتكتب **inline** (بعد العمود) أو كـ **table constraint** (في الآخر وباسم):

~~~sql
CREATE TABLE Orders (
  OrderId   INT PRIMARY KEY,
  CustId    INT NOT NULL,
  OrderDate DATE DEFAULT CURRENT_DATE,
  Total     DECIMAL(10,2) CHECK (Total >= 0),
  CONSTRAINT fk_orders_customer FOREIGN KEY (CustId)
    REFERENCES Customer(CustId) ON DELETE RESTRICT
);
~~~

| القيد | حقائق مهمة |
|---|---|
| **PRIMARY KEY** | واحد لكل جدول؛ بيعني \`UNIQUE\` **و** \`NOT NULL\`؛ وبينشئ index |
| **UNIQUE** | كذا واحد لكل جدول؛ بيسمح بـ nulls (العدد بيعتمد على النظام) |
| **FOREIGN KEY** | الأعمدة لازم تطابق المفتاح المرجعي في النوع والـ domain؛ وممكن يشير لنفس الجدول |
| **CHECK** | بيتقيّم لكل صف؛ ومش بيقدر يبص على صفوف تانية أو يشغّل subquery في SQL القياسية |
| **NOT NULL** | column-level بس؛ مينفعش يتكتب كـ table constraint |
| **DEFAULT** | بيتطبق بس لما العمود **يتنسى**، مش لما تكتب \`NULL\` صريحة |

**تسمية القيود مهمة.** \`CONSTRAINT fk_orders_customer\` بتخليك تحذف القيد أو تعطله بعدين بالاسم. من غير اسم، الـ DBMS بيخترع اسم بيختلف بين الأنظمة.

**القيود المؤجلة.** بعض الأنظمة بتسمح بتأجيل فحص القيد لآخر الـ transaction (\`DEFERRABLE INITIALLY DEFERRED\`) بدل ما تفحصه بعد كل statement. ده بيساعد لما الـ transaction لازم تكسر قاعدة مؤقتًا، مثلاً وإنت بتعيد ترقيم المفاتيح.

## 10. سكربت DDL محلول

اعمل الجدول الأب الأول، وبعده الابن، لأن الـ foreign key محتاج هدفه موجود:

~~~sql
CREATE DATABASE Shop;
USE Shop;

CREATE TABLE Customer (
  CustId   INT PRIMARY KEY,
  Name     VARCHAR(60) NOT NULL,
  Email    VARCHAR(120) UNIQUE,
  City     VARCHAR(40) DEFAULT 'Cairo'
);

CREATE TABLE Orders (
  OrderId   INT PRIMARY KEY,
  CustId    INT NOT NULL,
  OrderDate DATE NOT NULL,
  Total     DECIMAL(10,2) CHECK (Total >= 0),
  CONSTRAINT fk_orders_customer
    FOREIGN KEY (CustId) REFERENCES Customer(CustId)
);
~~~

دلوقتي ضيف عمود، وبعده constraint، وبعده اشيلهم:

~~~sql
ALTER TABLE Customer ADD Phone VARCHAR(20);
ALTER TABLE Customer ADD CONSTRAINT uq_customer_phone UNIQUE (Phone);
ALTER TABLE Customer DROP CONSTRAINT uq_customer_phone;
ALTER TABLE Customer DROP COLUMN Phone;
~~~

الحذف لازم يمشي في **ترتيب الاعتماد المعاكس**: احذف \`Orders\` قبل \`Customer\`، وإلا الـ foreign key هيمنع الحذف.

~~~sql
DROP TABLE Orders;
DROP TABLE Customer;
DROP DATABASE Shop;
~~~

\`ALTER TABLE\` بتغيّر الـ schema **في مكانها** وبتحتفظ بالصفوف الموجودة (الأعمدة الجديدة null أو بتاخد الـ default). والـ \`DROP\` بيشيل الكائن؛ والـ \`TRUNCATE\` بيشيل كل الصفوف لكن بيسيب الكائن.

## 11. DELETE مقابل TRUNCATE مقابل DROP

| الأمر | بيشيل إيه | بيسيب هيكل الجدول؟ | ممكن WHERE؟ | Rollback؟ | السرعة |
|---|---|---|---|---|---|
| \`DELETE FROM t\` | بعض أو كل الصفوف | أيوه | **أيوه** | عادةً أيوه (logged) | بطيء في الجداول الكبيرة |
| \`TRUNCATE TABLE t\` | **كل** الصفوف | أيوه | لأ | بيختلف؛ غالبًا minimal logging | سريع |
| \`DROP TABLE t\` | الصفوف **والهيكل** | **لأ** | لأ | بيختلف | سريع |

الـ \`DELETE\` بيفعّل row triggers وبيفحص كل صف؛ والـ \`TRUNCATE\` بيفك صفحات (deallocates pages) وبيصفّر identity counters في أنظمة كتير. والـ \`DROP\` كمان بيشيل الـ indexes والقيود والصلاحيات المرتبطة بالجدول.

## 12. فخاخ الامتحان

- **DDL مش DML.** \`CREATE\` و\`ALTER\` و\`DROP\` و\`TRUNCATE\` هي DDL؛ و\`SELECT\` و\`INSERT\` و\`UPDATE\` و\`DELETE\` هي DML.
- **PRIMARY KEY = UNIQUE + NOT NULL**، لكن \`UNIQUE\` لوحده بيسمح بـ nulls.
- الجدول ممكن يكون له **primary key واحد بس**، لكن كذا \`UNIQUE\` constraint.
- **\`DELETE\` ممكن يكون معاها \`WHERE\`؛ \`TRUNCATE\` لأ.**
- **الجدول الأب لازم يكون موجود قبل** إنشاء foreign key للابن.
- **\`DROP\` بيشيل الهيكل؛ \`DELETE\` لأ.**
- الـ \`CHECK\` constraint مش بيقدر يفرض قاعدة محتاجة صف تاني (استخدم trigger أو foreign key).
- الـ \`DEFAULT\` مش بيستبدل \`NULL\` صريحة.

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
