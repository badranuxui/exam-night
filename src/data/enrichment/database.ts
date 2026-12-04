import type { ChapterExtra } from '../../types'

export const databaseExtras: Record<string, ChapterExtra> = {
  'database/c1': {
    summaryAr: `
# مقدمة في قواعد البيانات

## 1. Data و Information و Database
- **Data**: حقائق خام من غير معنى (مثال: 25، "Ali"، 90).
- **Information**: بيانات اتعالجت واتنظمت وبقى لها معنى (مثال: "الطالب Ali عمره 25 سنة").
- **Database**: مجموعة منظمة من الـ data المترابطة، بتخزن إلكترونيًا وبتتم إدارتها بواسطة **DBMS**.

## 2. مشاكل الـ file-based approach
قبل الـ DBMS كان كل تطبيق بيحتفظ بملفاته لوحده، وده سبب مشاكل مشهورة:
- **Data redundancy**: نفس البيانات متكررة في أكتر من ملف.
- **Data inconsistency**: نسخة بتتعدل ونسخة تانية لأ.
- **Data isolation**: البيانات متفرقة وصعب تجمعها في تقرير واحد.
- **Concurrency problems**: أكتر من مستخدم بيعدل نفس الملف في نفس الوقت.
- **Weak security و integrity**: صعب تفرض rules على كل الملفات.
- **Program–data dependence**: أي تغيير في شكل الملف بيكسر البرنامج.

## 3. مميزات الـ DBMS
بيقلل الـ redundancy، بيضمن الـ integrity و **data independence**، بيوفر **concurrency control** و **backup/recovery**، وبيخلي البيانات مشتركة بين كل التطبيقات.

## 4. Metadata و Data dictionary
- **Metadata**: بيانات عن البيانات (اسم الجدول، نوع العمود، الحجم…).
- **Data dictionary**: مكان تخزين الـ metadata، وبيعرف الـ DBMS شكل كل object.

## 5. Architecture
- **External level**: الـ views اللي كل مستخدم بيشوفها.
- **Conceptual level**: الشكل المنطقي الكامل للبيانات.
- **Internal level**: طريقة التخزين الفعلية على الـ disk.
الـ **data independence** معناها تغيير level من غير ما تكسر اللي فوقه.

## 6. الـ DBA
مسؤول عن التصميم، الأمان، الـ backup والـ recovery، ضبط الأداء، وإدارة المستخدمين والصلاحيات.

> **Exam focus:** اعرف تفرق بين data و information، اعدّد مشاكل الملفات، واشرح الـ three-level architecture.
`,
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
# تصميم قواعد البيانات و ERD

## 1. مراحل التصميم الأربعة
1. **Conceptual design**: فهم المتطلبات ورسم الـ **ERD** (مستقل عن أي DBMS).
2. **Logical design**: تحويل الـ ERD لـ **relational schema** (جداول ومفاتيح).
3. **Normalization**: تقليل التكرار ومنع anomalies.
4. **Physical design**: اختيار التخزين، الـ indexes، والـ file organisation.

## 2. مكونات الـ ERD
- **Entity**: شيء له وجود مستقل (Student, Course). بيتكتب في **rectangle**.
- **Attribute**: خاصية للـ entity (Name, Age). بيتكتب في **oval**.
- **Relationship**: ارتباط بين entities (Enrolls). بيتكتب في **diamond**.
- **Weak entity**: مش له key خاص بيه، وبيعتمد على entity تاني (dependent).
- **Line** بيربط الـ entity بالـ attributes والـ relationships.

## 3. أنواع الـ attributes
- **Simple**: قيمة واحدة (Age).
- **Composite**: بيتقسم لأجزاء (Name → First, Last).
- **Multivalued**: أكتر من قيمة (Phone numbers) — بيتكتب في **double oval**.
- **Derived**: بيتحسب من غيره (Age من DateOfBirth) — **dashed oval**.
- **Key attribute**: بيميز كل entity — بيتكتب **underlined**.

## 4. المفاتيح
- **Candidate key**: أي attribute بيحدد الـ row بشكل فريد.
- **Primary key**: الـ candidate key المختار.
- **Foreign key**: بيشير لـ primary key في جدول تاني.
- **Composite key**: مكوّن من أكتر من attribute.

## 5. العلاقات والـ cardinality
- **1:1**، **1:M**، **M:N**.
- **Participation**: total (كل entity لازم يشارك) أو partial.
- **Weak entity** بياخد **partial key** (dashed underline).

## 6. الـ constraints
- **Domain integrity**: القيمة من النوع والمدى المسموح.
- **Entity integrity**: الـ primary key مش NULL ومش مكرر.
- **Referential integrity**: الـ foreign key لازم يشير لـ row موجود أو يكون NULL.

> **Exam focus:** ارسم ERD صحيح، ميّز أنواع الـ attributes، وحدد الـ cardinality والـ constraints.
`,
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

الهدف: تحويل الـ **ERD** لـ **relational schema** (جداول) بطريقة منظمة.

## 1. Entity عادي
كل **strong entity** بتتحول لجدول، وكل **simple attribute** بيبقى column، والـ **key attribute** بيبقى **primary key**.

## 2. Composite attribute
بنفرد أجزاءه كأعمدة: \`Name(First, Last)\` → \`FirstName\`, \`LastName\`.

## 3. Multivalued attribute
بتتحول لجدول منفصل، فيه الـ **primary key** بتاع الـ entity + القيمة، والاتنين مع بعض **composite primary key**.

## 4. Weak entity
بتتحول لجدول فيه **partial key** + الـ **primary key** بتاع الـ owner، والاتنين مع بعض **composite primary key**، والـ owner key بيبقى **foreign key**.

## 5. العلاقات الثنائية
- **1:1**: بنحط الـ foreign key في الجدول اللي على الناحية **mandatory** (اللي لازم يشارك)، مع **UNIQUE**.
- **1:M**: الـ foreign key بتتحط في الجدول بتاع الناحية **M** (many).
- **M:N**: بنعمل **junction table** فيه مفاتيح الطرفين، والاتنين **composite primary key**.

## 6. Associative entity
بتتحول لجدول فيه مفاتيح الـ entities المشاركة + attributes الخاصة بيها.

## 7. Recursive relationship
نفس الجدول بيربط نفسه: الـ foreign key بيشير لـ primary key في نفس الجدول (مثال: \`Employee.ManagerId\`).

## 8. Ternary relationship
بتتحول لجدول فيه مفاتيح الـ 3 entities، والاتنين/التلاتة مع بعض **composite key**.

> **Exam focus:** اتحفظ قاعدة الـ 1:1 (الـ FK على الناحية الـ mandatory)، والـ 1:M (الـ FK على ناحية الـ M)، والـ M:N (جدول جديد).
`,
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
# SQL والـ DDL

## 1. SQL
لغة قياسية للتعامل مع قواعد البيانات، وبتتقسم إلى:
- **DDL** (Data Definition Language): \`CREATE\`, \`ALTER\`, \`DROP\`, \`TRUNCATE\` — بتعرف الهيكل.
- **DML** (Data Manipulation Language): \`SELECT\`, \`INSERT\`, \`UPDATE\`, \`DELETE\` — بتتعامل مع البيانات.
- **DCL** (Data Control Language): \`GRANT\`, \`REVOKE\` — الصلاحيات.

## 2. إنشاء قاعدة بيانات وجدول
\`CREATE DATABASE name;\` ثم \`CREATE TABLE name (...);\`
كل column له **data type** و **constraints**.

## 3. الـ constraints المهمة
- **PRIMARY KEY**: unique + NOT NULL.
- **FOREIGN KEY**: يشير لـ primary key في جدول تاني.
- **UNIQUE**: ممنوع التكرار لكن يسمح بـ NULL.
- **NOT NULL**: لازم قيمة.
- **CHECK**: شرط على القيمة.
- **DEFAULT**: قيمة افتراضية.

## 4. ALTER TABLE
- \`ADD column\`
- \`DROP COLUMN\`
- \`MODIFY / ALTER COLUMN\`
- \`ADD CONSTRAINT\`

## 5. DROP vs TRUNCATE vs DELETE
- **DROP**: بيمسح الجدول نفسه (structure + data).
- **TRUNCATE**: بيمسح كل الـ rows بسرعة ويسيب الهيكل.
- **DELETE**: بيمسح rows بشروط ويمكن التراجع عنه (transaction).

## 6. Aggregate functions
\`COUNT\`, \`SUM\`, \`AVG\`, \`MIN\`, \`MAX\` — بترجع قيمة واحدة من مجموعة rows.

> **Exam focus:** اكتب \`CREATE TABLE\` بـ constraints صح، واعرف الفرق بين DROP و TRUNCATE و DELETE.
`,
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
