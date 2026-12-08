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

المتطلب الغامض زي "المنتج لازم يكون سريع" بيبقى قابل للاختبار بس لما يتحول لحاجة قابلة للقياس: "نتائج البحث لازم تظهر في **أقل من ثانية**".

## 9. تصميم الـ Test Cases خطوة بخطوة

الـ test case محتاج **input** و**expected output** و**precondition**. ولاتنين من تقنيات الـ black-box بيعملوا معظم الشغل في اختيار الـ inputs.

**Equivalence partitioning** بتقسّم مجال الـ input لفئات المفروض تتصرف بنفس الطريقة؛ وممثل واحد من كل فئة يكفي.

لخانة age بتقبل **18 لـ 60**:

| الفئة | مثال | المتوقع |
|---|---|---|
| أقل من المدى | 10 | reject |
| داخل المدى | 30 | accept |
| أكبر من المدى | 70 | reject |
| غير رقمي | \`"abc"\` | reject |
| فاضي | \`""\` | reject |

**Boundary value analysis** بتضيف القيم *على* الحدود و*برّاها مباشرة*، لأن أخطاء off-by-one بتعيش هناك: **17، 18، 19، 59، 60، 61**.

دمج الاتنين بيدّي مجموعة صغيرة لكن قوية: \`17\` (تحت الحد)، \`18\` (الحد الأدنى)، \`19\` (جوه)، \`59\` (جوه الحد الأعلى)، \`60\` (الحد الأعلى)، \`61\` (فوق الحد)، زائد القيم غير الصحيحة والفاضية.

**ليه الحدود؟** المطور اللي كتب \`if (age > 18)\` بدل \`>= 18\` بيعمل نفس السلوك في كل القيم ما عدا 18. واختبار الحد هو الوحيد اللي بيكشف الغلطة دي. اختبار 25 و40 مش بيقولك حاجة عن الغلطة.

## 10. دورة حياة الـ Defect

الـ defect مش "اتصلح" لما المطور يغيّر الكود؛ هو بيمر بحالات:

    New → Assigned → Open (fixing) → Fixed → Retest → Verified → Closed
                                        ↓
                                    Reopened

- **New** — tester بيسجله بخطوات إعادة الإنتاج، والمتوقع مقابل الفعلي، والبيئة، والـ severity.
- **Assigned** — مطور بيبقى مسؤول عنه.
- **Fixed** — الكود اتغير، ومستني التحقق.
- **Retest** — الـ tester بيعيد نفس خطوات الإنتاج.
- **Reopened** — الإصلاح مشتغلش أو كسر حاجة تانية.
- **Closed** — اتأكد إنه اتصلح.

فيه حقلين بيتلخبطوا: **severity** هو *تأثير* العيب على النظام (بيحدده الـ tester/QA)، بينما **priority** هو *استعجال الإصلاح* (بيحدده مدير المشروع أو الـ business). كراش في تقرير نادر الاستخدام = **severity عالية، priority منخفضة**؛ وغلطة إملائية في اسم الشركة على الصفحة الرئيسية = **severity منخفضة، priority عالية**. الاتنين مستقلين، والامتحان بيسأل على ده بالظبط.

## 11. الـ Coverage خطوة بخطوة

خد الكود:

    if (x > 0) {
        a();
    }
    b();

- **Statement coverage** محتاج كل سطر يتنفّذ. اختبار واحد بـ \`x = 1\` بينفّذ \`a()\` و\`b()\` — **100% statement coverage**.
- **Branch coverage** محتاج كل نتيجة قرار. فمحتاج \`x = 1\` و\`x = -1\` عشان تاخد الفرعين true وfalse.
- **Path coverage** محتاج كل مسار في الـ control flow. مع \`if\` واحد فيه مسارين؛ ومع \`n\` من الـ \`if\`s المستقلة ممكن يوصل لـ \`2ⁿ\`.

الهرمية: **path ⊇ branch ⊇ statement**. يعني 100% statement coverage **مش** معناها 100% branch coverage، لكن 100% branch coverage معناها 100% statement coverage (للكود المنظم). دي خدعة امتحان مفضلة.

الـ coverage مقياس **white-box** لقد إيه الاختبارات لمست الكود. وهو مش بيقول حاجة عن تغطية *المتطلبات* — ممكن مجموعة اختبارات توصل 100% من الكود وتفوت ميزة كاملة ما اتكتبتش أصلًا.

## 12. QA وQC والـ Testing مقارنة

| السؤال | QA | QC | Testing |
|---|---|---|---|
| التركيز | **العملية** | **المنتج** | **التنفيذ** |
| الهدف | منع العيوب | اكتشاف العيوب | إيجاد failures |
| إمتى | على طول | بعد وجود output | لما يبقى فيه build |
| مثال | code review، process audit، تدريب | inspection، static analysis | تشغيل test cases |
| الطبيعة | proactive | reactive | reactive |

الـ testing نشاط **جوه QC**. والـ QC جزء **من QA** بالمعنى الواسع لنظام جودة. فالتداخل هو **QA ⊃ QC ⊃ testing** — سؤال بيتكرر باستمرار.

## 13. فخاخ الامتحان

- **QA بتمنع، QC بتكتشف.** ما تقولش إن QA "بتختبر المنتج"؛ الاختبار من حق QC.
- **Verification = تبني الحاجة صح (spec)؛ validation = تبني الحاجة الصح (احتياج المستخدم).**
- المراجعات والـ inspections **static** وبتنتمي لـ **verification**؛ وتشغيل السوفتوير **dynamic**.
- **Regression testing** مش "اختبار تاني للهو" — هي تأكيد إن التغيير ما كسرش حاجة.
- **Acceptance testing** بيعملها/بيشارك فيها **العميل**، وهي validation مش verification.
- Equivalence partitioning بتختبر **قيمة واحدة لكل فئة**؛ وboundary analysis بتختبر **الحدود**.
- **Severity ≠ priority.** الـ severity تأثير؛ والـ priority استعجال.
- **100% statement coverage مش بتضمن 100% branch coverage.**
- **Shift-left** معناها اختبار بدري، مش اختبارات أقل.
- العيب اللي بيتلاقى في **الإنتاج** بيكلف أكتر بكتير من نفسه لو اتلاقى في **المتطلبات**.
`,
    examples: [
      {
        title: 'Boundary tests that find off-by-one bugs',
        kind: 'problem',
        caption: 'Design a minimal suite for a length rule.',
        captionAr: 'صمّم مجموعة اختبارات صغيرة لقاعدة طول.',
        solution: `The rule: a username must be **8 to 20 characters** inclusive.

**Equivalence classes:**

| Class | Example | Expected |
|---|---|---|
| too short | "abc" | reject |
| valid | "student2026" | accept |
| too long | 21 characters | reject |
| empty | "" | reject |
| whitespace only | "        " | reject or trim first |

**Boundary values:** 7, 8, 9, 19, 20, 21.

The critical six tests are exactly those numbers. If the developer wrote \`if (len > 8 && len < 20)\`, every value except the boundaries behaves correctly, so testing "student2026" passes and the bug survives. Test **8** (valid but code rejects it) and **20** (valid but code rejects it) exposes the mistake immediately.

Two extras worth adding:

- **9** and **19** confirm the valid interior is not accidentally excluded.
- A **21-character** string checks the upper rejection, and **7** the lower rejection.

So a suite of six boundary values plus one representative per non-numeric/empty class gives strong coverage far cheaper than trying every length from 1 to 30.`,
        solutionAr: `القاعدة: اسم المستخدم لازم يكون **من 8 لـ 20 حرف** شاملًا الحدين.

**فئات التكافؤ:**

| الفئة | مثال | المتوقع |
|---|---|---|
| قصير أوي | "abc" | reject |
| صحيح | "student2026" | accept |
| طويل أوي | 21 حرف | reject |
| فاضي | "" | reject |
| مسافات بس | "        " | reject أو trim الأول |

**قيم الحدود:** 7، 8، 9، 19، 20، 21.

الاختبارات الستة الحرجة هما الأرقام دي بالظبط. لو المطور كتب \`if (len > 8 && len < 20)\`، كل القيم ما عدا الحدود بتتصرف صح، فاختبار "student2026" بينجح والغلطة بتعيش. اختبار **8** (صحيح لكن الكود بيرفضه) و**20** (صحيح لكن الكود بيرفضه) بيكشف الغلطة فورًا.

زيادتين تستاهلوا:

- **9** و**19** بيتأكدوا إن الجزء الصحيح الداخلي مش مستبعد بالغلط.
- نص **21 حرف** بيفحص الرفض الأعلى، و**7** الرفض الأدنى.

فمجموعة من ست قيم حدودية زائد ممثل لكل فئة غير رقمية/فاضية بتدّي تغطية قوية أرخص بكتير من تجربة كل طول من 1 لـ 30.`,
      },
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
| إزاي أجمع بيانات متسقة؟ | Check sheet |

## 7. Cp وCpk خطوة بخطوة

خلينا ماكينة تعبئة مواصفاتها **LSL = 495 ml وUSL = 505 ml**، ومتوسط العملية **μ = 502 ml**، والانحراف المعياري **σ = 1 ml**.

**Cp** بيقيس الانتشار بس:

    Cp = (505 − 495) / (6 × 1) = 10 / 6 = 1.67

الرقم ده ممتاز ظاهريًا، لكن العملية **مش متمركزة**: 502 أعلى من الهدف 500 بـ 2 ml.

**Cpk** بيقيس الناحية الأسوأ:

    upper side = (505 − 502) / (3 × 1) = 1.00
    lower side = (502 − 495) / (3 × 1) = 2.33
    Cpk = min(1.00, 2.33) = 1.00

فـ \`Cp = 1.67\` لكن \`Cpk = 1.00\`. العملية قادرة نظريًا لكن تمركزها سيئ، فالحد الأعلى في خطر. الحل هو **التمركز**، مش تقليل الانتشار.

العلاقة دايمًا \`Cpk ≤ Cp\`. وهما بيتساووا بس لما العملية تكون **متمركزة بالظبط** (\`μ\` في نص الحدين). الفجوة الكبيرة بينهم مشكلة تمركز؛ و\`Cp\` الصغير مشكلة انتشار.

قواعد تفسير تقريبية:

| Cpk | المعنى |
|---|---|
| < 1.00 | غير قادرة؛ بيتم إنتاج عيوب |
| 1.00 – 1.33 | حدّية |
| ≥ 1.33 | قادرة (الحد الأدنى الشائع) |
| ≥ 1.67 | جيدة |
| ≥ 2.00 | مستوى عالمي (Six Sigma قصير المدى) |

## 8. إشارات الـ Control Chart

نقطة واحدة برّا الحدود هي الإشارة الواضحة، لكن القواعد الكلاسيكية بترصد **أنماط** جوه الحدود كمان:

1. نقطة واحدة برّا UCL أو LCL.
2. **سبع نقط متتالية** على نفس ناحية خط المنتصف — إزاحة مستمرة.
3. **ست نقط متتالية** بتزيد أو تقل باطّراد — trend.
4. اتنين من تلات نقط متتالية قريبين من الحد (أبعد من 2σ).
5. دورة متكررة.

كل واحدة من دول بتشير لـ **special-cause variation**: العملية مابقاش يمكن التنبؤ بها، ولازم السبب يتلاقى.

الغلطة الشائعة إن أي نقطة جوه الحدود تتعامل كأنها "كويسة". العملية ممكن تبقى جوه الحدود ولسه بتنجرف ناحية الفشل؛ وده بالظبط اللي قواعد الـ run بتكتشفه.

**Common cause مقابل special cause والاستجابة الصح:**

| النوع | السبب | الاستجابة الصح |
|---|---|---|
| Common | متبني في العملية | غيّر **العملية** (التصميم، التدريب، المعدات) |
| Special | حدث محدد | لاقي واشيل **السبب ده** |

**Tampering** — إنك تعدّل عملية مستقرة ردًا على ضوضاء common-cause — بيزود الانتشار بدل ما يقلله. دي رسالة تجربة قمع Deming وسؤال مفاهيمي مفضل.

## 9. الـ Acceptance Sampling خطوة بخطوة

لوط فيه 1,000 وحدة بيتفحص بخطة بتسحب \`n = 50\` وتقبل اللوط لو اتلقى **≤ 2 معيبة**.

- لو معدل العيوب الحقيقي 1% (10 معيبة في اللوط)، المتوقع في العينة 0.5، فالرفض غير محتمل.
- لو المعدل الحقيقي 10% (100 معيبة)، المتوقع في العينة 5، فالرفض محتمل جدًا.

مفيش خطة مثالية، وعشان كده فيه خطرين:

- **Producer's risk (α)** — رفض لوط **جيد** (المنتج بيخسر).
- **Consumer's risk (β)** — قبول لوط **سيئ** (المستهلك بيخسر).

**AQL** هو مستوى الجودة اللي المفروض المنتج يورّده والخطة تقبله معظم الوقت. و**LTPD** هو المستوى السيئ اللي المفروض الخطة ترفضه معظم الوقت. زيادة حجم العينة \`n\` بتقلل **الخطرين** لكن بتزود تكلفة الفحص؛ وتشديد رقم القبول \`c\` بيقلل خطر المستهلك لكن بيزود خطر المنتج.

## 10. Pareto خطوة بخطوة

لنفترض سجل العيوب بيدّي:

| العيب | العدد | النسبة التراكمية |
|---|---|---|
| سعر غلط | 60 | 60% |
| صورة ناقصة | 20 | 80% |
| صفحة بطيئة | 10 | 90% |
| خطأ إملائي | 6 | 96% |
| أخرى | 4 | 100% |

أول سببين بيمثلوا **80% من كل العيوب** — قاعدة 80/20 شغالة. إصلاح "سعر غلط" و"صورة ناقصة" بيشيل أربعة أخماس المشكلة بجزء من المجهود. وعشان كده Pareto أداة **ترتيب أولويات**، ومش أداة سبب جذري: بتقولك *إيه* تهاجمه، مش *ليه* بيحصل. استخدم fishbone للـ *ليه*.

## 11. فخاخ الامتحان

- **Pareto بترتب الأولويات؛ وIshikawa بتلاقي السبب الجذري.** تبديلهم أشهر غلطة في أسئلة الأدوات.
- الـ Pareto chart **مرتب من الأكبر للأصغر**؛ والـ bar chart غير المرتب مش Pareto.
- **حدود التحكم مش حدود المواصفات.** حدود التحكم بتيجي من بيانات العملية (±3σ)؛ وحدود المواصفات بتيجي من العميل. العملية ممكن تكون تحت السيطرة ولسه بتطلع قطع خارج المواصفات.
- **Common cause → غيّر العملية؛ special cause → اشيل الحدث المحدد.**
- **Cp بتتجاهل التمركز؛ Cpk بتحسبه.** و\`Cpk ≤ Cp\` دايمًا.
- \`Cp\` عالي **مش** معناه العملية كويسة لو مش متمركزة.
- **Producer's risk = رفض لوط جيد؛ consumer's risk = قبول لوط سيئ.**
- **External failure** أغلى فئة تكلفة.
- **100% inspection** مش أفضل تلقائيًا — مكلف وبطيء وبرضه مش مثالي.
- رقم Six Sigma طويل المدى هو **3.4 DPMO**، مش 3.4%.
`,
    examples: [
      {
        title: 'Reading a control chart',
        kind: 'problem',
        caption: 'Decide whether the process is stable.',
        captionAr: 'قرر هل العملية مستقرة.',
        solution: `A control chart of daily defect counts shows \`UCL = 18\`, \`CL = 10\`, \`LCL = 2\`.

**Day-by-day readings:** 9, 11, 10, 12, 10, 11, 9, 10, 11, 19.

Step 1 — any point outside the limits? Day 10 is **19 > 18**, so yes. That is a **special cause**; the process is **out of statistical control**.

Step 2 — even without that point, check the run rules. Days 4–9 are 12, 10, 11, 9, 10, 11, all above 10, but that is six points, not seven, so the run rule is not yet triggered. Day 10 would have made it seven in a row above the centre line anyway.

**What to do:** stop and investigate day 10. Find the assignable cause (a new operator, a bad batch, a machine adjustment). Do **not** recalculate the limits or "smooth" the point away — that hides the signal.

**What not to do:** widen the limits so 19 fits. Control limits come from the process's natural variation; moving them to include an outlier is tampering and guarantees the problem recurs unnoticed.

Finally, distinguish control from specification: the chart says nothing about whether 19 defects is acceptable to the customer. That is a **specification** question, answered by a different limit.`,
        solutionAr: `Control chart لعدد العيوب اليومي بيوضح \`UCL = 18\`، \`CL = 10\`، \`LCL = 2\`.

**القراءات يوم بيوم:** 9، 11، 10، 12، 10، 11، 9، 10، 11، 19.

الخطوة 1 — فيه نقطة برّا الحدود؟ اليوم 10 هو **19 > 18**، أيوه. وده **special cause**؛ العملية **خارج السيطرة الإحصائية**.

الخطوة 2 — حتى من غير النقطة دي، افحص قواعد الـ run. الأيام 4–9 هي 12، 10، 11، 9، 10، 11، كلها فوق 10، لكن دي ست نقط مش سبعة، فقاعدة الـ run لسه ما اشتغلتش. واليوم 10 كان هيعملها سبعة متتالية فوق خط المنتصف برضه.

**تعمل إيه:** توقف وحقّق في اليوم 10. لاقي السبب القابل للتحديد (مشغّل جديد، دفعة سيئة، تعديل ماكينة). و**ما** تعيد حساب الحدود أو "تنعّم" النقطة — ده بيخفي الإشارة.

**ما تعملوش:** توسّع الحدود عشان 19 تدخل. حدود التحكم بتيجي من التباين الطبيعي للعملية؛ تحريكها عشان تشيل outlier هو tampering وبيضمن تكرار المشكلة من غير ما حد يلاحظ.

وأخيرًا، فرّق بين التحكم والمواصفات: الشارت مش بيقول حاجة عن هل 19 عيب مقبول للعميل. دي مسألة **specification**، وبتتجاوب بحد تاني.`,
      },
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

## 6. Value-added مقابل Non-value-added خطوة بخطوة

في أي value stream map كل خطوة بتكون واحدة من تلاتة:

- **Value-added (VA)** — العميل يدفع فيها، وبتتعمل صح من أول مرة، وبتغيّر المنتج.
- **Non-value-added (NVA)** — هدر صافي؛ والعميل عمره ما يدفع فيه.
- **Necessary NVA** — هدر بتفرضه التكنولوجيا أو التنظيم الحالي (فحص، شيكات امتثال).

عملية تذكرة دعم:

| الخطوة | الوقت | النوع |
|---|---|---|
| العميل بيكتب التذكرة | 5 دقائق | VA |
| الانتظار في الطابور | 240 دقيقة | NVA (waiting) |
| الوكيل بيحقق | 20 دقيقة | VA |
| التذكرة اتحوّلت مرتين | 60 دقيقة | NVA (motion/handoff) |
| الوكيل بيرد | 10 دقائق | VA |

**Lead time** = 5 + 240 + 20 + 60 + 10 = **335 دقيقة**.  
**Value-added time** = 5 + 20 + 10 = **35 دقيقة**.

    Process cycle efficiency = VA time / lead time = 35 / 335 ≈ 10.4%

يعني تقريبًا **90% من الوقت المنقضي هدر**، وأغلبه انتظار. الـ Lean هيهاجم الطابور (pull system وWIP limits) والتحويلات قبل ما يطلب من حد يشتغل أسرع. دي الفكرة المركزية في Lean: **إزالة الهدر أفضل من تسريع الشغل**.

## 7. Takt Time وLittle's Law خطوة بخطوة

**Takt time** هي الإيقاع اللي العملية لازم تحافظ عليه عشان تلبي الطلب:

    takt time = available production time / customer demand

فريق دعم شغال **8 ساعات = 480 دقيقة** في اليوم وبيستقبل **120 تذكرة** يوميًا:

    takt time = 480 / 120 = 4 دقائق لكل تذكرة

الفريق لازم يخلص تذكرة كل 4 دقائق في المتوسط. لو الإيقاع الفعلي تذكرة كل 6 دقائق، الـ backlog بيكبر 40 تذكرة يوميًا، مهما كان الأفراد بيشتغلوا بجد.

**Little's Law** بيربط الـ work in progress والـ throughput والـ lead time:

    WIP = throughput × lead time

لو فيه 60 تذكرة مفتوحة (WIP) والفريق بيخلص 30 في اليوم (throughput)، متوسط الـ lead time = \`60 / 30 = 2 يوم\`. عشان تنصّف الـ lead time تقدر تضاعف الـ throughput أو **تنصّف الـ WIP**. والـ Kanban بيعمل التانية، وهي عادةً أرخص.

## 8. الهدر الثمانية في الواقع

| الهدر | مثال في السوفتوير/المكتب |
|---|---|
| **Defects** | bugs، rework، فواتير غلط |
| **Overproduction** | بناء features محدش طلبها |
| **Waiting** | موافقات، طوابير، builds متوقفة |
| **Non-utilised talent** | تجاهل أفكار الـ testers والمطورين |
| **Transportation** | تحويل الشغل بين الإدارات |
| **Inventory** | backlogs ضخمة، وشغل مش مكتمل |
| **Motion** | التنقل بين الأدوات، والبحث عن الملفات |
| **Extra processing** | تقارير محدش بيقراها، وموافقات مكررة |

الحفظ بـ **DOWNTIME**. لاحظ إن أكبر هدر في الخدمات عادةً **waiting**، وفي التصنيع غالبًا **inventory** — والاتنين شكل من الشغل المنتظر في طوابير.

## 9. DMAIC على حالة صغيرة

فريق اتقاله "تأكيد الأوردرات أونلاين بياخد وقت طويل".

- **Define** — الهدف تقليل وقت التأكيد من 30 دقيقة لأقل من 5 دقائق في 95% من الأوردرات؛ ومتطلب العميل إيميل تأكيد سريع. والـ project charter بيحدد النطاق والفريق والموعد.
- **Measure** — اجمع timestamps لـ 500 أوردر: الوسيط 28 دقيقة، و60% من التأخير بين موافقة الدفع وطابور المخزن. وتحسب الـ \`Cpk\` الأساسي مقابل هدف 5 دقائق.
- **Analyse** — fishbone وPareto بيوضحوا إن السبب الأكبر هو **جرد مخزون يدوي** بيعمله شخص واحد على دفعات كل 20 دقيقة.
- **Improve** — أتمت الجرد وخليه يتطلق لكل أوردر؛ واعمل pilot على فئة منتج واحدة.
- **Control** — ضيف control chart لوقت التأكيد، ووثّق الإجراء الجديد، وحط تنبيه لما الوسيط يعدّي 6 دقائق.

فيه ميزتين بيخلوا ده Six Sigma مش تحسين عادي: إنه **data-driven في كل مرحلة**، وإن مرحلة **Control** بتمنع المكسب من التلاشي. وتخطي الـ Control أشهر سبب لاختفاء التحسينات.

## 10. اختيار المنهجية

| الحالة | المنهجية |
|---|---|
| العملية موجودة وفيها تباين/عيوب | **DMAIC** |
| العملية لسه مش موجودة، أو محتاجة إعادة تصميم | **DMADV (DFSS)** |
| Lead times طويلة، طوابير، WIP كتير، وبيانات عيوب قليلة | **Lean** (VSM، Kanban) |
| الهدر والتباين الاتنين خطيرين | **Lean Six Sigma** |
| تحسين ثقافي بمشاركة الكل | **TQM / Kaizen** |

سؤال اختبار مفيد: *"هل العملية موجودة؟"*. لو أيوه، حسّنها بـ DMAIC؛ ولو لأ، صمّمها بـ DMADV. ولو البيانات أغلبها عن **الوقت** مش العيوب، فأدوات Lean عادةً تيجي الأول.

## 11. فخاخ الامتحان

- Kaizen **مستمر وصغير وتدريجي** — مش تغيير كبير لمرة واحدة.
- الـ Benchmarking بيقارن بـ **الأفضل**، مش بماضيك أنت.
- DMAIC لـ **تحسين** عملية موجودة؛ وDMADV لـ **تصميم** عملية جديدة.
- هدف Six Sigma هو **3.4 DPMO**، مش صفر عيوب حرفياً.
- Lean بيشيل **الهدر**؛ وSix Sigma بيشيل **التباين**.`,
    examples: [
      {
        title: 'Process cycle efficiency and Little\'s Law',
        kind: 'problem',
        caption: 'Quantify waste and predict lead time.',
        captionAr: 'قِس الهدر وتوقّع الـ lead time.',
        solution: `An onboarding process has these steps:

| Step | Time | Type |
|---|---|---|
| HR collects documents | 15 min | VA |
| Waiting for approval | 180 min | NVA |
| IT creates accounts | 20 min | VA |
| Rework because a form was wrong | 40 min | NVA |
| Manager signs off | 5 min | VA |

**Lead time** = 15 + 180 + 20 + 40 + 5 = **260 min**.  
**VA time** = 15 + 20 + 5 = **40 min**.

    PCE = 40 / 260 ≈ 15.4%

So **84.6% of the elapsed time is waste**. The two biggest targets are the 180-minute approval wait and the 40-minute rework, and both are classic Lean targets: a queue and a defect.

**Little's Law:** if 52 onboarding cases are open (WIP) and the team completes 13 per week (throughput), then

    lead time = WIP / throughput = 52 / 13 = 4 weeks

To reach a 2-week lead time, either double throughput (hard: more people) or cut WIP to 26 (cheap: limit how many cases start at once). Lean prefers the second because starting less work finishes more of it.

Takt time, if demand is 65 cases per week and the team has 40 working hours: \`40 / 65 ≈ 37 min\` per case. The current effective pace is \`40 / 13 ≈ 185 min\` per case, so demand far exceeds capacity — a queue is inevitable until capacity or demand changes.`,
        solutionAr: `عملية onboarding فيها الخطوات دي:

| الخطوة | الوقت | النوع |
|---|---|---|
| HR بيجمع المستندات | 15 دقيقة | VA |
| انتظار الموافقة | 180 دقيقة | NVA |
| IT بيعمل الحسابات | 20 دقيقة | VA |
| Rework بسبب فورم غلط | 40 دقيقة | NVA |
| المدير بيوقّع | 5 دقائق | VA |

**Lead time** = 15 + 180 + 20 + 40 + 5 = **260 دقيقة**.  
**VA time** = 15 + 20 + 5 = **40 دقيقة**.

    PCE = 40 / 260 ≈ 15.4%

يعني **84.6% من الوقت المنقضي هدر**. وأكبر هدفين هما انتظار الموافقة 180 دقيقة والـ rework 40 دقيقة، والاتنين أهداف Lean كلاسيكية: طابور وعيب.

**Little's Law:** لو فيه 52 حالة onboarding مفتوحة (WIP) والفريق بيخلص 13 في الأسبوع (throughput)، يبقى

    lead time = WIP / throughput = 52 / 13 = 4 أسابيع

عشان توصل لـ lead time أسبوعين، إما تضاعف الـ throughput (صعب: ناس أكتر) أو تقلّل الـ WIP لـ 26 (رخيص: حدّد عدد الحالات اللي تبدأ في نفس الوقت). والـ Lean بيفضّل التانية لأن بدء شغل أقل بيخلّص شغل أكتر.

والـ takt time، لو الطلب 65 حالة في الأسبوع والفريق عنده 40 ساعة عمل: \`40 / 65 ≈ 37 دقيقة\` لكل حالة. والإيقاع الفعلي الحالي \`40 / 13 ≈ 185 دقيقة\` لكل حالة، فالطلب بيفوق الطاقة بكتير — والطابور حتمي لحد ما الطاقة أو الطلب يتغير.`,
      },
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

## 8. Deming بتفصيل أكتر

رسالة Deming إن **معظم مشاكل الجودة في النظام، مش في العامل**. نقاطه الـ 14 بتشمل:

- اصنع **constancy of purpose** للتحسين.
- **بلاش الاعتماد على الفحص** — ابني الجودة في المنتج.
- **حسّن باستمرار** نظام الإنتاج والخدمة.
- **وفّر التدريب** و**القيادة**.
- **اطرد الخوف** عشان الناس تبلّغ عن المشاكل.
- **اكسر الحواجز بين الإدارات**.
- **شيل الشعارات والأهداف** اللي بتلوم العمال على عيوب النظام.

**"deadly diseases"** بتاعته تشمل الإدارة بالأرقام بس، والتركيز على الربح قصير المدى، وتنقل المديرين.

Deming كمان قال إن **حوالي 85–94% من المشاكل نظامية**، ونسبة صغيرة بس تُنسب للعامل الفرد. وعشان كده لوم الناس ظالم وغير فعّال.

**System of Profound Knowledge** بتاعه فيه أربع أجزاء: تقدير النظام، ومعرفة التباين، ونظرية المعرفة، وعلم النفس. وده بيفسّر ليه **التدخل (tampering)** في عملية مستقرة بيوحّش النتيجة — نفس فكرة تجربة القمع.

Deming استخدم **PDSA** (Plan-Do-Study-Act)؛ و"Study" أفضل من "Check" لأن الهدف التعلم، مش الفحص بس. والـ PDCA والـ PDSA نفس الدورة بتركيز مختلف.

## 9. ثلاثية Juran خطوة بخطوة

Juran بيصوّر إدارة الجودة كتلات عمليات متشابكة:

| العملية | السؤال | النشاط |
|---|---|---|
| **Quality planning** | إيه احتياجات العميل والأهداف؟ | حدد المواصفات وصمّم العملية |
| **Quality control** | هل بنحقق الأهداف دلوقتي؟ | قِس، قارن بالمعيار، اتحرك على الفجوة |
| **Quality improvement** | إزاي نرفع المعيار؟ | لاقي مشاريع، شخّص الأسباب، نفّذ الحلول |

مطبقة على كول سنتر هدفه "80% من المكالمات تترد عليها في 20 ثانية":

1. **Planning** — استطلع آراء العملاء، حدد هدف الـ 20 ثانية، صمّم التوزيع والتوجيه.
2. **Control** — راقب معدل الرد اليومي؛ ولما يقل عن 80%، حقق في اليوم ده.
3. **Improvement** — مشروع بيكتشف إن قائمة الـ IVR بتسبب 30% من التخلي؛ بسّطها وارفع المعيار لـ 90%.

لاحظ النقطة الدقيقة: **الـ control بيخليك عند المعيار الحالي؛ والـ improvement بيرفع المعيار**. فريق بيعمل control بس عمره ما هيتحسن، وفريق بيعمل improvement من غير control هيرجع لورا.

Juran كمان نشر **مبدأ Pareto** ("the vital few and the trivial many")، وعشان كده رسوم Pareto بتتربط باسمه رغم إن الملاحظة الأصلية للاقتصادي Pareto.

## 10. Crosby وتكلفة الجودة خطوة بخطوة

شعار Crosby **"quality is free"** مش معناه إن الجودة ببلاش. معناه إن **تكلفة المنع أقل من تكلفة عدم المطابقة (non-conformance)**، فالجودة بتدفع تمنها بنفسها.

خد مصنع:

| البند | التكلفة السنوية |
|---|---|
| Rework وscrap (internal failure) | 400,000 |
| warranty وreturns (external failure) | 350,000 |
| الفحص والاختبار (appraisal) | 150,000 |
| التدريب والمنع (prevention) | 50,000 |
| **إجمالي تكلفة الجودة** | **950,000** |

تكاليف الفشل هي **750,000 من 950,000 (79%)**. لو صرفت **200,000** زيادة على المنع ونصّفت تكاليف الفشل، توفّر **375,000** — مكسب صافي **175,000**. دي الحسابات ورا "quality is free": التوفير بيكسب المصروف.

**Zero defects** بتاعة Crosby هي *معيار*، مش توقع. معناها "الهدف المقبول الوحيد هو تعملها صح من أول مرة"، بدل "مستويات جودة مقبولة" بتخصص ميزانية للغلط. والامتحان بيسأل كتير هل zero defects معناها إن العيوب مستحيلة حرفيًا — لأ؛ هي **هدف وعقلية**.

## 11. الـ Gurus في لمحة

| Guru | الفكرة المميزة | دليل الامتحان |
|---|---|---|
| **Deming** | PDCA/PDSA، 14 نقطة، التحكم الإحصائي | "drive out fear"، "constancy of purpose" |
| **Juran** | ثلاثية الجودة، Pareto | "planning, control, improvement" |
| **Crosby** | Quality is free، zero defects | "cost of non-conformance" |
| **Ishikawa** | Fishbone، quality circles | "cause-and-effect diagram" |
| **Taguchi** | Quality loss function، robust design | "loss to society" |
| **Feigenbaum** | Total quality control | "quality is everyone's job" |
| **Shewhart** | Control chart، أصل PDCA | "statistical process control" |

**Quality loss function** بتاعة Taguchi تستاهل سطر: أي انحراف عن الهدف بيسبب خسارة، حتى جوه حدود المواصفات. القطعة عند حد التفاوت مش "زي" اللي عند الهدف — والخسارة بتزيد تربيعيًا مع الانحراف. وده يعارض الرأي التقليدي "جوه الحدود = مثالي".

## 12. ISO 9001 والاعتماد

عائلة **ISO 9000** مجموعة معايير دولية لإدارة الجودة:

- **ISO 9000** — الأساسيات والمصطلحات (مفاهيم، مش متطلبات).
- **ISO 9001** — **المتطلبات** اللي نظام إدارة الجودة لازم يحققها؛ وهي اللي المنظمات بتتعمد ضدها.
- **ISO 9004** — إرشاد للنجاح المستدام (أوسع من الاعتماد).

ISO 9001 مبنية على سبعة مبادئ قريبة من TQM: التركيز على العميل، والقيادة، ومشاركة الناس، ومدخل العملية، والتحسين، واتخاذ القرار المبني على الأدلة، وإدارة العلاقات.

دورة الاعتماد:

1. **Gap analysis** وتوثيق العمليات.
2. **Internal audit** ضد المعيار.
3. **Management review** لنظام الجودة.
4. **Stage 1 audit** (جاهزية التوثيق) من جهة خارجية.
5. **Stage 2 audit** (أدلة التنفيذ) — والاعتماد لو نجحت.
6. **Surveillance audits** كل سنة و**recertification** كل تلات سنين.

نقطتين للامتحان: الاعتماد **مش ضمان لجودة المنتج** — هو بيشهد إن *نظام الإدارة* مطابق؛ وISO 9000 **مش** نفس ISO 9001 (واحدة مصطلحات والتانية متطلبات).

## 13. Quality at the Source

**Quality at the source** معناها إن اللي بيعمل الشغل يفحصه **فورًا**، عند النقطة اللي ممكن يتولد فيها العيب، بدل الاعتماد على فحص نهائي.

- المطور بيشغّل الاختبارات قبل الـ commit، مش عند الـ release بس.
- العامل بيفحص أول قطعة ويوقف الخط عند العيب (**jidoka**).
- موظف الكول سنتر بيتأكد من بيانات العميل أثناء المكالمة، مش في مراجعة بعدها.

ليه بتشتغل: **تكلفة العيب بتكبر** مع بُعده عن مصدره. خطأ متطلب اتلاقى في المراجعة بيكلف دقائق؛ ونفس الخطأ في الإنتاج بيكلف أيام وسمعة. والفحص في الآخر أغلى نقطة اكتشاف ممكنة، وبيسمح إن عيوب تتبني **فوق** عيوب أقدم.

وده كمان الرابط بين TQM وفئات تكلفة الجودة: نقل المجهود **شمال**، ناحية المنع، بيقلل الـ internal والـ external failure.

## 14. فخاخ شائعة في الامتحان

- "الجودة مسؤولية قسم QC" **غلط** في ظل TQM.
- التركيز الأساسي لـ TQM هو **التحسين المستمر في كل جوانب المنظمة**.
- **Benchmarking** بيقارن بالمنافسين/قادة الصناعة.
- **Quality at the source** معناها إن الموظفين يكتشفوا ويصححوا العيوب في كل مرحلة، مش يفحصوا في الآخر بس.
- **Customer feedback** بيتستخدم لتحسين المنتجات والخدمات باستمرار، مش للوم الموظفين.`,
    examples: [
      {
        title: 'Is prevention worth the spend?',
        kind: 'problem',
        caption: 'Compare cost-of-quality categories.',
        captionAr: 'قارن فئات تكلفة الجودة.',
        solution: `A software company reports:

| Category | Annual cost |
|---|---|
| Prevention (training, reviews, standards) | 40,000 |
| Appraisal (testing, audits) | 60,000 |
| Internal failure (rework, hotfixes before release) | 150,000 |
| External failure (outages, refunds, churn) | 250,000 |
| **Total** | **500,000** |

**Step 1 — share of failure.** Failure costs are \`150,000 + 250,000 = 400,000\`, which is **80%** of the total. Only 20% is spent preventing and detecting.

**Step 2 — a proposal.** Add 80,000 to prevention (better reviews and automated tests). Suppose this halves internal failure (save 75,000) and cuts external failure by 30% (save 75,000):

    extra spend = 80,000
    saving      = 150,000
    net benefit = +70,000

The company spends more on quality and **lowers total cost** — the literal meaning of Crosby's "quality is free".

**Step 3 — the exam reasoning.** Why not simply spend 400,000 more on appraisal (test everything)? Because appraisal **detects** defects after they are created; it does not stop them. Prevention is the only category that reduces the number of defects, so it attacks both failure categories at once. External failure is the most expensive per defect, which makes prevention even more attractive.

A good answer names the categories, shows the arithmetic, and states the rule: **prevention reduces total cost; failure increases it.**`,
        solutionAr: `شركة سوفتوير بتقرير:

| الفئة | التكلفة السنوية |
|---|---|
| Prevention (تدريب، مراجعات، معايير) | 40,000 |
| Appraisal (اختبار، مراجعات) | 60,000 |
| Internal failure (rework، hotfixes قبل الإصدار) | 150,000 |
| External failure (انقطاعات، استردادات، فقدان عملاء) | 250,000 |
| **الإجمالي** | **500,000** |

**الخطوة 1 — نسبة الفشل.** تكاليف الفشل = \`150,000 + 250,000 = 400,000\`، وده **80%** من الإجمالي. بس 20% بيتصرف على المنع والاكتشاف.

**الخطوة 2 — اقتراح.** ضيف 80,000 على الـ prevention (مراجعات أفضل واختبارات آلية). لو ده نصّف الـ internal failure (توفير 75,000) وقلّل الـ external failure بـ 30% (توفير 75,000):

    extra spend = 80,000
    saving      = 150,000
    net benefit = +70,000

الشركة بتصرف أكتر على الجودة و**بتقلل التكلفة الإجمالية** — المعنى الحرفي لـ "quality is free" بتاعة Crosby.

**الخطوة 3 — منطق الامتحان.** ليه ما نصرفش 400,000 زيادة على الـ appraisal (نختبر كل حاجة)؟ لأن الـ appraisal **بيكتشف** العيوب بعد ما اتخلقت؛ مش بيمنعها. والـ prevention هي الفئة الوحيدة اللي بتقلل عدد العيوب، فهي بتهاجم فئتي الفشل مع بعض. والـ external failure أغلى لكل عيب، وده بيخلي الـ prevention أكتر جاذبية.

الإجابة الكويسة بتسمّي الفئات، وتوضح الحساب، وتقول القاعدة: **prevention بتقلل التكلفة الإجمالية؛ والفشل بيزوّدها.**`,
      },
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
