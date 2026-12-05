import type { Subject } from '../types'

export const qaAc: Subject = {
  id: 'qa-ac',
  name: 'Quality Assurance & Control',
  nameAr: 'ضبط وتوكيد الجودة',
  code: 'QA/QC',
  tagline: 'QA vs QC, testing, quality tools, Lean, Six Sigma and TQM.',
  taglineAr: 'الفرق بين QA و QC والاختبارات وأدوات الجودة و Lean و Six Sigma و TQM.',
  description:
    'The complete QA/QC course in exam order: assurance versus control, software testing types, the seven quality tools, statistical sampling, Lean and Six Sigma, and the seven principles of TQM — with a large solved-style question bank.',
  descriptionAr:
    'كورس ضبط وتوكيد الجودة كامل بترتيب الامتحان: الفرق بين QA وQC وأنواع اختبار البرمجيات وأدوات الجودة السبعة والمعاينة الإحصائية وLean وSix Sigma ومبادئ TQM السبعة — مع بنك أسئلة كبير على نمط الامتحان.',
  color: '#5b7c0f',
  soft: '#eef5da',
  icon: 'shield-check',
  status: 'ready',
  chapters: [
    /* ============================================================
       CHAPTER 1 — QA, QC and Software Testing
       ============================================================ */
    {
      id: 'c1',
      number: 1,
      title: 'QA, QC and Software Testing',
      subtitle: 'Definitions, differences, testing types and modern QA practices',
      summary: `
# QA, QC and Software Testing

## 1. Quality: the starting point

**Quality** means meeting or exceeding **customer expectations** and conforming to **requirements**. It is judged by the customer, not only by the producer.

Two ideas are often confused:

| Term | Meaning |
|---|---|
| **Quality assurance (QA)** | **Process-oriented**. Building the system so defects are **prevented**. |
| **Quality control (QC)** | **Product-oriented**. Inspecting and testing the output to **detect** defects. |

- QA is **proactive** — it happens **before** and **during** development.
- QC is **reactive** — it happens **after** work is produced.
- QA asks *"are we doing the right things the right way?"*
- QC asks *"is this specific output correct?"*

> **Memory hook:** QA = **A**void defects (prevention). QC = **C**atch defects (detection).

## 2. Verification vs validation

| Verification | Validation |
|---|---|
| *Are we building the product **right**?* | *Are we building the **right** product?* |
| Checks against **specifications** | Checks against **user needs** |
| Static: reviews, inspections, walkthroughs | Dynamic: actually running the software |
| Done during development | Done at the end / with the user |

A classic summary: **verification = "did we build it right?", validation = "did we build the right thing?"**

## 3. The four QA processes

1. **Test planning** — decide what to test, the scope, the schedule and the resources.
2. **Test design** — write test cases and scenarios that mimic real usage, including edge cases.
3. **Test execution** — run manual and automated tests and record actual behaviour.
4. **Defect tracking** — log, categorise, prioritise and follow each bug until it is retested and closed.

## 4. Why QA matters

- Finds defects **early**, when they are cheap to fix.
- Ensures **compliance** with standards and regulations (for example OWASP Top 10 for security).
- Supports **continuous improvement** of processes.
- Improves **efficiency** by automating repetitive checks.
- Protects **reputation** and **customer satisfaction**.

The **cost of a defect grows** dramatically the later it is found: a requirement bug is cheap to fix, a production bug is extremely expensive.

## 5. Types of software testing

| Type | What it checks |
|---|---|
| **Functional testing** | The product does what it is supposed to do |
| **Performance testing** | Load, stress, concurrency and volume under peak usage |
| **Security testing** | Protection against attacks and data leaks (OWASP Top 10) |
| **Usability testing** | Ease of use, navigation, UI and user experience |
| **Compatibility testing** | Works across operating systems, browsers, devices and screen sizes |
| **Regression testing** | Old features still work after a change |
| **Unit testing** | A single function or module in isolation |
| **Integration testing** | Modules work correctly together |
| **System testing** | The complete system against requirements |
| **Acceptance testing** | The customer agrees the product meets their needs |

**Levels of testing** usually run: **unit → integration → system → acceptance**.

## 6. Black-box vs white-box

- **Black-box testing** — the tester sees only inputs and outputs, not the code. Techniques: equivalence partitioning, boundary value analysis, decision tables.
- **White-box testing** — the tester sees the internal code and structure. Techniques: statement coverage, branch coverage, path testing.
- **Grey-box** — partial knowledge of internals.

## 7. Modern QA practices

- **Shift-left testing** — move QA earlier, into requirements and design, to catch defects sooner.
- **Test automation** — repeatable tests run by tools, essential for CI/CD pipelines.
- **CI/CD** — continuous integration and continuous delivery, with automated tests at every change.
- **AI and machine learning in testing** — generating test cases, predicting risky areas, and self-healing tests.
- **Cloud-based testing environments** — scalable, on-demand test infrastructure.

## 8. QA in agile teams

In agile, QA is **not a separate phase at the end**. The QA engineer:

- joins **requirement refinement** so requirements are testable,
- writes **acceptance criteria** with the team,
- automates **regression** tests,
- works continuously inside the sprint rather than in a final testing stage.

A vague requirement such as "the product must be fast" becomes testable only when it is made measurable: "search results must appear in **less than 1 second**".
`,
      keyTerms: [
        { term: 'Quality', definition: 'Meeting or exceeding customer expectations and conforming to requirements.' },
        { term: 'Quality assurance (QA)', definition: 'Process-oriented, proactive activities that prevent defects from being introduced.' },
        { term: 'Quality control (QC)', definition: 'Product-oriented, reactive activities that detect defects in the output.' },
        { term: 'Verification', definition: 'Checking that the product is built according to its specification (are we building it right?).' },
        { term: 'Validation', definition: 'Checking that the product meets the real user need (are we building the right thing?).' },
        { term: 'Defect', definition: 'A flaw in the product that causes it to deviate from requirements or expectations.' },
        { term: 'Functional testing', definition: 'Testing that the product performs its intended functions correctly.' },
        { term: 'Regression testing', definition: 'Re-running tests to confirm that a change did not break existing features.' },
        { term: 'Black-box testing', definition: 'Testing based only on inputs and outputs, without knowledge of the internal code.' },
        { term: 'White-box testing', definition: 'Testing based on knowledge of the internal code and structure.' },
        { term: 'Shift-left testing', definition: 'Moving QA activities earlier in the development lifecycle to catch defects sooner.' },
      ],
      formulas: [
        { label: 'QA focus', expr: 'prevention (process)' },
        { label: 'QC focus', expr: 'detection (product)' },
        { label: 'Verification', expr: 'Are we building the product right?' },
        { label: 'Validation', expr: 'Are we building the right product?' },
        { label: 'Testing levels', expr: 'unit → integration → system → acceptance' },
      ],
      hintsAr: [
        { title: 'QA ولا QC؟', body: 'لو الكلام عن عملية أو منع العيوب من الأساس → QA. لو الكلام عن فحص منتج أو اكتشاف عيب موجود → QC. QA استباقي (proactive)، و QC تفاعلي (reactive).' },
        { title: 'Verification و Validation', body: 'Verification = بنعمل الحاجة صح حسب المواصفات (Are we building it right?). Validation = بنعمل الحاجة الصح اللي المستخدم محتاجها (Are we building the right thing?).' },
        { title: 'أنواع الاختبار', body: 'Functional = الوظائف، Performance = الحمل والضغط، Security = الأمان، Usability = سهولة الاستخدام، Compatibility = التوافق مع الأجهزة والمتصفحات. و regression = نتأكد إن التعديل ما كسرش حاجة قديمة.' },
      ],
      questions: [
        {
          id: 'qa-c1-q1',
          type: 'mcq',
          prompt: 'Quality assurance (QA) is best described as:',
          options: [
            'Inspecting the final product for defects',
            'A process-oriented approach that prevents defects',
            'Testing only after release',
            'A financial audit of the project',
          ],
          answer: 1,
          explanation: 'QA focuses on improving the process so that defects are prevented, rather than detecting them at the end.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c1-q2',
          type: 'mcq',
          prompt: 'Which activity is an example of quality control (QC)?',
          options: [
            'Writing a test plan before development',
            'Reviewing requirements with the customer',
            'Executing test cases on a finished build',
            'Defining the development process',
          ],
          answer: 2,
          explanation: 'QC is product-oriented and reactive: it inspects the actual output, such as running tests on a build.',
          difficulty: 'medium',
          source: 'Chapter 1',
          hintAr: 'QC = اكتشاف العيوب في المنتج نفسه. تشغيل test cases على build جاهز هو مثال مباشر على QC.',
        },
        {
          id: 'qa-c1-q3',
          type: 'mcq',
          prompt: 'Verification asks:',
          options: [
            'Are we building the right product?',
            'Are we building the product right?',
            'Is the product profitable?',
            'Is the product fast enough?',
          ],
          answer: 1,
          explanation: 'Verification checks conformance to the specification — building the product right. Validation checks the real user need.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c1-q4',
          type: 'mcq',
          prompt: 'Which of these is a static QA activity?',
          options: [
            'Load testing',
            'Code review and inspection',
            'Running unit tests',
            'Stress testing the server',
          ],
          answer: 1,
          explanation: 'Reviews and inspections examine artefacts without executing the code, so they are static verification activities.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c1-q5',
          type: 'mcq',
          prompt: 'Which testing type checks that the system works across different browsers and devices?',
          options: ['Functional testing', 'Compatibility testing', 'Security testing', 'Regression testing'],
          answer: 1,
          explanation: 'Compatibility testing verifies operation across operating systems, browsers, devices and screen sizes.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c1-q6',
          type: 'mcq',
          prompt: 'Performance testing mainly evaluates:',
          options: [
            'Whether the code follows naming conventions',
            'Behaviour under load, stress, concurrency and volume',
            'Whether the UI looks attractive',
            'The number of comments in the code',
          ],
          answer: 1,
          explanation: 'Performance testing measures responsiveness and stability under peak and stress conditions.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c1-q7',
          type: 'mcq',
          prompt: 'Security testing of a web application is commonly guided by:',
          options: ['PDCA', 'OWASP Top 10', 'DMAIC', 'Pareto analysis'],
          answer: 1,
          explanation: 'The OWASP Top 10 lists the most critical web application security risks and is a standard checklist for security testing.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c1-q8',
          type: 'mcq',
          prompt: 'Which is the correct order of testing levels?',
          options: [
            'System → unit → integration → acceptance',
            'Unit → integration → system → acceptance',
            'Integration → unit → acceptance → system',
            'Acceptance → system → integration → unit',
          ],
          answer: 1,
          explanation: 'Testing moves from the smallest unit, through integration and the whole system, to customer acceptance.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c1-q9',
          type: 'mcq',
          prompt: 'Regression testing is performed to:',
          options: [
            'Test a brand-new feature for the first time',
            'Confirm that changes did not break existing functionality',
            'Measure the speed of the database',
            'Check the security of the network',
          ],
          answer: 1,
          explanation: 'Regression tests re-check old behaviour after a change, guarding against unintended side effects.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c1-q10',
          type: 'mcq',
          prompt: 'A tester who examines only inputs and outputs, without seeing the code, is doing:',
          options: ['White-box testing', 'Black-box testing', 'Grey-box testing', 'Static analysis'],
          answer: 1,
          explanation: 'Black-box testing ignores internal structure and judges behaviour from inputs and outputs.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c1-q11',
          type: 'mcq',
          prompt: 'Boundary value analysis is a technique used in:',
          options: [
            'Black-box testing',
            'White-box testing',
            'Code compilation',
            'Deployment',
          ],
          answer: 0,
          explanation: 'Boundary value analysis derives test cases from the edges of input ranges, a black-box design technique.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c1-q12',
          type: 'mcq',
          prompt: 'Shift-left testing means:',
          options: [
            'Moving tests to the end of the project',
            'Integrating QA activities earlier in the lifecycle',
            'Testing only on the left side of the screen',
            'Outsourcing testing to another team',
          ],
          answer: 1,
          explanation: 'Shift-left brings testing into requirements and design so defects are caught earlier and cheaper.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c1-q13',
          type: 'mcq',
          prompt: 'Which requirement is properly testable?',
          options: [
            'The app must be fast and snappy',
            'The app must be user-friendly',
            'Search results must appear in less than 1 second',
            'The app must look modern',
          ],
          answer: 2,
          explanation: 'A measurable threshold makes the requirement objectively testable; "fast" and "modern" are subjective.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c1-q14',
          type: 'mcq',
          prompt: 'The main benefit of finding defects early is:',
          options: [
            'The defects become harder to fix',
            'The cost of fixing them is much lower',
            'Testing can be skipped later',
            'The team needs fewer developers',
          ],
          answer: 1,
          explanation: 'Defect cost rises sharply with each later phase, so early detection saves money and rework.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c1-q15',
          type: 'tf',
          prompt: 'QA and QC are the same activity with different names.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'QA is process-oriented prevention; QC is product-oriented detection. They are complementary but different.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c1-q16',
          type: 'tf',
          prompt: 'Validation confirms that the product meets the real needs of the user.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Validation asks whether we built the right product for the user, as opposed to merely following the spec.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c1-q17',
          type: 'tf',
          prompt: 'In agile teams, QA only starts after all development is finished.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Agile QA is continuous: QA joins refinement, writes acceptance criteria and automates tests throughout the sprint.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
      ],
      flashcards: [
        { id: 'qa-c1-f1', front: 'QA vs QC?', back: 'QA = process-oriented prevention. QC = product-oriented detection.' },
        { id: 'qa-c1-f2', front: 'Verification vs validation?', back: 'Verification: building the product right (against spec). Validation: building the right product (for the user).' },
        { id: 'qa-c1-f3', front: 'Four QA processes?', back: 'Test planning, test design, test execution, defect tracking.' },
        { id: 'qa-c1-f4', front: 'Order of testing levels?', back: 'Unit → integration → system → acceptance.' },
        { id: 'qa-c1-f5', front: 'Black-box vs white-box?', back: 'Black-box: inputs/outputs only. White-box: uses knowledge of internal code.' },
        { id: 'qa-c1-f6', front: 'What is regression testing?', back: 'Re-running tests after a change to ensure existing features still work.' },
        { id: 'qa-c1-f7', front: 'What is shift-left testing?', back: 'Moving QA earlier into requirements and design to catch defects sooner.' },
        { id: 'qa-c1-f8', front: 'Which standard guides web security testing?', back: 'OWASP Top 10.' },
        { id: 'qa-c1-f9', front: 'Why is early defect detection important?', back: 'The cost of fixing a defect grows sharply the later it is found.' },
      ],
    },

    /* ============================================================
       CHAPTER 2 — Quality Tools and Statistical Process Control
       ============================================================ */
    {
      id: 'c2',
      number: 2,
      title: 'Quality Tools and Statistical Process Control',
      subtitle: 'The seven QC tools, Pareto, Ishikawa, control charts and sampling',
      summary: `
# Quality Tools and Statistical Process Control

## 1. The seven basic quality tools

These are the classic problem-solving tools used in QC and continuous improvement:

| Tool | Purpose |
|---|---|
| **Check sheet** | Structured form for collecting data consistently |
| **Histogram** | Shows the distribution of a data set |
| **Pareto chart** | Prioritises problems by frequency or impact (80/20 rule) |
| **Cause-and-effect (Fishbone / Ishikawa) diagram** | Finds the **root cause** of a problem |
| **Scatter diagram** | Shows the relationship between two variables |
| **Control chart** | Monitors whether a process is stable over time |
| **Flow chart** | Maps the steps of a process |

### Pareto analysis

- Based on the **80/20 rule**: roughly **80% of problems come from 20% of causes**.
- Bars are sorted from **largest to smallest**, with a cumulative percentage line.
- Use it to decide **which problem to attack first**.

### Cause-and-effect (Ishikawa) diagram

- Also called a **fishbone diagram** because of its shape.
- The effect (problem) is the head; the causes are the bones.
- Causes are often grouped into the **6 Ms**: Man, Machine, Material, Method, Measurement, Mother Nature (environment).
- Use it for **root-cause analysis**, not for prioritising.

> **Exam shortcut:** *root cause* → **Fishbone/Ishikawa**. *Prioritise problems* → **Pareto**.

### Control charts

A control chart plots a process measure over time with three lines:

- **UCL** — upper control limit
- **CL** — centre line (the process mean)
- **LCL** — lower control limit

A process is **in statistical control** when all points lie inside the limits and show no non-random pattern. Points outside the limits, or trends and runs, signal **special-cause variation**.

Two kinds of variation:

- **Common-cause variation** — normal, inherent randomness of the process. Reduce it by changing the process itself.
- **Special-cause variation** — an assignable, unusual event. Find and eliminate the cause.

## 2. Quality cost categories

| Cost | Meaning | Example |
|---|---|---|
| **Prevention cost** | Avoid defects before they happen | Training, quality planning |
| **Appraisal cost** | Detect defects | Inspection, testing |
| **Internal failure cost** | Defects found **before** delivery | Rework, scrap |
| **External failure cost** | Defects found **after** delivery | Warranty, recalls, lost customers |

**External failure is the most expensive** category. The goal is to spend more on prevention and appraisal to reduce failure costs.

## 3. Statistical sampling and inspection

Inspecting every unit (100% inspection) is often impossible or too costly, so we **sample**.

- **Population** — the whole set of units.
- **Sample** — a subset used to make inferences about the population.
- **Sampling plan** — defines the sample size and the acceptance/rejection criteria.
- **Acceptance sampling** — decide whether to accept a **lot** based on a sample.
- **AQL (Acceptable Quality Level)** — the defect level considered acceptable.
- **LTPD (Lot Tolerance Percent Defective)** — the defect level considered unacceptable.
- **Producer's risk (α)** — rejecting a good lot.
- **Consumer's risk (β)** — accepting a bad lot.

Sampling always carries risk; the plan balances the cost of inspection against the risk of accepting bad quality.

## 4. Process capability

**Cp** and **Cpk** measure whether a process can meet its specification limits.

    Cp  = (USL − LSL) / (6σ)
    Cpk = min(USL − μ, μ − LSL) / (3σ)

- **USL / LSL** — upper and lower specification limits.
- **σ** — process standard deviation.
- **Cp** measures potential capability (spread only).
- **Cpk** measures actual capability, accounting for **centring**.
- Cpk ≥ 1.33 is commonly required; Six Sigma corresponds to about **2 defects per billion** (Cpk = 2 in the short term), or **3.4 DPMO** in the long term.

## 5. Reading a histogram

- **Normal distribution** — bell-shaped and symmetric; mean = median = mode.
- **Skewed** — a long tail on one side.
- **Bimodal** — two peaks, suggesting two mixed populations.
- **Shifted** — the whole distribution is off-centre relative to the target.

## 6. Choosing the right tool

| Question | Tool |
|---|---|
| What are the most frequent problems? | Pareto chart |
| Why did this problem happen? | Fishbone diagram |
| Is the process stable over time? | Control chart |
| What is the shape of the data? | Histogram |
| Are two variables related? | Scatter diagram |
| How does the process flow? | Flow chart |
| How do I collect consistent data? | Check sheet |
`,
      keyTerms: [
        { term: 'Pareto chart', definition: 'A bar chart sorted by frequency with a cumulative line, based on the 80/20 rule.' },
        { term: 'Fishbone diagram', definition: 'A cause-and-effect diagram (Ishikawa) used to identify the root causes of a problem.' },
        { term: 'Control chart', definition: 'A time-series chart with upper and lower control limits used to monitor process stability.' },
        { term: 'Common-cause variation', definition: 'Normal inherent variation of a stable process.' },
        { term: 'Special-cause variation', definition: 'Unusual, assignable variation that signals an out-of-control process.' },
        { term: 'UCL / LCL', definition: 'Upper and lower control limits on a control chart.' },
        { term: 'Prevention cost', definition: 'Cost of activities that stop defects from occurring, such as training and planning.' },
        { term: 'Appraisal cost', definition: 'Cost of inspection and testing to detect defects.' },
        { term: 'Internal failure cost', definition: 'Cost of defects found before delivery, such as rework and scrap.' },
        { term: 'External failure cost', definition: 'Cost of defects found after delivery, such as warranty and recalls; the most expensive category.' },
        { term: 'Acceptance sampling', definition: 'Deciding whether to accept a lot based on inspecting a sample.' },
        { term: 'AQL', definition: 'Acceptable Quality Level — the defect level considered acceptable in a sampling plan.' },
        { term: 'Cp / Cpk', definition: 'Process capability indices comparing specification width with process spread.' },
      ],
      formulas: [
        { label: 'Pareto rule', expr: '80% of problems from 20% of causes' },
        { label: 'Cp', expr: '(USL − LSL) / 6σ' },
        { label: 'Cpk', expr: 'min(USL − μ, μ − LSL) / 3σ' },
        { label: 'Six Sigma level', expr: '3.4 defects per million opportunities (DPMO)' },
        { label: 'Capability target', expr: 'Cpk ≥ 1.33' },
      ],
      hintsAr: [
        { title: 'اختار الأداة الصح', body: 'سبب جذري (root cause) → Fishbone/Ishikawa. ترتيب أولويات (prioritise) → Pareto. متابعة استقرار العملية عبر الزمن → Control chart. شكل توزيع البيانات → Histogram. علاقة بين متغيرين → Scatter.' },
        { title: 'أنواع التكاليف', body: 'Prevention و Appraisal بيقللوا العيوب. Internal failure بيظهر قبل التسليم (rework/scrap). External failure بعد التسليم (warranty/recall) وهو أغلى نوع. عشان كده الاستثمار في Prevention أوفر.' },
        { title: 'Cp و Cpk', body: 'Cp بيقيس الاتساع بس (spread)، لكن Cpk بياخد التمركز (centring) في الحسبان. لو العملية متزحزحة عن الهدف، Cpk بيبقى أقل من Cp. والقيمة المقبولة عادةً Cpk ≥ 1.33.' },
      ],
      questions: [
        {
          id: 'qa-c2-q1',
          type: 'mcq',
          prompt: 'Which tool is used to identify the root cause of a problem?',
          options: ['Control chart', 'Fishbone (Ishikawa) diagram', 'Pareto chart', 'Scatter diagram'],
          answer: 1,
          explanation: 'The fishbone diagram organises possible causes around the effect, supporting root-cause analysis.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c2-q2',
          type: 'mcq',
          prompt: 'Which tool prioritises problems based on their frequency or impact?',
          options: ['Histogram', 'Pareto analysis', 'Flow chart', 'Check sheet'],
          answer: 1,
          explanation: 'Pareto analysis sorts causes from largest to smallest and applies the 80/20 rule to decide what to fix first.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c2-q3',
          type: 'mcq',
          prompt: 'The Pareto principle states that roughly:',
          options: [
            '20% of problems come from 80% of causes',
            '80% of problems come from 20% of causes',
            'All problems have equal weight',
            '50% of defects are unavoidable',
          ],
          answer: 1,
          explanation: 'A small number of causes (about 20%) produce most of the problems (about 80%).',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c2-q4',
          type: 'mcq',
          prompt: 'A control chart is used to:',
          options: [
            'Show the relationship between two variables',
            'Monitor whether a process is stable over time',
            'List all possible causes of a defect',
            'Collect data on a form',
          ],
          answer: 1,
          explanation: 'Control charts plot measurements over time against control limits to detect instability.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c2-q5',
          type: 'mcq',
          prompt: 'A point outside the control limits indicates:',
          options: [
            'The process is perfectly stable',
            'Special-cause variation',
            'The chart is drawn incorrectly',
            'Common-cause variation only',
          ],
          answer: 1,
          explanation: 'A point beyond the limits is unlikely under normal variation, so it signals an assignable special cause.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c2-q6',
          type: 'mcq',
          prompt: 'Common-cause variation is:',
          options: [
            'Caused by a specific assignable event',
            'The normal inherent randomness of a stable process',
            'Always a sign of a broken machine',
            'Eliminated by a single inspection',
          ],
          answer: 1,
          explanation: 'Common causes are built into the process; reducing them requires changing the process itself.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c2-q7',
          type: 'mcq',
          prompt: 'Which cost category is usually the most expensive?',
          options: ['Prevention', 'Appraisal', 'Internal failure', 'External failure'],
          answer: 3,
          explanation: 'Defects discovered after delivery damage customers, reputation and warranty budgets, making external failure the costliest.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c2-q8',
          type: 'mcq',
          prompt: 'Training employees on quality methods is an example of:',
          options: ['Prevention cost', 'Appraisal cost', 'Internal failure cost', 'External failure cost'],
          answer: 0,
          explanation: 'Training prevents defects from occurring, so it belongs to prevention costs.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c2-q9',
          type: 'mcq',
          prompt: 'Rework of defective units before shipment is a:',
          options: ['Prevention cost', 'Appraisal cost', 'Internal failure cost', 'External failure cost'],
          answer: 2,
          explanation: 'The defect is found internally, before delivery, so the cost is an internal failure cost.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c2-q10',
          type: 'mcq',
          prompt: 'A histogram is used to show:',
          options: [
            'The distribution of a data set',
            'The root cause of a problem',
            'The order of process steps',
            'The relationship between two variables',
          ],
          answer: 0,
          explanation: 'A histogram groups data into bins to reveal shape, centre and spread.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c2-q11',
          type: 'mcq',
          prompt: 'A scatter diagram is used to:',
          options: [
            'Show the relationship between two variables',
            'Prioritise problems',
            'Monitor control limits',
            'List the causes of a defect',
          ],
          answer: 0,
          explanation: 'Scatter plots reveal correlation or patterns between two measured variables.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c2-q12',
          type: 'mcq',
          prompt: 'In acceptance sampling, the consumer’s risk is:',
          options: [
            'Rejecting a good lot',
            'Accepting a bad lot',
            'Inspecting every unit',
            'Reducing the sample size',
          ],
          answer: 1,
          explanation: 'Consumer’s risk (β) is the probability of accepting a lot whose quality is actually unacceptable.',
          difficulty: 'hard',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c2-q13',
          type: 'mcq',
          prompt: 'A process has USL = 20, LSL = 10, σ = 1 and mean μ = 15. What is Cpk?',
          options: ['1.00', '1.33', '1.67', '2.00'],
          answer: 2,
          explanation: 'min(20 − 15, 15 − 10) / (3 × 1) = min(5, 5) / 3 = 1.67.',
          difficulty: 'hard',
          source: 'Chapter 1',
          hintAr: 'Cpk = min(USL − μ, μ − LSL) / 3σ. هنا الفرقين = 5، و 3σ = 3، يبقى Cpk = 5/3 = 1.67.',
        },
        {
          id: 'qa-c2-q14',
          type: 'mcq',
          prompt: 'Cpk differs from Cp because Cpk:',
          options: [
            'Ignores the specification limits',
            'Accounts for how well the process is centred',
            'Is always larger than Cp',
            'Uses only the sample size',
          ],
          answer: 1,
          explanation: 'Cp measures potential spread; Cpk penalises a process whose mean is off-centre.',
          difficulty: 'hard',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c2-q15',
          type: 'tf',
          prompt: 'A fishbone diagram is also called an Ishikawa diagram.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Both names refer to the cause-and-effect diagram shaped like a fish skeleton.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c2-q16',
          type: 'tf',
          prompt: '100% inspection is always the most economical way to control quality.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Full inspection is often too costly or impossible, especially for destructive tests, so sampling plans are used.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'qa-c2-q17',
          type: 'tf',
          prompt: 'External failure costs are incurred after the product reaches the customer.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Warranty claims, returns and recalls are external failure costs because they occur after delivery.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
      ],
      flashcards: [
        { id: 'qa-c2-f1', front: 'Root cause tool?', back: 'Fishbone / Ishikawa (cause-and-effect) diagram.' },
        { id: 'qa-c2-f2', front: 'Prioritisation tool?', back: 'Pareto chart, based on the 80/20 rule.' },
        { id: 'qa-c2-f3', front: 'Process stability tool?', back: 'Control chart with UCL, CL and LCL.' },
        { id: 'qa-c2-f4', front: 'Common vs special cause?', back: 'Common = normal inherent variation. Special = unusual assignable event.' },
        { id: 'qa-c2-f5', front: 'Four cost-of-quality categories?', back: 'Prevention, appraisal, internal failure, external failure.' },
        { id: 'qa-c2-f6', front: 'Most expensive quality cost?', back: 'External failure — defects found after delivery.' },
        { id: 'qa-c2-f7', front: 'What is AQL?', back: 'Acceptable Quality Level — the defect level considered acceptable in a sampling plan.' },
        { id: 'qa-c2-f8', front: 'Cp formula?', back: '(USL − LSL) / 6σ.' },
        { id: 'qa-c2-f9', front: 'Cpk formula?', back: 'min(USL − μ, μ − LSL) / 3σ.' },
        { id: 'qa-c2-f10', front: 'Six Sigma defect level?', back: '3.4 defects per million opportunities (DPMO).' },
      ],
    },

    /* ============================================================
       CHAPTER 3 — Lean, Six Sigma and Continuous Improvement
       ============================================================ */
    {
      id: 'c3',
      number: 3,
      title: 'Lean, Six Sigma and Continuous Improvement',
      subtitle: 'Waste, 5S, kaizen, DMAIC, belts and the Y = f(x) model',
      summary: `
# Lean, Six Sigma and Continuous Improvement

## 1. Lean thinking

**Lean** is a philosophy that maximises **customer value** by eliminating **waste** (Japanese: *muda*).

The **eight wastes** are often remembered as **DOWNTIME**:

| Letter | Waste |
|---|---|
| **D** | Defects |
| **O** | Overproduction |
| **W** | Waiting |
| **N** | Non-utilised talent |
| **T** | Transportation |
| **I** | Inventory |
| **M** | Motion |
| **E** | Extra processing |

Lean tools:

- **Value Stream Mapping (VSM)** — map the flow of value and mark the steps that add no value.
- **5S** — Sort, Set in order, Shine, Standardise, Sustain; a workplace organisation method.
- **Kanban** — visual pull system that limits work in progress.
- **Just-in-Time (JIT)** — produce only what is needed, when it is needed.
- **Poka-yoke** — mistake-proofing so errors cannot happen.
- **Kaizen** — continuous improvement through **small, incremental** changes made by everyone.

## 2. Six Sigma

**Six Sigma** is a **data-driven** methodology that reduces **variation** and defects.

- Goal: **3.4 defects per million opportunities (DPMO)** — 99.99966% correct.
- Core model: **Y = f(x)** — the output Y is a function of the input/process variables x.
- It is **project-oriented** and **defect-centric**, with a defined hierarchy of **belts**.

### DMAIC — improving an existing process

| Phase | Meaning | Key activity |
|---|---|---|
| **D** | Define | Define the problem, goal and customer requirements |
| **M** | Measure | Measure current performance and collect data |
| **A** | Analyse | Find the root causes of variation |
| **I** | Improve | Implement and verify the solution |
| **C** | Control | Standardise and monitor so gains are sustained |

### DMADV — designing a new process (DFSS)

**D**efine, **M**easure, **A**nalyse, **D**esign, **V**erify. Used when a process does not exist yet or cannot be fixed (Design for Six Sigma).

### Six Sigma belts

- **White belt** — awareness.
- **Yellow belt** — supports projects and basic tools.
- **Green belt** — leads small projects part-time.
- **Black belt** — leads complex projects full-time and mentors green belts.
- **Master black belt** — owns the strategy and trains belts.

## 3. Lean vs Six Sigma vs TQM

| Dimension | Lean | Six Sigma | TQM |
|---|---|---|---|
| **Core focus** | Remove waste | Reduce variation and defects | Build a quality culture |
| **Goal** | Fast, smooth flow | 3.4 DPMO, statistical stability | Continuous improvement everywhere |
| **Method** | VSM, 5S, Kanban | DMAIC, DMADV, statistics | PDCA, quality circles |
| **Employee role** | Operational teams remove waste | Defined belt hierarchy | Full empowerment of everyone |
| **Nature** | Flow and process level | Project-based, financially targeted | Organisation-wide cultural change |

**Lean Six Sigma** combines both: Lean removes waste and speeds up flow, Six Sigma reduces variation and defects.

## 4. Continuous improvement and PDCA

The **PDCA** cycle (Deming cycle) is the engine of continuous improvement:

1. **Plan** — identify the problem and plan the change.
2. **Do** — implement the change on a small scale.
3. **Check** — measure the results against the plan.
4. **Act** — standardise what worked, or adjust and repeat.

**Kaizen** is the cultural side of the same idea: everyone, every day, making small improvements.

## 5. Benchmarking

**Benchmarking** compares an organisation’s processes and performance with **competitors or industry leaders** to find gaps and adopt best practice.

Types: internal, competitive, functional and generic.

## 6. Common exam traps

- Kaizen is **continuous, small, incremental** — not a one-time big change.
- Benchmarking compares with **the best**, not with your own past.
- DMAIC is for **improving** an existing process; DMADV is for **designing** a new one.
- Six Sigma's target is **3.4 DPMO**, not zero defects literally.
- Lean removes **waste**; Six Sigma removes **variation**.
`,
      keyTerms: [
        { term: 'Lean', definition: 'A philosophy that maximises customer value by eliminating waste.' },
        { term: 'Muda', definition: 'The Japanese term for waste; Lean targets the eight wastes.' },
        { term: 'Value stream mapping', definition: 'A Lean tool that maps the flow of value and identifies non-value-adding steps.' },
        { term: '5S', definition: 'Workplace organisation: Sort, Set in order, Shine, Standardise, Sustain.' },
        { term: 'Kanban', definition: 'A visual pull system that limits work in progress.' },
        { term: 'Poka-yoke', definition: 'Mistake-proofing a process so errors cannot occur.' },
        { term: 'Kaizen', definition: 'Continuous improvement through small, incremental changes by everyone.' },
        { term: 'Six Sigma', definition: 'A data-driven methodology that reduces variation and defects, targeting 3.4 DPMO.' },
        { term: 'DMAIC', definition: 'Define, Measure, Analyse, Improve, Control — the Six Sigma method for existing processes.' },
        { term: 'DMADV', definition: 'Define, Measure, Analyse, Design, Verify — Design for Six Sigma for new processes.' },
        { term: 'DPMO', definition: 'Defects Per Million Opportunities; Six Sigma targets 3.4.' },
        { term: 'Y = f(x)', definition: 'Six Sigma model: output quality Y is a function of process variables x.' },
        { term: 'Benchmarking', definition: 'Comparing performance and processes with competitors or industry leaders.' },
        { term: 'PDCA', definition: 'Plan-Do-Check-Act, the Deming cycle of continuous improvement.' },
      ],
      formulas: [
        { label: 'Six Sigma target', expr: '3.4 DPMO' },
        { label: 'Six Sigma model', expr: 'Y = f(x)' },
        { label: 'DMAIC', expr: 'Define, Measure, Analyse, Improve, Control' },
        { label: 'DMADV', expr: 'Define, Measure, Analyse, Design, Verify' },
        { label: 'PDCA', expr: 'Plan, Do, Check, Act' },
        { label: '5S', expr: 'Sort, Set in order, Shine, Standardise, Sustain' },
      ],
      hintsAr: [
        { title: 'Lean ولا Six Sigma؟', body: 'Lean = إزالة الهدر (waste) وتحسين التدفق. Six Sigma = تقليل التباين (variation) والعيوب بالبيانات. Lean Six Sigma بيجمع الاتنين.' },
        { title: 'DMAIC ولا DMADV؟', body: 'DMAIC لتحسين عملية موجودة (Improve). DMADV لتصميم عملية جديدة من الأول (Design). لو العملية مش موجودة أو فشلت كل المحاولات، استخدم DMADV.' },
        { title: 'Kaizen و Benchmarking', body: 'Kaizen = تحسينات صغيرة مستمرة من كل الموظفين. Benchmarking = مقارنة نفسك بأفضل المنافسين أو رواد الصناعة عشان تعرف الفجوة وتقلد أفضل الممارسات.' },
      ],
      questions: [
        {
          id: 'qa-c3-q1',
          type: 'mcq',
          prompt: 'Lean manufacturing primarily focuses on:',
          options: [
            'Reducing variation with statistics',
            'Eliminating waste and maximising value',
            'Increasing inventory levels',
            'Hiring more inspectors',
          ],
          answer: 1,
          explanation: 'Lean targets waste (muda) and aims to deliver value with the smoothest possible flow.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'qa-c3-q2',
          type: 'mcq',
          prompt: 'Which of the following is NOT one of the eight wastes of Lean?',
          options: ['Overproduction', 'Waiting', 'Inventory', 'Benchmarking'],
          answer: 3,
          explanation: 'Benchmarking is an improvement technique, not a waste. The wastes include defects, overproduction, waiting, inventory, motion, transportation and extra processing.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'qa-c3-q3',
          type: 'mcq',
          prompt: 'Value stream mapping is used to:',
          options: [
            'Map the flow of value and identify non-value-adding steps',
            'Calculate the process capability index',
            'Design a control chart',
            'Train black belts',
          ],
          answer: 0,
          explanation: 'VSM visualises the process so waste and delays can be located and removed.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'qa-c3-q4',
          type: 'mcq',
          prompt: 'The 5S methodology includes all of the following EXCEPT:',
          options: ['Sort', 'Shine', 'Standardise', 'Simulate'],
          answer: 3,
          explanation: 'The 5S are Sort, Set in order, Shine, Standardise and Sustain. "Simulate" is not part of it.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'qa-c3-q5',
          type: 'mcq',
          prompt: 'Kaizen refers to:',
          options: [
            'A one-time major process redesign',
            'Continuous improvement through small incremental changes',
            'A system of employee rewards',
            'Reducing the number of employees',
          ],
          answer: 1,
          explanation: 'Kaizen is the philosophy of continuous, small improvements made by everyone.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'qa-c3-q6',
          type: 'mcq',
          prompt: 'Six Sigma aims for a defect rate of:',
          options: ['3.4 per thousand', '3.4 per million opportunities', '3.4 per billion', 'Zero defects always'],
          answer: 1,
          explanation: 'Six Sigma targets 3.4 defects per million opportunities, which is 99.99966% correct.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'qa-c3-q7',
          type: 'mcq',
          prompt: 'In the Six Sigma model Y = f(x), Y represents:',
          options: [
            'The input variables',
            'The output or response quality characteristic',
            'The number of defects',
            'The sample size',
          ],
          answer: 1,
          explanation: 'Y is the output quality characteristic, and x are the process inputs that determine it.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'qa-c3-q8',
          type: 'mcq',
          prompt: 'DMAIC stands for:',
          options: [
            'Define, Measure, Analyse, Improve, Control',
            'Design, Measure, Apply, Inspect, Correct',
            'Define, Manage, Analyse, Implement, Check',
            'Detect, Measure, Adjust, Improve, Confirm',
          ],
          answer: 0,
          explanation: 'DMAIC is the Six Sigma roadmap for improving an existing process.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'qa-c3-q9',
          type: 'mcq',
          prompt: 'Which phase of DMAIC identifies the root causes of variation?',
          options: ['Define', 'Measure', 'Analyse', 'Control'],
          answer: 2,
          explanation: 'The Analyse phase uses data and tools such as fishbone and hypothesis tests to find root causes.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'qa-c3-q10',
          type: 'mcq',
          prompt: 'DMADV is used when:',
          options: [
            'An existing process needs small improvements',
            'A new process or product must be designed',
            'The company wants to reduce inventory',
            'A control chart is out of limits',
          ],
          answer: 1,
          explanation: 'DMADV (Design for Six Sigma) is for designing a new process or product that does not yet exist.',
          difficulty: 'medium',
          source: 'Chapter 2',
          hintAr: 'DMAIC = Improve عملية موجودة. DMADV = Design عملية جديدة. لو مفيش عملية أصلًا أو فشلت كل محاولات الإصلاح، يبقى DMADV.',
        },
        {
          id: 'qa-c3-q11',
          type: 'mcq',
          prompt: 'Which Six Sigma belt leads complex projects full-time and mentors green belts?',
          options: ['White belt', 'Yellow belt', 'Green belt', 'Black belt'],
          answer: 3,
          explanation: 'Black belts lead complex, full-time projects and coach green belts; master black belts own strategy.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'qa-c3-q12',
          type: 'mcq',
          prompt: 'Benchmarking compares an organisation with:',
          options: [
            'Its own past performance only',
            'Competitors or industry leaders',
            'Its suppliers’ prices only',
            'The lowest quality standard available',
          ],
          answer: 1,
          explanation: 'Benchmarking measures against the best external references to identify gaps and adopt best practice.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'qa-c3-q13',
          type: 'mcq',
          prompt: 'The PDCA cycle was popularised by:',
          options: ['Joseph Juran', 'W. Edwards Deming', 'Philip Crosby', 'Alan Robinson'],
          answer: 1,
          explanation: 'PDCA is known as the Deming cycle, although Shewhart originally described it.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'qa-c3-q14',
          type: 'mcq',
          prompt: 'Which statement best contrasts Lean and Six Sigma?',
          options: [
            'Lean reduces variation; Six Sigma removes waste',
            'Lean removes waste; Six Sigma reduces variation and defects',
            'Both are only about employee training',
            'Lean is statistical; Six Sigma is cultural',
          ],
          answer: 1,
          explanation: 'Lean targets waste and flow; Six Sigma targets variation and defects using data and statistics.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'qa-c3-q15',
          type: 'mcq',
          prompt: 'Poka-yoke means:',
          options: [
            'Continuous improvement',
            'Mistake-proofing so errors cannot occur',
            'Statistical sampling',
            'Visual management',
          ],
          answer: 1,
          explanation: 'Poka-yoke designs processes or devices so that mistakes are prevented or immediately detected.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'qa-c3-q16',
          type: 'tf',
          prompt: 'Kaizen is a one-time improvement project.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Kaizen is continuous and incremental, not a single one-off project.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'qa-c3-q17',
          type: 'tf',
          prompt: 'The Control phase of DMAIC is meant to sustain the gains achieved.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Control standardises the new process and monitors it so improvements do not fade away.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'qa-c3-q18',
          type: 'tf',
          prompt: 'Lean Six Sigma combines waste elimination with variation reduction.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Lean Six Sigma merges Lean speed and waste removal with Six Sigma statistical defect reduction.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
      ],
      flashcards: [
        { id: 'qa-c3-f1', front: 'Lean vs Six Sigma?', back: 'Lean removes waste; Six Sigma reduces variation and defects.' },
        { id: 'qa-c3-f2', front: 'What is muda?', back: 'Waste — the target of Lean. The eight wastes are remembered as DOWNTIME.' },
        { id: 'qa-c3-f3', front: 'What is 5S?', back: 'Sort, Set in order, Shine, Standardise, Sustain.' },
        { id: 'qa-c3-f4', front: 'What is Kaizen?', back: 'Continuous improvement through small incremental changes by everyone.' },
        { id: 'qa-c3-f5', front: 'Six Sigma target?', back: '3.4 defects per million opportunities (DPMO).' },
        { id: 'qa-c3-f6', front: 'DMAIC phases?', back: 'Define, Measure, Analyse, Improve, Control.' },
        { id: 'qa-c3-f7', front: 'DMADV phases?', back: 'Define, Measure, Analyse, Design, Verify — for new processes.' },
        { id: 'qa-c3-f8', front: 'Six Sigma belts?', back: 'White, Yellow, Green, Black, Master Black.' },
        { id: 'qa-c3-f9', front: 'What is benchmarking?', back: 'Comparing processes and performance with competitors or industry leaders.' },
        { id: 'qa-c3-f10', front: 'What is Y = f(x)?', back: 'Six Sigma model: output quality Y depends on process variables x.' },
      ],
    },

    /* ============================================================
       CHAPTER 4 — TQM, Quality Gurus and Quality Systems
       ============================================================ */
    {
      id: 'c4',
      number: 4,
      title: 'TQM, Quality Gurus and Quality Systems',
      subtitle: 'The seven TQM principles, PDCA, quality gurus and ISO 9000',
      summary: `
# TQM, Quality Gurus and Quality Systems

## 1. Total Quality Management (TQM)

**TQM** is a holistic management approach that seeks **long-term success through customer satisfaction**. It involves **every member** of the organisation in improving processes, products, services and culture.

TQM is **culture-centric** and **organisation-wide**, unlike Six Sigma, which is project-oriented and defect-centric.

### The seven principles of TQM

1. **Customer focus** — meet and exceed customer expectations.
2. **Total employee involvement** — quality is everyone's responsibility; empower employees.
3. **Process-centred** — manage and improve the process, not just the result.
4. **Integrated system** — the organisation is an interconnected network; a fault in one part affects the whole.
5. **Strategic and systematic approach** — embed quality in the vision, mission and long-term strategy.
6. **Continual improvement** — quality is never finished; use the PDCA cycle.
7. **Fact-based decision making** — decisions rest on data, not opinions or guesses.

> **Exam trap:** "Hierarchical, rigid decision-making" is **not** a TQM principle. TQM prefers empowerment and teamwork.

## 2. Who is responsible for quality in TQM?

**Everyone** — from top management to front-line workers. TQM does not place quality solely in a QC department.

## 3. The quality gurus

| Guru | Main contribution |
|---|---|
| **W. Edwards Deming** | PDCA cycle, 14 points, statistical quality control; "quality is everyone's responsibility" |
| **Joseph Juran** | Quality trilogy: **quality planning, quality control, quality improvement**; Pareto principle popularised |
| **Philip Crosby** | "**Quality is free**"; **zero defects**; cost of non-conformance |
| **Kaoru Ishikawa** | Fishbone diagram, quality circles, company-wide quality control in Japan |
| **Genichi Taguchi** | Quality loss function; design for robustness |
| **Armand Feigenbaum** | Coined **total quality control**; quality is everyone's job |
| **Walter Shewhart** | Invented the **control chart**; original PDCA idea |

## 4. PDCA and continuous improvement

**Plan → Do → Check → Act** is the backbone of TQM's continual improvement principle. Each turn of the cycle raises the standard, so improvement is never finished.

## 5. Quality systems and standards

**ISO 9000 family** — international standards for **quality management systems (QMS)**.

- **ISO 9001** — the certifiable standard for a QMS, based on process approach and customer focus.
- Certification requires documented processes, internal audits, management review and continual improvement.
- ISO 9000 provides vocabulary and fundamentals; ISO 9001 states the requirements.

Other standards:

- **ISO 14000** — environmental management.
- **ISO 45001** — occupational health and safety.
- **CMMI** — capability maturity model for software processes.

## 6. Quality culture and empowerment

TQM succeeds only when the culture supports it:

- **Leadership commitment** — top management must lead, not just approve.
- **Empowerment** — front-line staff can stop the line and fix problems.
- **Teamwork and quality circles** — small groups solve problems together.
- **Training** — everyone needs the tools to improve.
- **Recognition** — reward improvement, not only output.

## 7. TQM vs traditional management

| Traditional | TQM |
|---|---|
| Quality is the QC department's job | Quality is everyone's job |
| Inspect at the end | Prevent from the start |
| Decisions by opinion or rank | Decisions by facts and data |
| Short-term output focus | Long-term customer focus |
| Blame individuals | Improve the process |

## 8. Common exam traps

- "Quality is the responsibility of the QC department" is **false** under TQM.
- TQM's primary focus is **continuous improvement in all aspects of the organisation**.
- **Benchmarking** compares with competitors/industry leaders.
- **Quality at the source** means employees detect and correct defects at each stage, not inspect only at the end.
- **Customer feedback** is used to continuously improve products and services, not to blame employees.
`,
      keyTerms: [
        { term: 'TQM', definition: 'A holistic management approach achieving long-term success through customer satisfaction and the involvement of all employees.' },
        { term: 'Customer focus', definition: 'The TQM principle of meeting and exceeding customer expectations in every process.' },
        { term: 'Empowerment', definition: 'Giving employees the authority to make improvement decisions and fix problems.' },
        { term: 'Continual improvement', definition: 'The never-ending effort to improve processes, driven by PDCA.' },
        { term: 'Fact-based decision making', definition: 'Deciding using accurate data rather than opinions or guesswork.' },
        { term: 'Quality at the source', definition: 'Detecting and correcting defects at the stage where they occur, by the people doing the work.' },
        { term: 'Quality circle', definition: 'A small group of employees who meet regularly to solve quality problems.' },
        { term: 'Deming', definition: 'Quality guru behind PDCA, the 14 points and statistical quality control.' },
        { term: 'Juran', definition: 'Quality guru behind the quality trilogy: planning, control and improvement.' },
        { term: 'Crosby', definition: 'Quality guru known for "quality is free" and zero defects.' },
        { term: 'Ishikawa', definition: 'Quality guru behind the fishbone diagram and quality circles.' },
        { term: 'ISO 9001', definition: 'The international standard specifying requirements for a quality management system.' },
      ],
      formulas: [
        { label: 'TQM principles', expr: '7 principles' },
        { label: 'PDCA', expr: 'Plan, Do, Check, Act' },
        { label: 'Juran trilogy', expr: 'quality planning, quality control, quality improvement' },
        { label: 'Crosby', expr: 'quality is free; zero defects' },
        { label: 'ISO 9001', expr: 'requirements for a quality management system' },
      ],
      hintsAr: [
        { title: 'مبادئ TQM السبعة', body: 'Customer focus، Total employee involvement، Process-centred، Integrated system، Strategic approach، Continual improvement، Fact-based decision making. أي خيار فيه "هرمية صارمة" أو "قرارات بالتخمين" يبقى غلط.' },
        { title: 'مين المسؤول عن الجودة؟', body: 'في TQM الجودة مسؤولية الجميع من الإدارة العليا للعامل البسيط، مش قسم QC لوحده. وده سؤال بيتكرر كتير بصيغة "who is responsible".' },
        { title: 'أشهر الجمل', body: 'Crosby = Quality is free + Zero defects. Juran = Quality trilogy. Deming = PDCA + 14 points. Ishikawa = Fishbone + Quality circles. Feigenbaum = Total quality control.' },
      ],
      questions: [
        {
          id: 'qa-c4-q1',
          type: 'mcq',
          prompt: 'What is the primary focus of Total Quality Management (TQM)?',
          options: [
            'Reducing costs only',
            'Continuous improvement in all aspects of the organisation',
            'Increasing employee workload',
            'Improving only customer service',
          ],
          answer: 1,
          explanation: 'TQM pursues continuous improvement across processes, products, services and culture.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'qa-c4-q2',
          type: 'mcq',
          prompt: 'Which of the following is NOT a principle of TQM?',
          options: [
            'Customer-focused approach',
            'Continuous improvement',
            'Rigid hierarchical decision-making',
            'Involvement of all employees',
          ],
          answer: 2,
          explanation: 'TQM favours empowerment and teamwork, not rigid top-down decision-making.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'qa-c4-q3',
          type: 'mcq',
          prompt: 'In TQM, who is responsible for quality?',
          options: [
            'The quality control department only',
            'Top management only',
            'All employees at every level',
            'The engineering department',
          ],
          answer: 2,
          explanation: 'TQM makes quality everyone’s responsibility, from leadership to the front line.',
          difficulty: 'easy',
          source: 'Chapter 3',
          hintAr: 'في TQM مفيش جهة واحدة مسؤولة عن الجودة — كل الموظفين على كل المستويات مسؤولين. أي خيار فيه "قسم QC فقط" يبقى غلط.',
        },
        {
          id: 'qa-c4-q4',
          type: 'mcq',
          prompt: 'What is the purpose of the PDCA cycle in TQM?',
          options: [
            'To reduce production time only',
            'To control employees',
            'To create a framework for continuous improvement',
            'To perform financial audits',
          ],
          answer: 2,
          explanation: 'PDCA (the Deming cycle) provides the structured method for continual improvement.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'qa-c4-q5',
          type: 'mcq',
          prompt: 'What role does customer feedback play in TQM?',
          options: [
            'It is ignored unless complaints repeat',
            'It is used to continuously improve products and services',
            'It is used to blame employees for defects',
            'It is irrelevant to internal processes',
          ],
          answer: 1,
          explanation: 'Customer feedback is the fuel of continuous improvement and is central to customer focus.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'qa-c4-q6',
          type: 'mcq',
          prompt: 'Which TQM tool identifies the root cause of a problem?',
          options: ['Control chart', 'Fishbone diagram', 'Pareto chart', 'Scatter diagram'],
          answer: 1,
          explanation: 'The fishbone (Ishikawa) diagram explores causes systematically to reach the root cause.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'qa-c4-q7',
          type: 'mcq',
          prompt: 'Which of the following is a core element of TQM?',
          options: [
            'Random inspections',
            'Supplier relationship management',
            'Increasing individual workload',
            'Management by objectives only',
          ],
          answer: 1,
          explanation: 'TQM treats suppliers as partners whose quality directly affects the final product.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'qa-c4-q8',
          type: 'mcq',
          prompt: 'Quality at the source means:',
          options: [
            'Inspecting only the final product',
            'Empowering employees to detect and correct defects at each stage',
            'Buying the cheapest raw materials',
            'Outsourcing quality control',
          ],
          answer: 1,
          explanation: 'Each worker checks their own work so defects are caught where they occur, not at the end.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'qa-c4-q9',
          type: 'mcq',
          prompt: '"Quality is free" and "zero defects" are associated with:',
          options: ['Deming', 'Juran', 'Crosby', 'Ishikawa'],
          answer: 2,
          explanation: 'Philip Crosby argued that doing it right the first time costs less than the cost of non-conformance.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'qa-c4-q10',
          type: 'mcq',
          prompt: 'The quality trilogy (planning, control, improvement) was proposed by:',
          options: ['Deming', 'Juran', 'Crosby', 'Taguchi'],
          answer: 1,
          explanation: 'Joseph Juran organised quality management into planning, control and improvement.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'qa-c4-q11',
          type: 'mcq',
          prompt: 'The fishbone diagram and quality circles are contributions of:',
          options: ['Deming', 'Ishikawa', 'Crosby', 'Shewhart'],
          answer: 1,
          explanation: 'Kaoru Ishikawa developed the cause-and-effect diagram and promoted quality circles in Japan.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'qa-c4-q12',
          type: 'mcq',
          prompt: 'The control chart was invented by:',
          options: ['Walter Shewhart', 'Philip Crosby', 'Joseph Juran', 'Genichi Taguchi'],
          answer: 0,
          explanation: 'Walter Shewhart created the control chart at Bell Labs; Deming later popularised it.',
          difficulty: 'hard',
          source: 'Chapter 3',
        },
        {
          id: 'qa-c4-q13',
          type: 'mcq',
          prompt: 'ISO 9001 is a standard for:',
          options: [
            'Environmental management',
            'Quality management systems',
            'Occupational health and safety',
            'Software maturity',
          ],
          answer: 1,
          explanation: 'ISO 9001 specifies the requirements for a quality management system and is the certifiable standard in the ISO 9000 family.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'qa-c4-q14',
          type: 'mcq',
          prompt: 'Which TQM principle says decisions should be based on data rather than opinions?',
          options: [
            'Customer focus',
            'Fact-based decision making',
            'Process-centred approach',
            'Integrated system',
          ],
          answer: 1,
          explanation: 'Fact-based decision making requires accurate data and measurements, not guesses.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'qa-c4-q15',
          type: 'mcq',
          prompt: 'Which statement best describes TQM compared with Six Sigma?',
          options: [
            'TQM is project-oriented; Six Sigma is culture-centric',
            'TQM is culture-centric and organisation-wide; Six Sigma is project-oriented and defect-centric',
            'Both are only about statistical tools',
            'TQM replaces all other methodologies',
          ],
          answer: 1,
          explanation: 'TQM builds a quality culture across the whole organisation, while Six Sigma runs targeted defect-reduction projects.',
          difficulty: 'hard',
          source: 'Chapter 3',
        },
        {
          id: 'qa-c4-q16',
          type: 'tf',
          prompt: 'Under TQM, quality is the sole responsibility of the QC department.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'TQM makes quality everyone’s responsibility at every level of the organisation.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'qa-c4-q17',
          type: 'tf',
          prompt: 'TQM encourages empowering employees to make improvement decisions.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Empowerment is a core TQM principle: front-line staff are trusted to fix and improve their work.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'qa-c4-q18',
          type: 'tf',
          prompt: 'Continuous improvement in TQM is a one-time project with a defined end date.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Continual improvement is an ongoing cycle (PDCA) with no final end point.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
      ],
      flashcards: [
        { id: 'qa-c4-f1', front: 'Seven TQM principles?', back: 'Customer focus; total employee involvement; process-centred; integrated system; strategic approach; continual improvement; fact-based decisions.' },
        { id: 'qa-c4-f2', front: 'Who is responsible for quality in TQM?', back: 'Everyone, at every level — not just the QC department.' },
        { id: 'qa-c4-f3', front: 'What is quality at the source?', back: 'Employees detect and correct defects at the stage where they occur.' },
        { id: 'qa-c4-f4', front: 'Deming’s main contributions?', back: 'PDCA cycle, 14 points, statistical quality control.' },
        { id: 'qa-c4-f5', front: 'Juran’s quality trilogy?', back: 'Quality planning, quality control, quality improvement.' },
        { id: 'qa-c4-f6', front: 'Crosby’s famous ideas?', back: '"Quality is free" and "zero defects".' },
        { id: 'qa-c4-f7', front: 'Ishikawa’s contributions?', back: 'Fishbone diagram and quality circles.' },
        { id: 'qa-c4-f8', front: 'Who invented the control chart?', back: 'Walter Shewhart.' },
        { id: 'qa-c4-f9', front: 'What is ISO 9001?', back: 'The international standard for quality management system requirements.' },
        { id: 'qa-c4-f10', front: 'TQM vs Six Sigma?', back: 'TQM = culture-centric, organisation-wide. Six Sigma = project-oriented, defect-centric.' },
      ],
    },
  ],
  resources: [
    { label: 'QA/QC comprehensive study guide', file: 'QA&AC/Exmas/qa-qc-comprehensive-study-guide.pdf', kind: 'pdf' },
    { label: '103 solved MCQs with explanations', file: 'QA&AC/Exmas/حل ال103 سؤال ضبط وتوكيد الجودة مع شرح الاجابه الصحيحه 1.1.pdf', kind: 'pdf' },
    { label: 'Revision — Quality Assurance and Control', file: 'QA&AC/Exmas/Revision quality Assurance and control.pdf', kind: 'pdf' },
    { label: 'True/False revision', file: 'QA&AC/Exmas/True false Revision quality assurance and control.pdf', kind: 'pdf' },
  ],
}
