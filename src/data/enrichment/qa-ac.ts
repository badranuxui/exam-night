import type { ChapterExtra } from '../../types'

export const qaAcExtras: Record<string, ChapterExtra> = {
  'qa-ac/c1': {
    summaryAr: `
# QA و QC واختبار البرمجيات

## 1. الجودة: نقطة البداية

**Quality** معناها مطابقة أو تجاوز **توقعات العميل (customer expectations)** والالتزام بـ **المتطلبات (requirements)**. والحكم عليها للعميل، مش للمنتج بس.

فيه مفهومين بيتلخبطوا كتير:

| المصطلح | المعنى |
|---|---|
| **Quality assurance (QA)** | **Process-oriented**. بناء النظام بحيث العيوب تكون **ممنوعة (prevented)**. |
| **Quality control (QC)** | **Product-oriented**. فحص واختبار الناتج عشان **نكتشف (detect)** العيوب. |

- الـ QA **proactive** — بيحصل **قبل** وأثناء التطوير.
- الـ QC **reactive** — بيحصل **بعد** ما الشغل ينتج.
- الـ QA بيسأل: *"هل إحنا بنعمل الحاجات الصح بالطريقة الصح؟"*
- الـ QC بيسأل: *"هل الناتج ده بالتحديد صحيح؟"*

> **حيلة الحفظ:** QA = **A**void defects (منع). QC = **C**atch defects (اكتشاف).

## 2. Verification مقابل Validation

| Verification | Validation |
|---|---|
| *هل إحنا بنبني المنتج **صح**؟* | *هل إحنا بنبني **المنتج الصح**؟* |
| بتفحص مقابل **المواصفات (specifications)** | بتفحص مقابل **احتياجات المستخدم (user needs)** |
| Static: reviews, inspections, walkthroughs | Dynamic: تشغيل البرنامج فعلاً |
| بتتعمل أثناء التطوير | بتتعمل في النهاية / مع المستخدم |

ملخص كلاسيكي: **verification = "did we build it right?", validation = "did we build the right thing?"**

## 3. عمليات الـ QA الأربعة

1. **Test planning** — حدد تختبر إيه، والنطاق، والجدول، والموارد.
2. **Test design** — اكتب test cases وسيناريوهات تحاكي الاستخدام الحقيقي، بما فيهم edge cases.
3. **Test execution** — شغّل الاختبارات اليدوية والآلية وسجّل السلوك الفعلي.
4. **Defect tracking** — سجّل كل bug وصنّفه ورتب أولويته وتابعه لحد ما يتعاد اختباره ويتقفل.

## 4. ليه الـ QA مهم

- بيكتشف العيوب **بدري**، وقت ما إصلاحها رخيص.
- بيضمن **الالتزام (compliance)** بالمعايير واللوائح (مثلاً OWASP Top 10 للأمان).
- بيدعم **التحسين المستمر** للعمليات.
- بيحسّن **الكفاءة** بأتمتة الفحوصات المتكررة.
- بيحمي **السمعة (reputation)** و**رضا العميل**.

**تكلفة العيب بتزيد** بشكل هائل كل ما يتكتشف متأخر: bug في المتطلبات إصلاحه رخيص، وbug في الإنتاج مكلف جداً.

## 5. أنواع اختبار البرمجيات

| النوع | بيفحص إيه |
|---|---|
| **Functional testing** | المنتج بيعمل اللي المفروض يعمله |
| **Performance testing** | الحمل والضغط وconcurrency والحجم وقت الذروة |
| **Security testing** | الحماية من الهجمات وتسريب البيانات (OWASP Top 10) |
| **Usability testing** | سهولة الاستخدام والتنقل وUI وتجربة المستخدم |
| **Compatibility testing** | الشغل على أنظمة وتصفحات وأجهزة وأحجام شاشات مختلفة |
| **Regression testing** | المميزات القديمة لسه شغالة بعد التغيير |
| **Unit testing** | دالة أو module واحدة بمعزل عن الباقي |
| **Integration testing** | الـ modules بتشتغل صح مع بعض |
| **System testing** | النظام الكامل مقابل المتطلبات |
| **Acceptance testing** | العميل موافق إن المنتج بيلبي احتياجاته |

**مستويات الاختبار** عادةً بتمشي: **unit → integration → system → acceptance**.

## 6. Black-box مقابل White-box

- **Black-box testing** — الـ tester بيشوف الـ inputs والـ outputs بس، مش الكود. التقنيات: equivalence partitioning وboundary value analysis وdecision tables.
- **White-box testing** — الـ tester بيشوف الكود والهيكل الداخلي. التقنيات: statement coverage وbranch coverage وpath testing.
- **Grey-box** — معرفة جزئية بالداخل.

## 7. ممارسات الـ QA الحديثة

- **Shift-left testing** — حرّك الـ QA بدري، في المتطلبات والتصميم، عشان تكتشف العيوب أسرع.
- **Test automation** — اختبارات قابلة للتكرار بتشغلها أدوات، وضرورية في CI/CD pipelines.
- **CI/CD** — continuous integration وcontinuous delivery، مع اختبارات آلية عند كل تغيير.
- **AI وmachine learning في الاختبار** — توليد test cases، والتوقع بالمناطق الخطرة، وself-healing tests.
- **Cloud-based testing environments** — بنية اختبار قابلة للتوسع وon-demand.

## 8. الـ QA في فرق Agile

في Agile، الـ QA **مش مرحلة منفصلة في الآخر**. مهندس الـ QA:

- بينضم لـ **requirement refinement** عشان المتطلبات تكون قابلة للاختبار،
- بيكتب **acceptance criteria** مع الفريق،
- بيعمل أتمتة لاختبارات **regression**،
- بيشتغل باستمرار جوه الـ sprint بدل مرحلة اختبار نهائية.

المتطلب الغامض زي "المنتج لازم يكون سريع" بيبقى قابل للاختبار بس لما يتحول لحاجة قابلة للقياس: "نتائج البحث لازم تظهر في **أقل من ثانية**".`,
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
# أدوات الجودة وStatistical Process Control

## 1. أدوات الجودة السبع الأساسية

دي الأدوات الكلاسيكية لحل المشاكل المستخدمة في الـ QC والتحسين المستمر:

| الأداة | الغرض |
|---|---|
| **Check sheet** | نموذج منظم لجمع البيانات بشكل متسق |
| **Histogram** | بيوضح توزيع مجموعة بيانات |
| **Pareto chart** | بيرتب المشاكل حسب التكرار أو التأثير (قاعدة 80/20) |
| **Cause-and-effect (Fishbone / Ishikawa) diagram** | بيلاقي **السبب الجذري (root cause)** للمشكلة |
| **Scatter diagram** | بيوضح العلاقة بين متغيرين |
| **Control chart** | بيمتابع هل العملية مستقرة عبر الزمن |
| **Flow chart** | بيرسم خطوات العملية |

### تحليل Pareto

- مبني على **قاعدة 80/20**: تقريباً **80% من المشاكل بتيجي من 20% من الأسباب**.
- الأعمدة بتترتب من **الأكبر للأصغر**، مع خط نسبة تراكمية (cumulative percentage).
- استخدمه عشان تحدد **أنهي مشكلة تهاجمها الأول**.

### Cause-and-effect (Ishikawa) diagram

- بيتسمى كمان **fishbone diagram** بسبب شكله.
- الأثر (المشكلة) هو الرأس؛ والأسباب هي العظام.
- الأسباب غالباً بتتجمع في **6 Ms**: Man, Machine, Material, Method, Measurement, Mother Nature (environment).
- استخدمه في **root-cause analysis**، مش لترتيب الأولويات.

> **اختصار الامتحان:** *root cause* → **Fishbone/Ishikawa**. *ترتيب أولويات المشاكل* → **Pareto**.

### Control charts

الـ control chart بيرسم مقياس العملية عبر الزمن بتلات خطوط:

- **UCL** — upper control limit
- **CL** — centre line (متوسط العملية)
- **LCL** — lower control limit

العملية بتكون **in statistical control** لما كل النقاط تقع داخل الحدود ومفيش نمط غير عشوائي. النقاط خارج الحدود، أو الاتجاهات (trends) والـ runs، بتدل على **special-cause variation**.

نوعين من التباين (variation):

- **Common-cause variation** — عشوائية طبيعية متأصلة في العملية. قلّلها بتغيير العملية نفسها.
- **Special-cause variation** — حدث غير عادي وقابل للتحديد (assignable). لاقي السبب وشيله.

## 2. فئات تكلفة الجودة

| التكلفة | المعنى | مثال |
|---|---|---|
| **Prevention cost** | تجنّب العيوب قبل حدوثها | تدريب، quality planning |
| **Appraisal cost** | اكتشاف العيوب | فحص، اختبار |
| **Internal failure cost** | عيوب اتكتشفت **قبل** التسليم | rework، scrap |
| **External failure cost** | عيوب اتكتشفت **بعد** التسليم | warranty، recalls، فقدان عملاء |

**External failure هي أغلى فئة**. والهدف إنك تصرف أكتر على prevention وappraisal عشان تقلل تكاليف الفشل.

## 3. المعاينة الإحصائية والفحص

فحص كل وحدة (100% inspection) غالباً مستحيل أو مكلف جداً، عشان كده بنعمل **sampling**.

- **Population** — كل مجموعة الوحدات.
- **Sample** — مجموعة جزئية بتستخدم للاستدلال على الـ population.
- **Sampling plan** — بيحدد حجم العينة ومعايير القبول/الرفض.
- **Acceptance sampling** — تقرر تقبل **lot** بناءً على عينة.
- **AQL (Acceptable Quality Level)** — مستوى العيوب اللي بيتعتبر مقبول.
- **LTPD (Lot Tolerance Percent Defective)** — مستوى العيوب اللي بيتعتبر غير مقبول.
- **Producer's risk (α)** — رفض lot جيد.
- **Consumer's risk (β)** — قبول lot سيئ.

الـ sampling دايماً بيحمل مخاطرة؛ والخطة بتوازن بين تكلفة الفحص ومخاطرة قبول جودة سيئة.

## 4. قدرة العملية (Process capability)

**Cp** و**Cpk** بيقيسوا هل العملية تقدر تحقق حدود المواصفات (specification limits).

    Cp  = (USL − LSL) / (6σ)
    Cpk = min(USL − μ, μ − LSL) / (3σ)

- **USL / LSL** — upper وlower specification limits.
- **σ** — الانحراف المعياري (standard deviation) للعملية.
- **Cp** بيقيس القدرة المحتملة (الانتشار spread بس).
- **Cpk** بيقيس القدرة الفعلية، وبيحسب **التمركز (centring)**.
- Cpk ≥ 1.33 مطلوب عادةً؛ وSix Sigma بيقابل تقريباً **2 defects per billion** (Cpk = 2 على المدى القصير)، أو **3.4 DPMO** على المدى الطويل.

## 5. قراءة الـ Histogram

- **Normal distribution** — شكل جرس ومتماثل؛ mean = median = mode.
- **Skewed** — ذيل طويل في ناحية واحدة.
- **Bimodal** — قمتين، وده بيوحي بمجموعتين مختلطتين.
- **Shifted** — التوزيع كله مزحزح عن الهدف.

## 6. اختيار الأداة الصح

| السؤال | الأداة |
|---|---|
| إيه أكتر المشاكل تكراراً؟ | Pareto chart |
| ليه المشكلة دي حصلت؟ | Fishbone diagram |
| هل العملية مستقرة عبر الزمن؟ | Control chart |
| إيه شكل البيانات؟ | Histogram |
| هل فيه علاقة بين متغيرين؟ | Scatter diagram |
| إزاي العملية بتتحرك؟ | Flow chart |
| إزاي أجمع بيانات متسقة؟ | Check sheet |`,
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
# Lean وSix Sigma والتحسين المستمر

## 1. تفكير Lean

**Lean** فلسفة بتحقق أقصى **قيمة للعميل (customer value)** عن طريق إزالة **الهدر (waste)** — بالمصطلح الياباني *muda*.

**الهدر الثمانية (eight wastes)** بيتحفظوا غالباً بكلمة **DOWNTIME**:

| الحرف | الهدر |
|---|---|
| **D** | Defects (العيوب) |
| **O** | Overproduction (الإنتاج الزائد) |
| **W** | Waiting (الانتظار) |
| **N** | Non-utilised talent (المواهب غير المستغلة) |
| **T** | Transportation (النقل) |
| **I** | Inventory (المخزون) |
| **M** | Motion (الحركة) |
| **E** | Extra processing (معالجة زيادة) |

أدوات Lean:

- **Value Stream Mapping (VSM)** — ارسم تدفق القيمة وحدد الخطوات اللي مش بتضيف قيمة.
- **5S** — Sort, Set in order, Shine, Standardise, Sustain؛ طريقة لتنظيم مكان العمل.
- **Kanban** — نظام pull بصري بيحدد الشغل الجاري (work in progress).
- **Just-in-Time (JIT)** — أنتج بس اللي محتاجه، وقت ما تحتاجه.
- **Poka-yoke** — mistake-proofing بحيث الأخطاء متقدرش تحصل.
- **Kaizen** — تحسين مستمر بتغييرات **صغيرة تدريجية** بيعملها الكل.

## 2. Six Sigma

**Six Sigma** منهجية **data-driven** بتقلل **التباين (variation)** والعيوب.

- الهدف: **3.4 defects per million opportunities (DPMO)** — يعني 99.99966% صح.
- النموذج الأساسي: **Y = f(x)** — الناتج Y دالة في متغيرات الـ input/process اللي هي x.
- وهي **project-oriented** و**defect-centric**، وليها هرمية محددة من الـ **belts**.

### DMAIC — لتحسين عملية موجودة

| المرحلة | المعنى | النشاط الأساسي |
|---|---|---|
| **D** | Define | حدد المشكلة والهدف ومتطلبات العميل |
| **M** | Measure | قِس الأداء الحالي واجمع البيانات |
| **A** | Analyse | لاقي الأسباب الجذرية للتباين |
| **I** | Improve | نفّذ الحل وتأكد منه |
| **C** | Control | وحّد وراقب عشان المكاسب تستمر |

### DMADV — لتصميم عملية جديدة (DFSS)

**D**efine, **M**easure, **A**nalyse, **D**esign, **V**erify. بتستخدم لما تكون العملية لسه مش موجودة أو مش قابلة للإصلاح (Design for Six Sigma).

### الـ Six Sigma Belts

- **White belt** — وعي عام.
- **Yellow belt** — بيساعد المشاريع والأدوات الأساسية.
- **Green belt** — بيقود مشاريع صغيرة part-time.
- **Black belt** — بيقود مشاريع معقدة full-time وبيوجّه green belts.
- **Master black belt** — بيملك الاستراتيجية ويدرّب الـ belts.

## 3. Lean مقابل Six Sigma مقابل TQM

| البُعد | Lean | Six Sigma | TQM |
|---|---|---|---|
| **التركيز الأساسي** | إزالة الهدر | تقليل التباين والعيوب | بناء ثقافة جودة |
| **الهدف** | تدفق سريع وسلس | 3.4 DPMO واستقرار إحصائي | تحسين مستمر في كل حاجة |
| **الطريقة** | VSM, 5S, Kanban | DMAIC, DMADV, statistics | PDCA, quality circles |
| **دور الموظف** | فرق تشغيل بتشيل الهدر | هرمية belts محددة | تمكين كامل للكل |
| **الطبيعة** | مستوى التدفق والعملية | مشاريع وموجّه مالياً | تغيير ثقافي على مستوى المنظمة |

**Lean Six Sigma** بيجمع الاتنين: Lean بيشيل الهدر ويسرّع التدفق، وSix Sigma بيقلل التباين والعيوب.

## 4. التحسين المستمر وPDCA

دورة **PDCA** (دورة Deming) هي محرك التحسين المستمر:

1. **Plan** — حدد المشكلة وخطّط للتغيير.
2. **Do** — نفّذ التغيير على نطاق صغير.
3. **Check** — قِس النتائج مقابل الخطة.
4. **Act** — وحّد اللي نجح، أو عدّل وكرر.

**Kaizen** هي الجانب الثقافي لنفس الفكرة: الكل، كل يوم، بيعملوا تحسينات صغيرة.

## 5. Benchmarking

الـ **Benchmarking** بيقارن عمليات وأداء المنظمة بـ **المنافسين أو قادة الصناعة** عشان يلاقي الفجوات ويتبنى أفضل الممارسات.

الأنواع: internal وcompetitive وfunctional وgeneric.

## 6. فخاخ شائعة في الامتحان

- Kaizen **مستمر وصغير وتدريجي** — مش تغيير كبير لمرة واحدة.
- الـ Benchmarking بيقارن بـ **الأفضل**، مش بماضيك أنت.
- DMAIC لـ **تحسين** عملية موجودة؛ وDMADV لـ **تصميم** عملية جديدة.
- هدف Six Sigma هو **3.4 DPMO**، مش صفر عيوب حرفياً.
- Lean بيشيل **الهدر**؛ وSix Sigma بيشيل **التباين**.`,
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
# TQM ورواد الجودة وأنظمة الجودة

## 1. إدارة الجودة الشاملة (TQM)

**TQM** منهج إداري شامل بيسعى لـ **نجاح طويل المدى عن طريق رضا العميل**. وبيشرك **كل فرد** في المنظمة في تحسين العمليات والمنتجات والخدمات والثقافة.

الـ TQM **culture-centric** و**organisation-wide**، على عكس Six Sigma اللي project-oriented وdefect-centric.

### مبادئ TQM السبعة

1. **Customer focus** — حقق وتجاوز توقعات العميل.
2. **Total employee involvement** — الجودة مسؤولية الكل؛ مكّن الموظفين.
3. **Process-centred** — أدِر وحسّن العملية، مش النتيجة بس.
4. **Integrated system** — المنظمة شبكة مترابطة؛ عيب في جزء بيأثر على الكل.
5. **Strategic and systematic approach** — ضمّن الجودة في الرؤية والرسالة والاستراتيجية طويلة المدى.
6. **Continual improvement** — الجودة مش بتنتهي؛ استخدم دورة PDCA.
7. **Fact-based decision making** — القرارات مبنية على بيانات، مش آراء أو تخمين.

> **فخ الامتحان:** "Hierarchical, rigid decision-making" **مش** مبدأ من مبادئ TQM. الـ TQM بيفضّل التمكين والعمل الجماعي.

## 2. مين المسؤول عن الجودة في TQM؟

**الكل** — من الإدارة العليا لحد العاملين في الصف الأول. الـ TQM مش بيحط الجودة في قسم QC لوحده.

## 3. رواد الجودة (Quality gurus)

| الرائد | المساهمة الأساسية |
|---|---|
| **W. Edwards Deming** | دورة PDCA، و14 نقطة، وstatistical quality control؛ "quality is everyone's responsibility" |
| **Joseph Juran** | ثلاثية الجودة: **quality planning, quality control, quality improvement**؛ وروّج لمبدأ Pareto |
| **Philip Crosby** | "**Quality is free**"؛ و**zero defects**؛ وتكلفة عدم المطابقة |
| **Kaoru Ishikawa** | Fishbone diagram، وquality circles، وcompany-wide quality control في اليابان |
| **Genichi Taguchi** | Quality loss function؛ والتصميم للصلابة (design for robustness) |
| **Armand Feigenbaum** | صاغ مصطلح **total quality control**؛ والجودة وظيفة الكل |
| **Walter Shewhart** | اخترع **control chart**؛ والفكرة الأصلية لـ PDCA |

## 4. PDCA والتحسين المستمر

**Plan → Do → Check → Act** هو العمود الفقري لمبدأ التحسين المستمر في TQM. وكل لفة في الدورة بترفع المعيار، فالتحسين مش بينتهي.

## 5. أنظمة ومعايير الجودة

**عائلة ISO 9000** — معايير دولية لـ **quality management systems (QMS)**.

- **ISO 9001** — المعيار القابل للاعتماد (certifiable) لـ QMS، ومبني على process approach وcustomer focus.
- الاعتماد بيتطلب عمليات موثقة، وinternal audits، وmanagement review، وتحسين مستمر.
- ISO 9000 بتوفر المصطلحات والأسس؛ وISO 9001 بتحدد المتطلبات.

معايير تانية:

- **ISO 14000** — الإدارة البيئية.
- **ISO 45001** — الصحة والسلامة المهنية.
- **CMMI** — capability maturity model لعمليات البرمجيات.

## 6. ثقافة الجودة والتمكين

الـ TQM بينجح بس لما الثقافة تدعمه:

- **Leadership commitment** — الإدارة العليا لازم تقود، مش توافق بس.
- **Empowerment** — موظفي الصف الأول يقدروا يوقفوا الخط ويصلحوا المشاكل.
- **Teamwork وquality circles** — مجموعات صغيرة بتحل المشاكل مع بعض.
- **Training** — الكل محتاج الأدوات عشان يحسّن.
- **Recognition** — كافئ التحسين، مش الإنتاج بس.

## 7. TQM مقابل الإدارة التقليدية

| التقليدية | TQM |
|---|---|
| الجودة وظيفة قسم QC | الجودة وظيفة الكل |
| فحص في الآخر | منع من البداية |
| قرارات بالرأي أو بالرتبة | قرارات بالحقائق والبيانات |
| تركيز على الإنتاج قصير المدى | تركيز على العميل طويل المدى |
| لوم الأفراد | تحسين العملية |

## 8. فخاخ شائعة في الامتحان

- "الجودة مسؤولية قسم QC" **غلط** في ظل TQM.
- التركيز الأساسي لـ TQM هو **التحسين المستمر في كل جوانب المنظمة**.
- **Benchmarking** بيقارن بالمنافسين/قادة الصناعة.
- **Quality at the source** معناها إن الموظفين يكتشفوا ويصححوا العيوب في كل مرحلة، مش يفحصوا في الآخر بس.
- **Customer feedback** بيتستخدم لتحسين المنتجات والخدمات باستمرار، مش للوم الموظفين.`,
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
