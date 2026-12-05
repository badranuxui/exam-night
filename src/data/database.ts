import type { Subject } from '../types'

export const database: Subject = {
  id: 'database',
  name: 'Database Systems',
  nameAr: 'قواعد البيانات',
  code: 'DB',
  tagline: 'From raw data to ERD, mapping and SQL DDL.',
  taglineAr: 'من البيانات الخام للـ ERD والـ Mapping والـ SQL.',
  description:
    'A complete exam-night pass over the Database course: concepts, file-based problems, DBMS architecture, ERD modelling, relational mapping and SQL DDL — with exam-style questions and explanations.',
  descriptionAr:
    'مراجعة كاملة ليلة الامتحان لمادة قواعد البيانات: المفاهيم ومشاكل الملفات ومعمارية الـ DBMS ونمذجة الـ ERD والـ Mapping والـ SQL DDL — مع أسئلة على نمط الامتحان وشرح لكل إجابة.',
  color: '#b45309',
  soft: '#fdf0d8',
  icon: 'database',
  status: 'ready',
  chapters: [
    /* ============================================================
       CHAPTER 1 — Introduction
       ============================================================ */
    {
      id: 'c1',
      number: 1,
      title: 'Introduction to Database Systems',
      subtitle: 'Data, DBMS, file-based problems, architecture and the DBA',
      summary: `
# Introduction to Database Systems

## 1. Data, information and databases

- **Data** — raw facts with no meaning on their own: a name, a number, a date, a price.
- **Information** — data that has been processed, organised and given meaning, so it can support a decision.
- **Database** — an organised repository of related data, designed for efficient storage, retrieval and maintenance.
- **DBMS** — the software system that lets users **define, construct, manipulate and share** a database.

> Exam wording: *A DBMS is a computerized system that enables users to create and maintain a database.*
> Do not confuse the two: the **database** is the data; the **DBMS** is the software that manages it.

**Why information matters:** good, timely and relevant information is the key to decision making, and good decisions are the key to an organisation's survival.

## 2. Types of databases

| Type | How data is stored | Typical use |
|---|---|---|
| **Relational** | Tables (rows and columns) | Most business systems; the focus of this course |
| **Hierarchical** | Tree structure (parent–child) | Legacy systems, file systems |
| **Network** | Graph of objects and relationships | Complex many-to-many relationships |
| **Object-oriented / NoSQL** | Objects, documents, key-value, graphs | Modern large-scale and flexible data |

Databases can also be specialised by content: multimedia (images, video, sound), **GIS** (maps, weather, satellite images), **data warehouses / OLAP** (analysis for decision support), real-time and active databases (industrial control), and web search indexes.

## 3. Why databases? Problems with the file-based approach

Before DBMSs, each department kept its own files. That created six classic problems:

1. **Data redundancy** — the same fact is stored in several files, wasting space and effort.
2. **Data inconsistency** — different copies of the same fact disagree (for example, two different addresses for one customer).
3. **Data isolation** — data is scattered across files, so a new application struggles to find and combine it.
4. **Integrity problems** — consistency rules are buried inside application code, so enforcing a new rule means changing many programs.
5. **Security problems** — access privileges are hard to enforce when each file has its own ad-hoc access rules.
6. **Concurrency problems** — in a file-based system, opening a file usually **locks** it, so other users cannot work on it at the same time.

## 4. Advantages of a DBMS

1. Improved data sharing
2. Improved data security
3. Better data integration
4. Minimised data inconsistency
5. Improved data access
6. Improved decision making

**Objectives of a DBMS:** data **availability**, data **integrity**, data **security**, and data **independence**.

- **Data availability** — data is available to many users in a meaningful, easily accessed format.
- **Data integrity** — the data is correct and reliable.
- **Data security** — only authorised users can access data (for example, through passwords and privileges).
- **Data independence** — applications are immune to changes in the definition and organisation of the data.

## 5. Data dictionary and metadata

- **Data dictionary** (also called the **system catalog**) — a central store of information about the database: tables, fields, data types, primary keys, indexes, joins, referential integrity, cascade update and cascade delete.
- **Metadata** — data about data. Everything stored in the data dictionary is metadata.

> One-line exam answer: *Metadata is the information (data) about the data in a database.*

## 6. DBMS architecture

| Architecture | Structure | Notes |
|---|---|---|
| **1-tier** | User works directly on the DBMS and database on one machine | Simple, local, not scalable |
| **2-tier (client–server)** | Client (UI) ↔ database server (DBMS + data) | Common for LAN applications |
| **3-tier** | Client ↔ application server ↔ database server | Better security, scalability and separation of logic |

In a **web-based** deployment the browser is the client, the web/application server holds the business logic, and the database server stores the data.

## 7. The Database Administrator (DBA)

A **DBA** is responsible for the **maintenance, performance, integrity and security** of a database. Typical roles:

- Establish user needs; monitor access and security.
- Monitor performance and tune parameters for fast query responses.
- Map the conceptual design, then refine the logical and physical design.
- Install and test new DBMS versions.
- Maintain data standards and write documentation, including the data dictionary.
- Control access permissions and privileges.
- Develop, manage and test backup and recovery plans.
- Plan capacity and work with IT project managers, database programmers and web developers.

## Exam focus

- Be able to **distinguish data, information, database and DBMS** in one sentence each.
- Memorise the **six file-based problems** and the **six DBMS advantages**.
- Know the **four DBMS objectives** and the **three architectures**.
- Expect a True/False trap: *"A DB is a computerized system that enables users to create and maintain a database"* — that is the **DBMS**, not the DB.
`,
      keyTerms: [
        { term: 'Data', definition: 'Raw facts with no meaning on their own.' },
        { term: 'Information', definition: 'Processed data that has meaning and supports decisions.' },
        { term: 'Database', definition: 'An organised repository of related data for efficient storage, retrieval and maintenance.' },
        { term: 'DBMS', definition: 'Software that enables users to define, construct, manipulate and share a database.' },
        { term: 'Metadata', definition: 'Data about data; the contents of the data dictionary.' },
        { term: 'Data dictionary', definition: 'A central store (system catalog) of information about tables, fields, keys, indexes and constraints.' },
        { term: 'Data redundancy', definition: 'Storing the same fact in multiple places.' },
        { term: 'Data inconsistency', definition: 'Different copies of the same data disagree.' },
        { term: 'Data isolation', definition: 'Data is scattered across files, making it hard for new applications to retrieve it.' },
        { term: 'Concurrency', definition: 'Allowing multiple users to access the same record without damaging transactions.' },
        { term: 'Data integrity', definition: 'The correctness and reliability of data.' },
        { term: 'Data independence', definition: 'Applications are unaffected by changes in data definition or organisation.' },
        { term: 'DBA', definition: 'Database Administrator: responsible for maintenance, performance, integrity and security of the database.' },
      ],
      hintsAr: [
        {
          title: 'Database vs DBMS',
          body: 'الـ Database هي البيانات نفسها المخزنة. الـ DBMS هو البرنامج اللي بيديرها (زي MySQL و Oracle). سؤال الامتحان بيحب يلخبط بينهم: لو قال "computerized system that enables users to create and maintain a database" دي إجابة DBMS مش DB.',
        },
        {
          title: 'مشاكل الملفات',
          body: 'احفظهم كقصة: نفس البيانات متكررة (redundancy) → بقت متضاربة (inconsistency) → صعب تلاقيها (isolation) → القواعد جوه الكود (integrity) → الصلاحيات مش مظبوطة (security) → الملف مقفول (concurrency).',
        },
        {
          title: 'Architecture',
          body: '2-tier = client + database server. 3-tier = client + application server + database server. لو السؤال قال "client tier only" دي False.',
        },
      ],
      questions: [
        {
          id: 'db-c1-q1',
          type: 'mcq',
          prompt: 'Which of the following best describes "data"?',
          options: ['Raw facts with no meaning on their own', 'Processed facts used for decisions', 'A software system that manages tables', 'A report generated from a database'],
          answer: 0,
          explanation: 'Data are raw facts. Once processed and given meaning, they become information.',
          difficulty: 'easy',
          source: 'Lecture 1–2',
        },
        {
          id: 'db-c1-q2',
          type: 'mcq',
          prompt: 'A database is best defined as:',
          options: ['A programming language for queries', 'An organised repository of related data', 'A single file that stores records', 'A network of clients'],
          answer: 1,
          explanation: 'A database is an organised repository of related data designed for efficient storage, retrieval and maintenance.',
          difficulty: 'easy',
          source: 'Lecture 1–2',
        },
        {
          id: 'db-c1-q3',
          type: 'mcq',
          prompt: 'Which component enables users to define, construct, manipulate and share a database?',
          options: ['The operating system', 'The DBMS', 'The data dictionary', 'The application server'],
          answer: 1,
          explanation: 'The DBMS is the general-purpose software that facilitates defining, constructing, manipulating and sharing databases.',
          difficulty: 'easy',
          source: 'Lecture 1–2',
        },
        {
          id: 'db-c1-q4',
          type: 'mcq',
          prompt: 'Which of the following is NOT an advantage of a DBMS?',
          options: ['Improved data sharing', 'Minimised data inconsistency', 'Increased data redundancy', 'Improved decision making'],
          answer: 2,
          explanation: 'A DBMS aims to reduce redundancy and inconsistency. Increased redundancy is a problem of the file-based approach, not an advantage.',
          difficulty: 'easy',
          source: 'Lecture 1–2',
        },
        {
          id: 'db-c1-q5',
          type: 'mcq',
          prompt: 'Storing the same customer address in several different files is called:',
          options: ['Data isolation', 'Data redundancy', 'Data independence', 'Referential integrity'],
          answer: 1,
          explanation: 'Keeping the same information in several places is data redundancy. It wastes storage and duplicates effort.',
          difficulty: 'easy',
          source: 'Lecture 1–2',
        },
        {
          id: 'db-c1-q6',
          type: 'mcq',
          prompt: 'When two copies of the same data disagree, this is called:',
          options: ['Data redundancy', 'Data inconsistency', 'Data security', 'Data availability'],
          answer: 1,
          explanation: 'Data inconsistency is the situation where various copies of the same data are conflicting.',
          difficulty: 'easy',
          source: 'Lecture 1–2',
        },
        {
          id: 'db-c1-q7',
          type: 'mcq',
          prompt: 'Which file-based problem makes it difficult for a new application to retrieve data that is stored across various files?',
          options: ['Data isolation', 'Data redundancy', 'Data independence', 'Concurrency'],
          answer: 0,
          explanation: 'Data isolation means data is scattered across files, so a new application struggles to find and combine the appropriate data.',
          difficulty: 'medium',
          source: 'Lecture 1–2',
        },
        {
          id: 'db-c1-q8',
          type: 'mcq',
          prompt: 'In a typical file-based system, what happens when an application opens a file?',
          options: ['The file is compressed', 'The file is locked so others cannot access it', 'The file is copied to the database', 'The file is converted to metadata'],
          answer: 1,
          explanation: 'A file-based system usually locks an open file, preventing concurrent access. This is the concurrency problem.',
          difficulty: 'medium',
          source: 'Lecture 1–2',
        },
        {
          id: 'db-c1-q9',
          type: 'mcq',
          prompt: 'Metadata is best defined as:',
          options: ['Data about data', 'The physical storage of data', 'A query language', 'A backup copy of the database'],
          answer: 0,
          explanation: 'Metadata is the information (data) about the data in a database, stored in the data dictionary.',
          difficulty: 'easy',
          source: 'Lecture 1–2',
        },
        {
          id: 'db-c1-q10',
          type: 'mcq',
          prompt: 'The data dictionary is also known as the:',
          options: ['System catalog', 'Query optimiser', 'Transaction log', 'Schema diagram'],
          answer: 0,
          explanation: 'The data dictionary is also called the system catalog. It stores table, field, key, index and constraint information.',
          difficulty: 'easy',
          source: 'Lecture 1–2',
        },
        {
          id: 'db-c1-q11',
          type: 'mcq',
          prompt: 'Which of the following is NOT an objective of a DBMS?',
          options: ['Data availability', 'Data integrity', 'Data redundancy', 'Data security'],
          answer: 2,
          explanation: 'The four objectives are availability, integrity, security and independence. Redundancy is a problem to reduce, not an objective.',
          difficulty: 'easy',
          source: 'Lecture 1–2',
        },
        {
          id: 'db-c1-q12',
          type: 'mcq',
          prompt: 'Data independence means that:',
          options: ['Users can access data without passwords', 'Applications are immune to changes in data definition and organisation', 'Data is stored in multiple files', 'Every user has their own copy of the data'],
          answer: 1,
          explanation: 'Data independence is the immunity of user applications to changes made in the definition and organisation of data.',
          difficulty: 'medium',
          source: 'Lecture 1–2',
        },
        {
          id: 'db-c1-q13',
          type: 'mcq',
          prompt: 'Which architecture separates the client, an application server and the database server?',
          options: ['One-tier', 'Two-tier', 'Three-tier', 'Peer-to-peer'],
          answer: 2,
          explanation: 'Three-tier architecture has a client tier, an application/business-logic tier and a database tier.',
          difficulty: 'medium',
          source: 'Lecture 1–2',
        },
        {
          id: 'db-c1-q14',
          type: 'mcq',
          prompt: 'Who is responsible for the maintenance, performance, integrity and security of a database?',
          options: ['The end user', 'The DBA', 'The web designer', 'The network administrator'],
          answer: 1,
          explanation: 'The Database Administrator (DBA) is responsible for maintenance, performance, integrity and security, plus planning and troubleshooting.',
          difficulty: 'easy',
          source: 'Lecture 1–2',
        },
        {
          id: 'db-c1-q15',
          type: 'tf',
          prompt: 'A DB is a computerized system that enables users to create and maintain a database.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'False. That definition describes the DBMS, not the database. The database is the organised collection of data.',
          difficulty: 'hard',
          source: 'Course sheet T/F',
        },
        {
          id: 'db-c1-q16',
          type: 'tf',
          prompt: 'A file system prevents data redundancy.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'False. The file-based approach is a major source of data redundancy, not a cure for it.',
          difficulty: 'easy',
          source: 'Course sheet T/F',
        },
        {
          id: 'db-c1-q17',
          type: 'tf',
          prompt: 'Concurrency is the ability of the database to allow multiple users to access the same record without adversely affecting transaction processing.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'True. Concurrency control lets multiple users work on the same data safely.',
          difficulty: 'easy',
          source: 'Course sheet T/F',
        },
        {
          id: 'db-c1-q18',
          type: 'tf',
          prompt: 'Metadata is the information (data) about the data in a database.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'True. This is the standard definition of metadata.',
          difficulty: 'easy',
          source: 'Course sheet T/F',
        },
        {
          id: 'db-c1-q19',
          type: 'tf',
          prompt: 'Three-tier architecture consists of the client tier only.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'False. Three-tier architecture has a client tier, an application server tier and a database server tier.',
          difficulty: 'easy',
          source: 'Course sheet T/F',
        },
        {
          id: 'db-c1-q20',
          type: 'tf',
          prompt: 'Data integrity refers to the correctness and reliability of the data in the database.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'True. Integrity is about correctness and reliability; security is about authorised access.',
          difficulty: 'easy',
          source: 'Lecture 1–2',
        },
      ],
      flashcards: [
        { id: 'db-c1-f1', front: 'Data vs Information', back: 'Data = raw facts. Information = processed data with meaning, used for decisions.' },
        { id: 'db-c1-f2', front: 'Database', back: 'An organised repository of related data designed for efficient storage, retrieval and maintenance.' },
        { id: 'db-c1-f3', front: 'DBMS', back: 'Software that enables users to define, construct, manipulate and share a database.' },
        { id: 'db-c1-f4', front: 'Six file-based problems', back: 'Redundancy, inconsistency, isolation, integrity, security, concurrency.' },
        { id: 'db-c1-f5', front: 'Six DBMS advantages', back: 'Sharing, security, integration, minimised inconsistency, access, decision making.' },
        { id: 'db-c1-f6', front: 'Four DBMS objectives', back: 'Availability, integrity, security, independence.' },
        { id: 'db-c1-f7', front: 'Metadata', back: 'Data about data; stored in the data dictionary (system catalog).' },
        { id: 'db-c1-f8', front: 'Three DBMS architectures', back: 'One-tier, two-tier (client–server), three-tier (client + application server + database server).' },
        { id: 'db-c1-f9', front: 'DBA', back: 'Database Administrator: maintenance, performance, integrity, security, backup and recovery.' },
        { id: 'db-c1-f10', front: 'Data independence', back: 'Applications are immune to changes in data definition and organisation.' },
      ],
    },

    /* ============================================================
       CHAPTER 2 — Design phases & ERD
       ============================================================ */
    {
      id: 'c2',
      number: 2,
      title: 'Database Design and ERD',
      subtitle: 'Design phases, entities, attributes, relationships, keys and constraints',
      summary: `
# Database Design and ERD

## 1. The four database design phases

1. **Conceptual design** — identify the entities and the relationships between them. It defines the scope and the general rules, with the least detail.
2. **Logical design (data modelling / mapping)** — convert the ER or class diagram into **relation schemas** using mechanical mapping rules.
3. **Normalization** — the last piece of logical design. Its purpose is to remove **superfluity (redundancy)** and potential **update anomalies**. Each normalization step usually adds a new table.
4. **Physical design** — implement the design on a chosen DBMS: storage, indexes, data types and physical structures.

> Order to memorise: **Conceptual → Logical → Normalization → Physical.**

## 2. What is an ERD?

An **Entity Relationship Diagram (ERD)** visualises entities, their attributes and the relationships between them. It illustrates the logical structure of a database.

**Why use an ERD?**

- Document an existing database structure
- Debug, troubleshoot and analyse
- Design a new database
- Gather design requirements
- Support business process re-engineering (BPR)

## 3. ERD components and symbols

| Component | Symbol | Meaning |
|---|---|---|
| **Entity** | Rectangle | A real-world object or concept about which we store information |
| **Weak entity** | Double rectangle | An entity that cannot be uniquely identified by its own attributes |
| **Attribute** | Oval | A property or characteristic of an entity |
| **Key attribute** | Underlined oval | Uniquely distinguishes an entity |
| **Relationship** | Diamond | Shows how two entities share information |
| **Connecting line** | Line | Connects attributes and entities |

An **entity set** is a set of entities of the same type that share the same properties. A **relationship name** should be a **verb**.

## 4. Types of attributes

- **Simple** — cannot be divided further (for example, Age).
- **Composite** — can be subdivided into meaningful parts (for example, Name → First name, Middle initial, Last name).
- **Multivalued** — can have more than one value for one entity (for example, an employee's multiple phone numbers or skills).
- **Derived** — calculated from another attribute (for example, monthly salary derived from annual salary; Age derived from Date of Birth).
- **Mandatory** — must have a value.
- **Optional** — may be null.
- **Unique identifier / key** — distinguishes one entity instance from another.

> Important: derived attributes are **not physically stored** in the mapped relation; they are calculated when needed.

## 5. Keys

- **Candidate key** — an attribute or set of attributes that uniquely identifies a record.
- **Primary key (PK)** — one chosen candidate key. Every relation must have one. It cannot be null.
- **Simple key** — a single attribute.
- **Composite key** — multiple attributes together.
- **Foreign key (FK)** — an attribute in one relation that references the primary key of another relation; it creates the relationship between the two.

## 6. Relationships

- **Recursive (unary)** — an entity is related to itself (for example, an employee manages another employee).
- **Binary** — two entities are connected (the most common case).
- **Ternary** — three entities are connected.
- **Degree** — the number of entities participating in a relationship.

**Cardinality** specifies how many instances of one entity can be associated with instances of another:

- **One-to-one (1:1)** — each student has one ID card.
- **One-to-many (1:M)** — one customer can place many orders.
- **Many-to-one (M:1)** — many students have one advisor.
- **Many-to-many (M:N)** — students enrol in many courses; each course has many students.

## 7. Constraints

- **Domain integrity** — restricts the values and format of an attribute (for example, salary must be between 10 and 100; birthdate must be in a valid range).
- **Entity integrity** — every table must have a primary key, and no part of the PK may be null.
- **Referential integrity** — a foreign key must either match an existing primary key or be null.

Example:

~~~text
Customer(CustID, CustName)
Order(OrderID, CustID, OrderDate)
~~~

Order.CustID is a foreign key referencing Customer.CustID. A value in Order.CustID must exist in Customer, or be null.

## 8. Three ERD models

| Model | Level of detail | Use |
|---|---|---|
| **Conceptual ERD** | Highest abstraction, least detail; entities and relationships only | Large projects, business analysts |
| **Logical ERD** | More detail; adds operational and transactional entities | Design refinement |
| **Physical ERD** | Actual blueprint: columns, data types, cardinality, PK and FK | Implementation |

## Exam focus

- Memorise the **four design phases in order** and what each produces.
- Know **which symbol** represents entity, weak entity, attribute, relationship and key.
- Be able to classify an attribute as simple, composite, multivalued or derived.
- Know the **three integrity constraints** and be able to give an example of each.
- Common trap: a weak entity is **not** identified by its own attributes alone; it needs the owner's primary key.
`,
      keyTerms: [
        { term: 'Conceptual design', definition: 'High-level design that identifies entities and relationships, with least detail.' },
        { term: 'Logical design', definition: 'Mapping the ER/class diagram into relation schemas.' },
        { term: 'Normalization', definition: 'Removing redundancy and update anomalies; each step usually adds a table.' },
        { term: 'Physical design', definition: 'Implementing the design on a chosen DBMS with storage and indexes.' },
        { term: 'Entity', definition: 'A real-world object or concept about which we store information.' },
        { term: 'Entity set', definition: 'A set of entities of the same type sharing the same properties.' },
        { term: 'Weak entity', definition: 'An entity that cannot be uniquely identified by its own attributes alone.' },
        { term: 'Attribute', definition: 'A property or characteristic of an entity.' },
        { term: 'Composite attribute', definition: 'An attribute that can be subdivided into meaningful parts.' },
        { term: 'Multivalued attribute', definition: 'An attribute that can have more than one value for an entity.' },
        { term: 'Derived attribute', definition: 'An attribute calculated from another attribute; not physically stored.' },
        { term: 'Candidate key', definition: 'An attribute or set of attributes that uniquely identifies a record.' },
        { term: 'Primary key', definition: 'The chosen candidate key; unique and not null.' },
        { term: 'Foreign key', definition: 'An attribute referencing the primary key of another relation.' },
        { term: 'Cardinality', definition: 'The number of instances of one entity that can be associated with another.' },
        { term: 'Domain integrity', definition: 'Restricts the values and format of an attribute.' },
        { term: 'Entity integrity', definition: 'Every table has a primary key, and no part of it is null.' },
        { term: 'Referential integrity', definition: 'A foreign key must match an existing primary key or be null.' },
      ],
      hintsAr: [
        {
          title: 'ترتيب مراحل التصميم',
          body: 'Conceptual → Logical → Normalization → Physical. Conceptual بيحدد الكيانات والعلاقات. Logical بيحولهم جداول. Normalization بيشيل التكرار. Physical بينفذ على DBMS.',
        },
        {
          title: 'Weak entity',
          body: 'الكيان الضعيف مش عنده مفتاح كامل لوحده، فبياخد الـ PK بتاع الكيان القوي (owner) + partial key بتاعه. رمزه double rectangle.',
        },
        {
          title: 'الفرق بين derived و composite',
          body: 'Derived = محسوب من حاجة تانية (العمر من تاريخ الميلاد) ومش بيتخزن. Composite = متقسم لأجزاء (الاسم → أول + أوسط + أخير) وبيتخزن كأعمدة.',
        },
        {
          title: 'Integrity constraints',
          body: 'Domain = قيم وفرمتة العمود. Entity = الـ PK مش null. Referential = الـ FK لازم يطابق PK موجود أو يكون null.',
        },
      ],
      questions: [
        {
          id: 'db-c2-q1',
          type: 'mcq',
          prompt: 'What does ERD stand for?',
          options: ['Entity Relationship Diagram', 'Entity Relational Data', 'Essential Relationship Diagram', 'Entity Record Design'],
          answer: 0,
          explanation: 'ERD = Entity Relationship Diagram. It shows entities, attributes and relationships.',
          difficulty: 'easy',
          source: 'Course sheet',
        },
        {
          id: 'db-c2-q2',
          type: 'mcq',
          prompt: 'In an ERD, an entity represents:',
          options: ['A relationship between tables', 'A real-world object or concept', 'A data type', 'A database key'],
          answer: 1,
          explanation: 'An entity is a real-world object or concept about which we want to store information.',
          difficulty: 'easy',
          source: 'Course sheet',
        },
        {
          id: 'db-c2-q3',
          type: 'mcq',
          prompt: 'The symbol used to represent an entity in an ERD is usually:',
          options: ['Oval', 'Diamond', 'Rectangle', 'Circle'],
          answer: 2,
          explanation: 'Entities are rectangles. Attributes are ovals; relationships are diamonds.',
          difficulty: 'easy',
          source: 'Course sheet',
        },
        {
          id: 'db-c2-q4',
          type: 'mcq',
          prompt: 'The symbol used to represent an attribute is:',
          options: ['Rectangle', 'Oval', 'Diamond', 'Line'],
          answer: 1,
          explanation: 'Attributes are represented by ovals.',
          difficulty: 'easy',
          source: 'Course sheet',
        },
        {
          id: 'db-c2-q5',
          type: 'mcq',
          prompt: 'The diamond shape in an ERD represents:',
          options: ['Entity', 'Attribute', 'Relationship', 'Key'],
          answer: 2,
          explanation: 'A diamond represents a relationship between entities.',
          difficulty: 'easy',
          source: 'Course sheet',
        },
        {
          id: 'db-c2-q6',
          type: 'mcq',
          prompt: 'A weak entity set is represented as:',
          options: ['Underline', 'Double line', 'Double diamond', 'Double rectangle'],
          answer: 3,
          explanation: 'A weak entity is drawn with a double rectangle. A weak relationship is a double diamond.',
          difficulty: 'medium',
          source: 'Course sheet',
        },
        {
          id: 'db-c2-q7',
          type: 'mcq',
          prompt: 'Which of the following can be a multivalued attribute?',
          options: ['Phone number', 'Name', 'Date of birth', 'All of the mentioned'],
          answer: 0,
          explanation: 'A person can have several phone numbers, so Phone number is multivalued. Name is composite; date of birth is simple.',
          difficulty: 'medium',
          source: 'Course sheet',
        },
        {
          id: 'db-c2-q8',
          type: 'mcq',
          prompt: 'An employee\'s monthly salary is based on the annual salary. This is an example of a:',
          options: ['Simple attribute', 'Composite attribute', 'Derived attribute', 'Multivalued attribute'],
          answer: 2,
          explanation: 'A derived attribute is calculated from another attribute. Monthly salary is derived from annual salary.',
          difficulty: 'medium',
          source: 'Course sheet T/F',
        },
        {
          id: 'db-c2-q9',
          type: 'mcq',
          prompt: 'The attribute Name can be structured as first name, middle initial and last name. This is a:',
          options: ['Simple attribute', 'Composite attribute', 'Multivalued attribute', 'Derived attribute'],
          answer: 1,
          explanation: 'A composite attribute can be subdivided into meaningful sub-parts.',
          difficulty: 'easy',
          source: 'Course sheet',
        },
        {
          id: 'db-c2-q10',
          type: 'mcq',
          prompt: 'The cardinality in an ERD defines:',
          options: ['The number of attributes in an entity', 'The number of relationships', 'The number of instances that can be associated between entities', 'The number of keys in a table'],
          answer: 2,
          explanation: 'Cardinality specifies how many instances of one entity can be associated with instances of another (1:1, 1:M, M:N).',
          difficulty: 'medium',
          source: 'Course sheet',
        },
        {
          id: 'db-c2-q11',
          type: 'mcq',
          prompt: 'Which of the following represents a one-to-many (1:M) relationship?',
          options: ['Each student has one ID card', 'Each customer can place many orders', 'Each country has one capital', 'Many students have one advisor'],
          answer: 1,
          explanation: 'One customer → many orders is 1:M. "Many students have one advisor" is M:1. The other two are 1:1.',
          difficulty: 'medium',
          source: 'Course sheet',
        },
        {
          id: 'db-c2-q12',
          type: 'mcq',
          prompt: 'The relationship between "Student" and "Course" is usually:',
          options: ['One-to-one', 'Many-to-one', 'Many-to-many', 'One-to-many'],
          answer: 2,
          explanation: 'A student takes many courses, and a course has many students — a many-to-many relationship.',
          difficulty: 'easy',
          source: 'Course sheet',
        },
        {
          id: 'db-c2-q13',
          type: 'mcq',
          prompt: 'A relationship maintained between an entity and itself is called:',
          options: ['Recursive', 'Binary', 'Ternary', 'Quaternary'],
          answer: 0,
          explanation: 'A recursive (unary) relationship links an entity to itself, such as an employee managing another employee.',
          difficulty: 'easy',
          source: 'Course sheet',
        },
        {
          id: 'db-c2-q14',
          type: 'mcq',
          prompt: 'Entity integrity requires that:',
          options: ['A foreign key matches a primary key', 'Every table has a primary key and no part of it is null', 'Values follow a specific format', 'Every attribute is mandatory'],
          answer: 1,
          explanation: 'Entity integrity: every table must have a primary key, and neither the PK nor any part of it can contain nulls.',
          difficulty: 'medium',
          source: 'Lecture 3',
        },
        {
          id: 'db-c2-q15',
          type: 'mcq',
          prompt: 'Referential integrity requires that a foreign key:',
          options: ['Is always unique', 'Must match an existing primary key or be null', 'Cannot be null', 'Must be part of the primary key'],
          answer: 1,
          explanation: 'Referential integrity maintains valid references: the FK must match a primary key in the referenced table or be null.',
          difficulty: 'medium',
          source: 'Lecture 3',
        },
        {
          id: 'db-c2-q16',
          type: 'mcq',
          prompt: 'Which design phase has the most abstraction and the least detail?',
          options: ['Conceptual design', 'Logical design', 'Physical design', 'Normalization'],
          answer: 0,
          explanation: 'Conceptual design is the highest-level view: entities and relationships, with no column-level detail.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'db-c2-q17',
          type: 'mcq',
          prompt: 'The main purpose of normalization is to:',
          options: ['Add more redundancy', 'Remove superfluity and update anomalies', 'Create physical indexes', 'Define user privileges'],
          answer: 1,
          explanation: 'Normalization removes redundancy and potential update anomalies; each step usually adds a new table.',
          difficulty: 'easy',
          source: 'Course sheet T/F',
        },
        {
          id: 'db-c2-q18',
          type: 'tf',
          prompt: 'In the physical design phase, we implement the database design.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'True. Physical design is where the DBMS is chosen and the design is implemented.',
          difficulty: 'easy',
          source: 'Course sheet T/F',
        },
        {
          id: 'db-c2-q19',
          type: 'tf',
          prompt: 'A weak entity must be defined by a foreign key relationship with another entity.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'True. A weak entity cannot be uniquely identified by its own attributes; it depends on an owner entity.',
          difficulty: 'medium',
          source: 'Course sheet T/F',
        },
        {
          id: 'db-c2-q20',
          type: 'tf',
          prompt: 'A primary key may contain null values.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'False. Entity integrity forbids nulls in the primary key or any part of it.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'db-c2-q21',
          type: 'tf',
          prompt: 'A relationship name should be a verb.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'True. Relationship names are verbs such as "teaches", "places" or "enrols".',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'db-c2-q22',
          type: 'tf',
          prompt: 'A candidate key is an attribute or set of attributes that uniquely identifies a record.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'True. A primary key is one chosen candidate key.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
      ],
      flashcards: [
        { id: 'db-c2-f1', front: 'Four design phases', back: 'Conceptual → Logical → Normalization → Physical.' },
        { id: 'db-c2-f2', front: 'ERD symbols', back: 'Entity = rectangle; weak entity = double rectangle; attribute = oval; key = underlined oval; relationship = diamond.' },
        { id: 'db-c2-f3', front: 'Composite attribute', back: 'Can be subdivided into meaningful parts, e.g. Name → first, middle, last.' },
        { id: 'db-c2-f4', front: 'Multivalued attribute', back: 'Can have more than one value, e.g. phone numbers or skills.' },
        { id: 'db-c2-f5', front: 'Derived attribute', back: 'Calculated from another attribute, e.g. monthly salary from annual salary. Not physically stored.' },
        { id: 'db-c2-f6', front: 'Weak entity', back: 'Cannot be uniquely identified by its own attributes; depends on an owner entity and is drawn as a double rectangle.' },
        { id: 'db-c2-f7', front: 'Candidate vs primary key', back: 'Candidate key uniquely identifies a record; primary key is the chosen candidate key.' },
        { id: 'db-c2-f8', front: 'Cardinality types', back: '1:1, 1:M, M:1, M:N.' },
        { id: 'db-c2-f9', front: 'Three integrity constraints', back: 'Domain (values/format), entity (PK not null), referential (FK matches PK or null).' },
        { id: 'db-c2-f10', front: 'Conceptual vs physical ERD', back: 'Conceptual = high-level entities and relationships. Physical = columns, types, PK/FK, cardinality.' },
      ],
    },

    /* ============================================================
       CHAPTER 3 — Logical design / mapping
       ============================================================ */
    {
      id: 'c3',
      number: 3,
      title: 'Logical Design and Mapping',
      subtitle: 'Turning an ERD into relational schemas',
      summary: `
# Logical Design and Mapping

Logical design (also called **data modelling mapping**) converts an ER or class diagram into **relation schemas**. The process is mostly mechanical: apply the rules below.

## 1. Mapping a regular entity

- Each **entity** becomes a **relation (table)**.
- Each **simple attribute** becomes a **column**.
- Choose a primary key from the candidate keys.

~~~text
Student(StudentID, Name, GPA)
~~~

## 2. Mapping a composite attribute

Each **component** of a composite attribute becomes a **separate column**.

~~~text
Name → FirstName, MiddleName, LastName
~~~

## 3. Mapping a multivalued attribute

A multivalued attribute becomes a **separate relation** with:

- its own value column,
- a **foreign key** referencing the original entity,
- a primary key composed of the value plus the owner's key (to allow duplicates across owners).

This is treated as a **1:M** relationship between the original entity and the new relation.

~~~text
Employee(EmpID, Name)
EmployeePhone(EmpID, Phone)
~~~

## 4. Mapping a weak entity

A weak entity becomes a **separate relation** with a foreign key to its owner. Its primary key is composed of:

1. the **partial identifier** of the weak entity, and
2. the **primary key of the owner (strong) entity**.

~~~text
Order(OrderID, ...)
OrderLine(OrderID, LineNo, ...)
~~~

## 5. Mapping binary relationships

| Relationship | Rule |
|---|---|
| **1:M** | The primary key on the **one** side becomes a **foreign key** on the **many** side. |
| **M:N** | Create a **new relation** whose primary key is the combination of the primary keys of both entities. |
| **1:1** | The primary key on the **mandatory** side becomes a **foreign key** on the **optional** side. |

Examples:

~~~text
-- 1:M: one customer, many orders
Customer(CustomerID, Name)
Order(OrderID, OrderDate, CustomerID)   -- CustomerID is FK

-- M:N: students and courses
Student(StudentID, Name)
Course(CourseID, Title)
Enrollment(StudentID, CourseID, Grade)  -- composite PK
~~~

## 6. Mapping associative entities

- **No identifier assigned** — the default primary key is the combination of the primary keys of the two entities (exactly like M:N).
- **Identifier assigned** — use the assigned identifier if it is natural and familiar to users; the default composite key may not be unique.

## 7. Mapping recursive relationships

- **1:M recursive** — add a **recursive foreign key** in the same relation (for example, Employee.ManagerID references Employee.EmpID).
- **M:N recursive** — create **two relations**: one for the entity, and one associative relation whose primary key has two attributes, both taken from the entity's primary key.

## 8. Mapping ternary (and n-ary) relationships

- One relation for each entity.
- One relation for the **associative entity**.
- The associative relation has a **foreign key to each participating entity**.
- Its primary key is usually the combination of those foreign keys.

## Exam focus

- The rules are mechanical — memorise the **side** on which the foreign key lands.
- For **M:N**, always create a **new table**; never put both keys in one of the entity tables.
- For **1:1**, the FK goes on the **optional** side and references the **mandatory** side.
- Derived attributes are **not** mapped to columns.
- A weak entity's PK always includes the **owner's PK**.
`,
      keyTerms: [
        { term: 'Logical design', definition: 'Mapping an ER/class diagram into relation schemas.' },
        { term: 'Relation schema', definition: 'The structure of a table: name plus attributes (columns).' },
        { term: '1:M mapping', definition: 'The PK on the one side becomes an FK on the many side.' },
        { term: 'M:N mapping', definition: 'Create a new relation whose PK combines the PKs of both entities.' },
        { term: '1:1 mapping', definition: 'The PK on the mandatory side becomes an FK on the optional side.' },
        { term: 'Weak entity mapping', definition: 'Separate relation; PK = partial identifier + owner PK; FK to owner.' },
        { term: 'Multivalued mapping', definition: 'Separate relation with an FK to the owner; treated as 1:M.' },
        { term: 'Recursive mapping', definition: '1:M adds a recursive FK in the same relation; M:N needs an associative relation.' },
        { term: 'Associative entity', definition: 'An entity that represents a relationship and may carry its own attributes.' },
      ],
      hintsAr: [
        {
          title: 'قاعدة الـ FK',
          body: 'في 1:M الـ FK بيروح ناحية الـ Many. في 1:1 بيروح ناحية الـ optional ويشاور على الـ mandatory. في M:N لازم جدول جديد.',
        },
        {
          title: 'Weak entity',
          body: 'الـ PK بتاع الجدول الجديد = partial key + PK بتاع الكيان القوي. ومتنساش تحط FK للكيان القوي.',
        },
        {
          title: 'Multivalued',
          body: 'الـ multivalued attribute بيتحول لجدول منفصل، وفيه FK للكيان الأصلي، وبيتعامل كـ 1:M.',
        },
        {
          title: 'Derived',
          body: 'الـ derived attribute مش بيتحول لعمود أصلاً لأنه بيتحسب وقت الحاجة.',
        },
      ],
      questions: [
        {
          id: 'db-c3-q1',
          type: 'mcq',
          prompt: 'In logical design, each regular entity becomes:',
          options: ['A column', 'A relation (table)', 'A foreign key', 'A constraint'],
          answer: 1,
          explanation: 'Each regular entity maps to a relation, and each simple attribute becomes a column.',
          difficulty: 'easy',
          source: 'Lecture 4',
        },
        {
          id: 'db-c3-q2',
          type: 'mcq',
          prompt: 'A composite attribute is mapped by:',
          options: ['Ignoring it', 'Creating one column for the whole attribute only', 'Creating a separate column for each component', 'Creating a new relation for each component'],
          answer: 2,
          explanation: 'Each component of a composite attribute becomes a separate column (e.g. FirstName, MiddleName, LastName).',
          difficulty: 'medium',
          source: 'Lecture 4',
        },
        {
          id: 'db-c3-q3',
          type: 'mcq',
          prompt: 'A multivalued attribute is mapped by:',
          options: ['Adding it as one column', 'Creating a separate relation with a foreign key to the owner', 'Deleting it', 'Making it the primary key of the entity'],
          answer: 1,
          explanation: 'A multivalued attribute becomes a separate relation with an FK to the owner and is treated as a 1:M relationship.',
          difficulty: 'medium',
          source: 'Lecture 4',
        },
        {
          id: 'db-c3-q4',
          type: 'mcq',
          prompt: 'The primary key of a mapped weak entity is composed of:',
          options: ['Its partial identifier only', 'The owner\'s primary key only', 'The partial identifier plus the owner\'s primary key', 'A new auto-increment column'],
          answer: 2,
          explanation: 'A weak entity\'s PK = its partial identifier + the primary key of the identifying (strong) entity.',
          difficulty: 'medium',
          source: 'Lecture 4',
        },
        {
          id: 'db-c3-q5',
          type: 'mcq',
          prompt: 'In a 1:M relationship, where does the foreign key go?',
          options: ['On the one side', 'On the many side', 'In a new relation', 'Nowhere'],
          answer: 1,
          explanation: 'The primary key of the one side becomes a foreign key on the many side.',
          difficulty: 'easy',
          source: 'Lecture 4',
        },
        {
          id: 'db-c3-q6',
          type: 'mcq',
          prompt: 'In a M:N relationship, the correct mapping is to:',
          options: ['Put both keys in one entity', 'Create a new relation whose PK combines both entities\' PKs', 'Add a foreign key only on one side', 'Ignore the relationship'],
          answer: 1,
          explanation: 'M:N requires a new associative relation whose primary key is the combination of the two entities\' primary keys.',
          difficulty: 'easy',
          source: 'Lecture 4',
        },
        {
          id: 'db-c3-q7',
          type: 'mcq',
          prompt: 'In a 1:1 relationship, the foreign key is placed on:',
          options: ['The mandatory side', 'The optional side', 'Both sides', 'A new relation'],
          answer: 1,
          explanation: 'The primary key on the mandatory side becomes a foreign key on the optional side.',
          difficulty: 'hard',
          source: 'Lecture 4',
        },
        {
          id: 'db-c3-q8',
          type: 'mcq',
          prompt: 'A 1:M recursive relationship is mapped by:',
          options: ['A recursive foreign key in the same relation', 'A new relation with two foreign keys', 'Two new relations', 'Ignoring the relationship'],
          answer: 0,
          explanation: 'For 1:M recursive relationships, add a recursive foreign key in the same relation (e.g. ManagerID referencing EmpID).',
          difficulty: 'medium',
          source: 'Lecture 4',
        },
        {
          id: 'db-c3-q9',
          type: 'mcq',
          prompt: 'A M:N recursive relationship is mapped by:',
          options: ['One relation only', 'Two relations: the entity and an associative relation with two PK attributes', 'Three relations', 'A single foreign key'],
          answer: 1,
          explanation: 'M:N recursive needs two relations: the entity relation plus an associative relation whose PK has two attributes from the entity PK.',
          difficulty: 'hard',
          source: 'Lecture 4',
        },
        {
          id: 'db-c3-q10',
          type: 'mcq',
          prompt: 'When mapping a ternary relationship, the associative relation has:',
          options: ['No foreign keys', 'A foreign key to each participating entity', 'Only one foreign key', 'Only a primary key'],
          answer: 1,
          explanation: 'The associative relation has a foreign key to each entity in the ternary relationship.',
          difficulty: 'medium',
          source: 'Lecture 4',
        },
        {
          id: 'db-c3-q11',
          type: 'tf',
          prompt: 'Derived attributes are physically stored as columns in the mapped relation.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'False. Derived attributes are calculated when needed and are not physically stored.',
          difficulty: 'medium',
          source: 'Lecture 4',
        },
        {
          id: 'db-c3-q12',
          type: 'tf',
          prompt: 'Each entity in an ERD becomes a relation schema.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'True. Each regular entity becomes a relation, with its simple attributes as columns.',
          difficulty: 'easy',
          source: 'Lecture 4',
        },
        {
          id: 'db-c3-q13',
          type: 'tf',
          prompt: 'A many-to-many relationship can be mapped without creating a new relation.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'False. M:N always requires a new associative relation whose PK combines both entities\' keys.',
          difficulty: 'easy',
          source: 'Lecture 4',
        },
        {
          id: 'db-c3-q14',
          type: 'tf',
          prompt: 'A weak entity mapping includes a foreign key to its owner entity.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'True. The weak entity relation includes an FK to the owner, and its PK includes the owner\'s PK.',
          difficulty: 'easy',
          source: 'Lecture 4',
        },
      ],
      flashcards: [
        { id: 'db-c3-f1', front: 'Regular entity mapping', back: 'Entity → relation; simple attribute → column.' },
        { id: 'db-c3-f2', front: 'Composite attribute mapping', back: 'Each component becomes a separate column.' },
        { id: 'db-c3-f3', front: 'Multivalued attribute mapping', back: 'Separate relation + FK to owner; treated as 1:M.' },
        { id: 'db-c3-f4', front: 'Weak entity mapping', back: 'Separate relation; PK = partial identifier + owner PK; FK to owner.' },
        { id: 'db-c3-f5', front: '1:M mapping', back: 'PK on the one side becomes FK on the many side.' },
        { id: 'db-c3-f6', front: 'M:N mapping', back: 'New relation with a composite PK from both entities.' },
        { id: 'db-c3-f7', front: '1:1 mapping', back: 'PK on the mandatory side becomes FK on the optional side.' },
        { id: 'db-c3-f8', front: 'Recursive 1:M', back: 'Recursive FK in the same relation.' },
        { id: 'db-c3-f9', front: 'Recursive M:N', back: 'Two relations: entity + associative relation with two PK attributes.' },
        { id: 'db-c3-f10', front: 'Ternary mapping', back: 'One relation per entity + an associative relation with an FK to each entity.' },
      ],
    },

    /* ============================================================
       CHAPTER 4 — SQL DDL
       ============================================================ */
    {
      id: 'c4',
      number: 4,
      title: 'SQL and Data Definition Language (DDL)',
      subtitle: 'Creating, altering and dropping databases and tables',
      summary: `
# SQL and Data Definition Language (DDL)

## 1. What is SQL?

**SQL (Structured Query Language)** is a high-level language for manipulating relational data. You describe **what** you need, and the DBMS works out **how** to retrieve it. SQL operates at the **set level**: a query returns rows from one or more tables.

SQL has three functional categories:

| Category | Full name | Purpose | Examples |
|---|---|---|---|
| **DDL** | Data Definition Language | Define, change or drop database objects | CREATE, ALTER, DROP |
| **DML** | Data Manipulation Language | Read and modify data | SELECT, INSERT, UPDATE, DELETE |
| **DCL** | Data Control Language | Grant and revoke authorisations | GRANT, REVOKE |

The four basic operations are often called **CRUD**: **C**reate, **R**ead, **U**pdate, **D**elete.

## 2. Creating a database

~~~sql
CREATE DATABASE myDB;
~~~

## 3. Creating a table

General syntax:

~~~sql
CREATE TABLE table_name (
  column1 datatype [constraints],
  column2 datatype [constraints],
  ...
  CONSTRAINT c1 PRIMARY KEY (column_name),
  CONSTRAINT c2 FOREIGN KEY (column_name) REFERENCES other_table(pk_column)
);
~~~

Example:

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

## 4. Important constraints

| Constraint | What it does |
|---|---|
| **NOT NULL** | The column cannot contain a null value |
| **UNIQUE** | All values in the column must be different |
| **PRIMARY KEY** | Uniquely identifies each row; implies NOT NULL + UNIQUE |
| **FOREIGN KEY** | References the primary key of another table |
| **CHECK** | Restricts values to a condition or a list |
| **DEFAULT** | Supplies a value when none is given |

Example with a foreign key:

~~~sql
CREATE TABLE ORDERS (
  ORDER_ID INT NOT NULL PRIMARY KEY,
  ORDER_DATE DATE,
  CUSTOMER_ID INT,
  CONSTRAINT c1 FOREIGN KEY (CUSTOMER_ID)
    REFERENCES CUSTOMER(CUSTOMER_ID)
);
~~~

## 5. Altering a table

**Add a constraint:**

~~~sql
ALTER TABLE department
ADD CONSTRAINT fk_dept FOREIGN KEY (ID)
REFERENCES base_table(primary_key);
~~~

**Add a column:**

~~~sql
ALTER TABLE department
ADD dept_description VARCHAR(20);
~~~

**Drop a column:**

~~~sql
ALTER TABLE department
DROP COLUMN dept_description;
~~~

## 6. Dropping objects

~~~sql
DROP TABLE department;
DROP DATABASE myDB;
~~~

- **DROP TABLE** removes the table **structure and all its data**.
- **DELETE FROM** removes **rows** but keeps the table structure.
- **TRUNCATE TABLE** removes **all rows** quickly but keeps the table structure.

## 7. Useful SQL details

- **AS** renames a column in the result set or gives a name to a derived column.
- **Aggregate functions** return a **single value**: COUNT, SUM, AVG, MIN, MAX. (COMPUTE is not a standard aggregate function.)
- **COUNT(*)** returns the number of rows.
- **IN** compares a value to a specified list of values.
- **BETWEEN** checks a range.

## Exam focus

- Know the difference between **DDL, DML and DCL** and be able to classify a command.
- Memorise the **constraint keywords** and what each one enforces.
- Distinguish **DROP TABLE** (structure + data), **DELETE** (rows only) and **TRUNCATE** (all rows, structure kept).
- Watch the syntax: **ALTER TABLE … DROP COLUMN**, not DELETE COLUMN.
- Expect a question on **AS** (column alias) and **aggregate functions** (single value).
`,
      keyTerms: [
        { term: 'SQL', definition: 'Structured Query Language: a high-level language for relational data.' },
        { term: 'DDL', definition: 'Data Definition Language: define, change or drop database objects (CREATE, ALTER, DROP).' },
        { term: 'DML', definition: 'Data Manipulation Language: read and modify data (SELECT, INSERT, UPDATE, DELETE).' },
        { term: 'DCL', definition: 'Data Control Language: grant and revoke authorisations (GRANT, REVOKE).' },
        { term: 'CRUD', definition: 'Create, Read, Update, Delete.' },
        { term: 'PRIMARY KEY', definition: 'Uniquely identifies each row; implies NOT NULL and UNIQUE.' },
        { term: 'FOREIGN KEY', definition: 'References the primary key of another table.' },
        { term: 'CHECK', definition: 'Restricts a column to a condition or list of allowed values.' },
        { term: 'DEFAULT', definition: 'Supplies a value when none is provided.' },
        { term: 'ALTER TABLE', definition: 'Changes a table structure: add/drop a column or add a constraint.' },
        { term: 'DROP TABLE', definition: 'Removes the table structure and all its data.' },
        { term: 'TRUNCATE', definition: 'Removes all rows quickly but keeps the table structure.' },
        { term: 'Aggregate function', definition: 'Returns a single value from many rows: COUNT, SUM, AVG, MIN, MAX.' },
      ],
      hintsAr: [
        {
          title: 'DDL vs DML vs DCL',
          body: 'DDL = تعريف الهيكل (CREATE / ALTER / DROP). DML = التعامل مع البيانات (SELECT / INSERT / UPDATE / DELETE). DCL = الصلاحيات (GRANT / REVOKE).',
        },
        {
          title: 'DROP vs DELETE vs TRUNCATE',
          body: 'DROP TABLE بيشيل الجدول نفسه وكل بياناته. DELETE بيشيل صفوف ويسيب الجدول. TRUNCATE بيشيل كل الصفوف بسرعة ويسيب الهيكل.',
        },
        {
          title: 'Syntax trap',
          body: 'حذف عمود = ALTER TABLE ... DROP COLUMN. مش DELETE COLUMN ومش DROP AGE من غير TABLE. ركز في ترتيب الكلمات.',
        },
        {
          title: 'Aggregate',
          body: 'COUNT / SUM / AVG / MIN / MAX كلها بترجع قيمة واحدة. COMPUTE مش دالة aggregate قياسية.',
        },
      ],
      questions: [
        {
          id: 'db-c4-q1',
          type: 'mcq',
          prompt: 'What does SQL stand for?',
          options: ['Structured Query Language', 'Simple Query Language', 'Standard Question Language', 'Sequential Query Language'],
          answer: 0,
          explanation: 'SQL = Structured Query Language.',
          difficulty: 'easy',
          source: 'Course sheet',
        },
        {
          id: 'db-c4-q2',
          type: 'mcq',
          prompt: 'Which category of SQL is used to define or redefine schema objects?',
          options: ['DDL', 'DCL', 'DML', 'All of the above'],
          answer: 0,
          explanation: 'DDL (Data Definition Language) defines, changes or drops schema objects such as tables.',
          difficulty: 'easy',
          source: 'Course sheet',
        },
        {
          id: 'db-c4-q3',
          type: 'mcq',
          prompt: 'Which of the following is a DML command?',
          options: ['CREATE', 'ALTER', 'UPDATE', 'DROP'],
          answer: 2,
          explanation: 'UPDATE modifies data, so it is DML. CREATE, ALTER and DROP are DDL.',
          difficulty: 'easy',
          source: 'Lecture 5',
        },
        {
          id: 'db-c4-q4',
          type: 'mcq',
          prompt: 'GRANT and REVOKE belong to:',
          options: ['DDL', 'DML', 'DCL', 'CRUD'],
          answer: 2,
          explanation: 'GRANT and REVOKE control authorisations, so they are DCL.',
          difficulty: 'easy',
          source: 'Lecture 5',
        },
        {
          id: 'db-c4-q5',
          type: 'mcq',
          prompt: 'Which command creates a new database?',
          options: ['CREATE DATABASE myDB;', 'CREATE TABLE myDB;', 'NEW DATABASE myDB;', 'MAKE DATABASE myDB;'],
          answer: 0,
          explanation: 'CREATE DATABASE myDB; creates a new database.',
          difficulty: 'easy',
          source: 'Lecture 5',
        },
        {
          id: 'db-c4-q6',
          type: 'mcq',
          prompt: 'Which constraint uniquely identifies each row and implies NOT NULL?',
          options: ['UNIQUE', 'CHECK', 'PRIMARY KEY', 'DEFAULT'],
          answer: 2,
          explanation: 'PRIMARY KEY uniquely identifies each row and implies NOT NULL plus UNIQUE.',
          difficulty: 'easy',
          source: 'Lecture 5',
        },
        {
          id: 'db-c4-q7',
          type: 'mcq',
          prompt: 'Which constraint creates a link to the primary key of another table?',
          options: ['CHECK', 'FOREIGN KEY', 'UNIQUE', 'DEFAULT'],
          answer: 1,
          explanation: 'A FOREIGN KEY references the primary key of another table and enforces referential integrity.',
          difficulty: 'easy',
          source: 'Lecture 5',
        },
        {
          id: 'db-c4-q8',
          type: 'mcq',
          prompt: 'Which constraint restricts a column to a list of allowed values?',
          options: ['NOT NULL', 'UNIQUE', 'CHECK', 'PRIMARY KEY'],
          answer: 2,
          explanation: 'CHECK restricts values, for example CHECK (JOB IN (\'Sales\', \'Mgr\', \'Clerk\')).',
          difficulty: 'medium',
          source: 'Lecture 5',
        },
        {
          id: 'db-c4-q9',
          type: 'mcq',
          prompt: 'Which clause supplies a value when none is provided?',
          options: ['DEFAULT', 'CHECK', 'UNIQUE', 'REFERENCES'],
          answer: 0,
          explanation: 'DEFAULT provides a fallback value for a column.',
          difficulty: 'easy',
          source: 'Lecture 5',
        },
        {
          id: 'db-c4-q10',
          type: 'mcq',
          prompt: 'What is the suitable query to delete the age column from table employee?',
          options: ['DELETE AGE FROM EMPLOYEE;', 'ALTER EMPLOYEE TABLE DROP AGE;', 'ALTER TABLE EMPLOYEE DROP AGE;', 'DROP AGE FROM EMPLOYEE;'],
          answer: 2,
          explanation: 'The correct form is ALTER TABLE EMPLOYEE DROP COLUMN AGE. Among the options, ALTER TABLE EMPLOYEE DROP AGE is the closest correct structure.',
          difficulty: 'medium',
          source: 'Course sheet',
        },
        {
          id: 'db-c4-q11',
          type: 'mcq',
          prompt: 'Which statement adds a new column to an existing table?',
          options: ['ALTER TABLE department ADD dept_description VARCHAR(20);', 'UPDATE TABLE department ADD dept_description;', 'CREATE COLUMN department.dept_description;', 'INSERT INTO department ADD dept_description;'],
          answer: 0,
          explanation: 'ALTER TABLE ... ADD column_name datatype adds a column.',
          difficulty: 'medium',
          source: 'Lecture 5',
        },
        {
          id: 'db-c4-q12',
          type: 'mcq',
          prompt: 'Which statement removes all rows from a table without deleting the table itself?',
          options: ['REMOVE TABLE table_name;', 'DELETE * FROM table_name;', 'DROP TABLE table_name;', 'TRUNCATE TABLE table_name;'],
          answer: 3,
          explanation: 'TRUNCATE TABLE removes all rows quickly and keeps the table structure. DROP removes the table itself.',
          difficulty: 'medium',
          source: 'Course sheet',
        },
        {
          id: 'db-c4-q13',
          type: 'mcq',
          prompt: 'Which statement deletes a table completely?',
          options: ['DROP TABLE table_name;', 'DELETE FROM table_name;', 'REMOVE table_name;', 'ERASE TABLE table_name;'],
          answer: 0,
          explanation: 'DROP TABLE removes the table structure and all its data.',
          difficulty: 'easy',
          source: 'Course sheet',
        },
        {
          id: 'db-c4-q14',
          type: 'mcq',
          prompt: 'What is the purpose of the SQL AS clause?',
          options: ['It defines a search condition', 'It is used with JOIN only', 'It renames a column in the result set or names a derived column', 'It deletes a column'],
          answer: 2,
          explanation: 'AS creates a column alias in the result set or names a derived column.',
          difficulty: 'medium',
          source: 'Course sheet',
        },
        {
          id: 'db-c4-q15',
          type: 'mcq',
          prompt: 'Which of the following is NOT a valid aggregate function?',
          options: ['COUNT', 'COMPUTE', 'SUM', 'MAX'],
          answer: 1,
          explanation: 'Standard aggregate functions are COUNT, SUM, AVG, MIN and MAX. COMPUTE is not one of them.',
          difficulty: 'medium',
          source: 'Course sheet',
        },
        {
          id: 'db-c4-q16',
          type: 'mcq',
          prompt: 'Which SQL function returns the number of rows in a table?',
          options: ['COUNT', 'AVG', 'MAX', 'MIN'],
          answer: 0,
          explanation: 'COUNT returns the number of rows.',
          difficulty: 'easy',
          source: 'Course sheet',
        },
        {
          id: 'db-c4-q17',
          type: 'mcq',
          prompt: 'Which operator compares a value to a specified list of values?',
          options: ['ANY', 'BETWEEN', 'ALL', 'IN'],
          answer: 3,
          explanation: 'IN compares a value to a list, for example JOB IN (\'Sales\', \'Mgr\', \'Clerk\').',
          difficulty: 'easy',
          source: 'Course sheet',
        },
        {
          id: 'db-c4-q18',
          type: 'tf',
          prompt: 'DDL is used to define, change or drop database objects.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'True. DDL covers CREATE, ALTER and DROP.',
          difficulty: 'easy',
          source: 'Lecture 5',
        },
        {
          id: 'db-c4-q19',
          type: 'tf',
          prompt: 'DROP TABLE removes the table structure but keeps its data.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'False. DROP TABLE removes both the structure and all the data.',
          difficulty: 'easy',
          source: 'Lecture 5',
        },
        {
          id: 'db-c4-q20',
          type: 'tf',
          prompt: 'DELETE removes rows but keeps the table structure.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'True. DELETE removes rows; the table definition remains.',
          difficulty: 'easy',
          source: 'Lecture 5',
        },
        {
          id: 'db-c4-q21',
          type: 'tf',
          prompt: 'Aggregate functions return a single value.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'True. COUNT, SUM, AVG, MIN and MAX return one value from a set of rows.',
          difficulty: 'easy',
          source: 'Course sheet',
        },
        {
          id: 'db-c4-q22',
          type: 'tf',
          prompt: 'A PRIMARY KEY can contain null values as long as the rows are unique.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'False. A primary key implies NOT NULL, so it cannot contain nulls.',
          difficulty: 'easy',
          source: 'Lecture 5',
        },
      ],
      flashcards: [
        { id: 'db-c4-f1', front: 'SQL categories', back: 'DDL (define), DML (manipulate data), DCL (control access).' },
        { id: 'db-c4-f2', front: 'DDL commands', back: 'CREATE, ALTER, DROP.' },
        { id: 'db-c4-f3', front: 'DML commands', back: 'SELECT, INSERT, UPDATE, DELETE.' },
        { id: 'db-c4-f4', front: 'DCL commands', back: 'GRANT, REVOKE.' },
        { id: 'db-c4-f5', front: 'PRIMARY KEY', back: 'Uniquely identifies each row; implies NOT NULL + UNIQUE.' },
        { id: 'db-c4-f6', front: 'FOREIGN KEY', back: 'References the primary key of another table.' },
        { id: 'db-c4-f7', front: 'CHECK', back: 'Restricts a column to a condition or list of values.' },
        { id: 'db-c4-f8', front: 'DROP vs DELETE vs TRUNCATE', back: 'DROP = structure + data. DELETE = rows only. TRUNCATE = all rows, structure kept.' },
        { id: 'db-c4-f9', front: 'AS clause', back: 'Renames a column in the result set or names a derived column.' },
        { id: 'db-c4-f10', front: 'Aggregate functions', back: 'COUNT, SUM, AVG, MIN, MAX — each returns a single value.' },
      ],
    },
  ],
  resources: [
    { label: 'Database Introduction Study Guide', file: 'DataBase/Database_Intro_Study_Guide.pdf', kind: 'pdf' },
    { label: 'Lecture 1 + 2 — Introduction', file: 'DataBase/Lectures/DB ( Lec 1 + Lec 2) Introduction.pdf', kind: 'pdf' },
    { label: 'Lecture 3 — ERD', file: 'DataBase/Lectures/DB LEC 3 ERD.pdf', kind: 'pdf' },
    { label: 'Lecture 4 — Mapping', file: 'DataBase/Lectures/DB LEC 4 mapping.pdf', kind: 'pdf' },
    { label: 'Lecture 5 — SQL DDL', file: 'DataBase/Lectures/DB LEC 5 - Physical Model -SQL (DDL).pdf', kind: 'pdf' },
    { label: 'Question Bank (Practice Sheet)', file: 'DataBase/Exams/Database Systems Question Bank (Practice Sheet).pdf', kind: 'pdf' },
  ],
}
