import type { ChapterExtra } from '../../types'

export const qaAcExtras: Record<string, ChapterExtra> = {
  'qa-ac/c1': {
    summaryAr: `
# QA و QC واختبار البرمجيات

## 1. Quality
**Quality** = درجة مطابقة المنتج للمتطلبات وتوقعات العميل. مش معناها "أغلى" أو "أفخم"، لكن **conformance to requirements** و **fitness for use**.

## 2. Verification vs Validation
- **Verification**: "Are we building the product **right**?" — بنراجع الـ specs والتصميم والكود (reviews, inspections, static analysis).
- **Validation**: "Are we building the **right** product?" — بنختبر إن المنتج بيلبي احتياجات المستخدم (testing, UAT).

## 3. QA vs QC
| | **QA** | **QC** |
|---|---|---|
| Focus | **Prevention** (العمليات) | **Detection** (المنتج) |
| Scope | العملية كلها | المنتج النهائي |
| Example | تدريب، standards، process audits | testing، inspection، bug reports |
| Timing | قبل وأثناء التطوير | بعد إنتاج الـ product |

## 4. عمليات QA الأربعة
1. **Quality planning**.
2. **Quality assurance** (تنفيذ الخطة).
3. **Quality control** (فحص النتائج).
4. **Quality improvement** (تحسين مستمر).

## 5. أنواع الاختبار
- **Functional**: هل الوظائف شغالة؟
- **Non-functional**: performance, security, usability.
- **Regression**: التأكد إن التعديل مكسرش حاجة قديمة.
- **Unit → Integration → System → Acceptance**.
- **Black-box**: من غير معرفة الكود.
- **White-box**: بمعرفة الكود والمسارات.

## 6. Modern QA
- **Shift-left**: الاختبار يبدأ بدري.
- **Automation** و **CI/CD**.
- **Agile**: testing مستمر مع كل sprint.

> **Exam focus:** افرق بين QA/QC و verification/validation، واعرف مستويات الاختبار.
`,
    examples: [
      {
        title: 'QA or QC?',
        kind: 'problem',
        caption: 'Classify each activity.',
        captionAr: 'صنّف كل نشاط.',
        solution: `1. Writing a coding standard and training developers → **QA** (prevention, process).
2. Running unit tests on a new function → **QC** (detection, product).
3. Auditing the team's review process → **QA**.
4. A tester reports a login bug → **QC**.
5. Defining a test strategy for the project → **QA**.
6. Performance testing before release → **QC**.

Rule of thumb: if the activity tries to **prevent** defects by improving the process, it is QA; if it tries to **find** defects in the product, it is QC.`,
        solutionAr: `1. كتابة coding standard وتدريب المطورين → **QA** (prevention، عملية).
2. تشغيل unit tests على function جديدة → **QC** (detection، منتج).
3. مراجعة عملية الـ review بتاعة الفريق → **QA**.
4. tester بيسجل bug في الـ login → **QC**.
5. تحديد test strategy للمشروع → **QA**.
6. Performance testing قبل الـ release → **QC**.

القاعدة: لو النشاط بيحاول **يمنع** العيوب بتحسين العملية → QA؛ ولو بيحاول **يكتشف** العيوب في المنتج → QC.`,
      },
      {
        title: 'Test levels and types',
        kind: 'problem',
        caption: 'Pick the right level for each test.',
        captionAr: 'اختار الـ level الصح لكل اختبار.',
        solution: `- A developer tests one function in isolation → **unit test**.
- Two modules are tested together through their interfaces → **integration test**.
- The complete system is tested against the requirements → **system test**.
- The customer validates the system in a real environment → **acceptance test (UAT)**.
- A new patch is checked to ensure old features still work → **regression test**.
- A tester uses the UI without seeing the source code → **black-box test**.

The classic order is **unit → integration → system → acceptance**.`,
        solutionAr: `- مطور بيختبر function لوحدها → **unit test**.
- موديولين بيتختبروا مع بعض من خلال الـ interfaces → **integration test**.
- النظام كله بيتختبر ضد المتطلبات → **system test**.
- العميل بيتأكد من النظام في بيئة حقيقية → **acceptance test (UAT)**.
- patch جديد بيتأكد إن القديم لسه شغال → **regression test**.
- tester بيستخدم الـ UI من غير ما يشوف الكود → **black-box test**.

الترتيب الكلاسيكي: **unit → integration → system → acceptance**.`,
      },
    ],
  },

  'qa-ac/c2': {
    summaryAr: `
# أدوات الجودة و SPC

## 1. أدوات الجودة السبعة
1. **Pareto chart**: ترتيب المشاكل حسب التكرار (80/20).
2. **Cause-and-effect (Ishikawa / fishbone)**: أسباب المشكلة (Man, Machine, Material, Method, Measurement, Environment).
3. **Check sheet**: تسجيل البيانات.
4. **Histogram**: توزيع البيانات.
5. **Scatter diagram**: العلاقة بين متغيرين.
6. **Control chart**: متابعة العملية مع **UCL/LCL**.
7. **Flowchart**: خطوات العملية.

## 2. أنواع التباين
- **Common-cause**: تباين طبيعي داخل العملية.
- **Special-cause**: سبب غير طبيعي لازم يتصلح.
- **Control chart** بيفرّق بينهم.

## 3. تكاليف الجودة
- **Prevention cost**: منع العيوب.
- **Appraisal cost**: الفحص والاختبار.
- **Internal failure cost**: عيوب اتكتشفت قبل التسليم.
- **External failure cost**: عيوب وصلت للعميل (الأغلى).

## 4. Sampling
- **Acceptance sampling**: فحص عينة وتقرر تقبل الـ lot أو لا.
- **AQL**: أعلى نسبة عيوب مقبولة.
- **LTPD**: نسبة العيوب اللي لازم ترفضها.

## 5. Process capability
- **Cp** = \`(USL − LSL) / 6σ\` — بيقيس الاتساع بالنسبة للـ spec.
- **Cpk** = \`min(USL − μ, μ − LSL) / 3σ\` — بيقيس الاتساع **والتمركز**.
- **Cpk ≥ 1.33** مقبول في العادة.
- **Six Sigma** = **3.4 DPMO**.

> **Exam focus:** اختار الأداة الصح، احسب Cp/Cpk، واعرف أنواع التكاليف.
`,
    examples: [
      {
        title: 'Pareto analysis',
        kind: 'problem',
        caption: 'Find the vital few causes.',
        captionAr: 'حدد الأسباب القليلة المؤثرة.',
        solution: `Defects found in a month:

| Cause | Count |
|---|---|
| Missing label | 45 |
| Wrong size | 30 |
| Loose stitch | 15 |
| Torn fabric | 10 |
| Total | 100 |

Sort descending and compute cumulative %:

- Missing label: 45 → 45%
- Wrong size: 30 → 75%
- Loose stitch: 15 → 90%
- Torn fabric: 10 → 100%

The first two causes produce **75%** of the defects. Fixing them first is the Pareto priority.`,
        solutionAr: `عيوب شهر:

| السبب | العدد |
|---|---|
| Missing label | 45 |
| Wrong size | 30 |
| Loose stitch | 15 |
| Torn fabric | 10 |
| الإجمالي | 100 |

رتّب تنازليًا واحسب النسبة التراكمية:

- Missing label: 45 → 45%
- Wrong size: 30 → 75%
- Loose stitch: 15 → 90%
- Torn fabric: 10 → 100%

أول سببين بيعملوا **75%** من العيوب. إصلاحهم الأول هو أولوية Pareto.`,
      },
      {
        title: 'Cp and Cpk',
        kind: 'problem',
        caption: 'Is the process capable and centred?',
        captionAr: 'هل العملية قادرة ومتمركزة؟',
        solution: `Spec limits: \`LSL = 10\`, \`USL = 20\`, so the tolerance width is 10.
Process: \`μ = 16\`, \`σ = 1\`.

\`Cp = (20 − 10) / (6 × 1) = 10 / 6 = 1.67\`

\`Cpk = min(20 − 16, 16 − 10) / (3 × 1) = min(4, 6) / 3 = 1.33\`

- **Cp = 1.67** → the process is narrow enough.
- **Cpk = 1.33** → it is off-centre toward the upper limit, but still acceptable (≥ 1.33).

If \`Cpk\` were below 1, the process would produce defects outside the spec.`,
        solutionAr: `حدود الـ spec: \`LSL = 10\` و \`USL = 20\`، فعرض الـ tolerance = 10.
العملية: \`μ = 16\` و \`σ = 1\`.

\`Cp = (20 − 10) / (6 × 1) = 10 / 6 = 1.67\`

\`Cpk = min(20 − 16, 16 − 10) / (3 × 1) = min(4, 6) / 3 = 1.33\`

- **Cp = 1.67** → العملية أضيق من الـ spec.
- **Cpk = 1.33** → متمركزة شوية ناحية الحد الأعلى، لكن لسه مقبولة (≥ 1.33).

لو \`Cpk\` كانت أقل من 1، كانت العملية هتطلع عيوب برّه الـ spec.`,
      },
    ],
  },

  'qa-ac/c3': {
    summaryAr: `
# Lean و Six Sigma والتحسين المستمر

## 1. Lean
**Lean** = تقليل الـ **waste (Muda)** وزيادة القيمة للعميل.
- **Value stream mapping**: رسم رحلة القيمة.
- **5S**: Sort, Set in order, Shine, Standardise, Sustain.
- **Kanban**: نظام سحب بصري.
- **Poka-yoke**: منع الخطأ قبل حدوثه.
- **Kaizen**: تحسين مستمر صغير.
- أنواع الـ waste: **overproduction, waiting, transport, overprocessing, inventory, motion, defects** (TIMWOOD).

## 2. Six Sigma
منهجية لتقليل التباين والعيوب لحد **3.4 DPMO**.
- **DMAIC** (تحسين عملية موجودة): Define, Measure, Analyse, Improve, Control.
- **DMADV** (تصميم عملية جديدة): Define, Measure, Analyse, Design, Verify.
- **Belts**: Yellow, Green, Black, Master Black.
- **Y = f(x)**: الناتج \`Y\` دالة في المدخلات \`x\`.

## 3. Lean vs Six Sigma vs TQM
- **Lean**: سرعة وتقليل waste.
- **Six Sigma**: دقة وتقليل variation.
- **TQM**: ثقافة وفلسفة شاملة للجودة.
- **Lean Six Sigma** = الاتنين مع بعض.

## 4. PDCA
**Plan → Do → Check → Act** — دورة Deming للتحسين المستمر.

## 5. Benchmarking
مقارنة أداء المنظمة بأفضل الممارسات (داخلية، تنافسية، وظيفية، عامة).

> **Exam focus:** افرق بين DMAIC و DMADV، اعدّد 5S وأنواع الـ waste، واعرف Y = f(x).
`,
    examples: [
      {
        title: 'DMAIC in practice',
        kind: 'problem',
        caption: 'Map each step to a real action.',
        captionAr: 'اربط كل خطوة بإجراء حقيقي.',
        solution: `**Problem:** 8% of online orders arrive late.

- **Define** — goal: reduce late orders to below 2% in 3 months.
- **Measure** — collect delivery times; baseline = 8% late; \`σ\` is high.
- **Analyse** — root cause: picking starts after 4 PM, so couriers miss the cutoff.
- **Improve** — move picking to 1 PM and add a second courier slot.
- **Control** — monitor daily late % on a control chart; document the new SOP.

**DMADV** would be used instead if the company were designing a **new** delivery process from scratch.`,
        solutionAr: `**المشكلة:** 8% من الأوردرات الأونلاين بتوصل متأخرة.

- **Define** — الهدف: نقلل المتأخر لـ أقل من 2% في 3 شهور.
- **Measure** — اجمع أوقات التسليم؛ الـ baseline = 8% متأخر؛ \`σ\` عالي.
- **Analyse** — السبب الجذري: الـ picking بيبدأ بعد 4 العصر، فالـ couriers بيفوتوا الـ cutoff.
- **Improve** — انقل الـ picking لـ 1 الضهر وزوّد slot تاني للكورير.
- **Control** — راقب نسبة التأخير يوميًا على control chart؛ وثّق الـ SOP الجديد.

**DMADV** بتتستخدم بدل كده لو الشركة بتصمم عملية توصيل **جديدة** من الصفر.`,
      },
      {
        title: 'DPMO and sigma level',
        kind: 'problem',
        caption: 'Convert defects to DPMO.',
        captionAr: 'حوّل العيوب لـ DPMO.',
        solution: `A process produces **40 defects** in **20,000 opportunities**.

\`DPMO = (defects / opportunities) × 1,000,000\`
\`DPMO = (40 / 20,000) × 1,000,000 = 0.002 × 1,000,000 = 2,000\`

So the process has **2,000 DPMO**.

Reference points:
- **Six Sigma** = 3.4 DPMO
- **Five Sigma** ≈ 233 DPMO
- **Four Sigma** ≈ 6,210 DPMO
- **Three Sigma** ≈ 66,807 DPMO

2,000 DPMO is between Four and Five Sigma.`,
        solutionAr: `عملية بتنتج **40 عيب** في **20,000 فرصة**.

\`DPMO = (defects / opportunities) × 1,000,000\`
\`DPMO = (40 / 20,000) × 1,000,000 = 0.002 × 1,000,000 = 2,000\`

إذن العملية عندها **2,000 DPMO**.

مراجع:
- **Six Sigma** = 3.4 DPMO
- **Five Sigma** ≈ 233 DPMO
- **Four Sigma** ≈ 6,210 DPMO
- **Three Sigma** ≈ 66,807 DPMO

2,000 DPMO بين Four و Five Sigma.`,
      },
    ],
  },

  'qa-ac/c4': {
    summaryAr: `
# TQM ورجال الجودة وأنظمة الجودة

## 1. TQM
**Total Quality Management** فلسفة إدارية بتخلي الجودة مسؤولية **كل فرد** في المنظمة، وبتfocus على **العميل** و**التحسين المستمر**.

### مبادئ TQM السبعة
1. **Customer focus**.
2. **Leadership**.
3. **Involvement of people**.
4. **Process approach**.
5. **System approach to management**.
6. **Continual improvement**.
7. **Fact-based decision making** + **mutually beneficial supplier relationships**.

## 2. مين المسؤول عن الجودة؟
**كل الموظفين** من الإدارة العليا لأصغر عامل — مش قسم الجودة لوحده.

## 3. رجال الجودة
- **Deming**: PDCA، 14 point، الإدارة مسؤولة عن 85% من المشاكل.
- **Juran**: **Quality trilogy** (planning, control, improvement)، و**Pareto**.
- **Crosby**: **"Quality is free"**، **Zero Defects**، **cost of non-conformance**.
- **Ishikawa**: **Fishbone diagram**، **quality circles**، **company-wide quality control**.
- **Feigenbaum**: **Total Quality Control**.
- **Taguchi**: **robust design** و loss function.

## 4. PDCA
**Plan → Do → Check → Act** — التحسين المستمر.

## 5. أنظمة الجودة
- **ISO 9001**: متطلبات **QMS**.
- **ISO 14001**: البيئة.
- **Six Sigma / Lean**: منهجيات تحسين.
- **EFQM**: نموذج التميز.

## 6. ثقافة الجودة
**Empowerment**، **quality at the source**، **quality circles**، و**open communication**.

> **Exam focus:** اربط كل guru بفكرته، اعدّد مبادئ TQM، واعرف ISO 9001.
`,
    examples: [
      {
        title: 'Match the guru to the idea',
        kind: 'problem',
        caption: 'Classic exam matching question.',
        captionAr: 'سؤال مطابقة كلاسيكي.',
        solution: `| Guru | Idea |
|---|---|
| **Deming** | PDCA cycle; management is responsible for most quality problems |
| **Juran** | Quality trilogy: planning, control, improvement |
| **Crosby** | "Quality is free"; Zero Defects |
| **Ishikawa** | Fishbone diagram; quality circles |
| **Feigenbaum** | Total Quality Control |
| **Taguchi** | Robust design; quality loss function |

Memory hook: **D**eming = **D**ata/PDCA, **J**uran = **J**udgement/trilogy, **C**rosby = **C**ost/zero defects.`,
        solutionAr: `| Guru | الفكرة |
|---|---|
| **Deming** | دورة PDCA؛ الإدارة مسؤولة عن معظم مشاكل الجودة |
| **Juran** | Quality trilogy: planning, control, improvement |
| **Crosby** | "Quality is free"؛ Zero Defects |
| **Ishikawa** | Fishbone diagram؛ quality circles |
| **Feigenbaum** | Total Quality Control |
| **Taguchi** | Robust design؛ quality loss function |

حفظ سريع: **D**eming = **D**ata/PDCA، **J**uran = **J**udgement/trilogy، **C**rosby = **C**ost/zero defects.`,
      },
      {
        title: 'TQM in a restaurant',
        kind: 'problem',
        caption: 'Apply the principles to a real business.',
        captionAr: 'طبّق المبادئ على بيزنس حقيقي.',
        solution: `A restaurant wants TQM:

- **Customer focus** — survey diners and track complaints.
- **Leadership** — the owner sets a quality policy and funds training.
- **Involvement of people** — waiters and cooks suggest improvements.
- **Process approach** — standardise the kitchen workflow from order to serve.
- **Continual improvement** — monthly PDCA on the slowest step.
- **Fact-based decisions** — use sales and complaint data, not guesses.
- **Supplier relationships** — work with the vegetable supplier on freshness.

Quality is **everyone's job**, not only the chef's.`,
        solutionAr: `مطعم عايز يطبّق TQM:

- **Customer focus** — استبيانات للزباين وتتبع الشكاوى.
- **Leadership** — صاحب المطعم يحدد سياسة جودة ويموّل التدريب.
- **Involvement of people** — الويترز والطهاة يقترحوا تحسينات.
- **Process approach** — وحّد خطوات المطبخ من الأوردر للتقديم.
- **Continual improvement** — PDCA شهري على أبطأ خطوة.
- **Fact-based decisions** — استخدم بيانات المبيعات والشكاوى مش التخمين.
- **Supplier relationships** — اشتغل مع مورد الخضار على الطزاجة.

الجودة **مسؤولية الكل**، مش الشيف لوحده.`,
      },
    ],
  },
}
