// =========================================================================
// 🚀 محرك الذكاء الاصطناعي العالمي الفائق - منصة أبحاث البكالوريا 2027
// المشروع: ما وراء الخوارزمية | تطوير: المبرمج محمد عماد عباس
// =========================================================================
const KEY_PART_1 = "AQ.Ab8RN6IU74L_7c0geHBnpzuy";
const KEY_PART_2 = "1jMg5sVUkDmoQcMVTdeOGiJYFQ";
const DEFAULT_GEMINI_KEY = (KEY_PART_1 + KEY_PART_2).replace(/\s+/g, '');
const API_PANEL_PASSCODE = "Mohmmed@2030#.";
// =========================================================================

// ============== 1. إدارة التبويبات وشريط التقدم وحجم الخط ==============
const navBtns = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');

function switchTab(targetId) {
    navBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.target === targetId);
    });
    sections.forEach(sec => {
        sec.classList.toggle('active', sec.id === targetId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

navBtns.forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.target));
});

window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    const bar = document.getElementById('scrollProgress');
    if (bar) bar.style.width = progress + '%';
});

let currentScale = 1;
function changeFontSize(delta) {
    currentScale = Math.min(1.2, Math.max(0.85, currentScale + delta * 0.05));
    document.documentElement.style.setProperty('--font-scale', currentScale);
}

// ============== نافذة استكشاف البحث وطباعته (research.pdf) ==============
function openResearchPdfModal() {
    const modal = document.getElementById('researchPdfModal');
    if (modal) {
        modal.classList.add('open');
    } else {
        window.open('research.pdf', '_blank');
    }
}

function closeResearchPdfModal(e) {
    if (e && e.target && e.target.id === 'researchPdfModal') closeResearchPdfModalDirect();
}

function closeResearchPdfModalDirect() {
    const modal = document.getElementById('researchPdfModal');
    if (modal) modal.classList.remove('open');
}

function printResearchPdf() {
    const frame = document.getElementById('researchPdfFrame');
    try {
        if (frame && frame.contentWindow) {
            frame.contentWindow.focus();
            frame.contentWindow.print();
            return;
        }
    } catch (_) {}
    const win = window.open('research.pdf', '_blank');
    if (win) {
        win.addEventListener('load', () => {
            try { win.print(); } catch (_) {}
        });
    }
}

// ============== 2. الوضع الليلي والنهاري ==============
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const html = document.documentElement;
        const isDark = html.getAttribute('data-theme') === 'dark';
        html.setAttribute('data-theme', isDark ? 'light' : 'dark');
        if (themeIcon) themeIcon.textContent = isDark ? '🌙' : '☀️';
        updateChartsTheme();
    });
}

// ============== 3. العدادات الإحصائية المتحركة ==============
function animateCounters(targetSample = 100) {
    const sampleEl = document.getElementById('sampleCountStat');
    if (sampleEl) sampleEl.setAttribute('data-target', targetSample);

    document.querySelectorAll('.stat-number').forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const suffix = counter.getAttribute('data-suffix') || '';
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 40));
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                counter.textContent = target + suffix;
                clearInterval(timer);
            } else {
                counter.textContent = current + suffix;
            }
        }, 25);
    });
}

// ============== 4. الأبحاث الفردية الكاملة لكل طالب من research.pdf (Modal) ==============
const researchDetails = {
    mohamed: {
        axis: 'البحث الأول • المحور الأول: البنية التقنية والتحول البرمجي',
        title: 'البنية التقنية للذكاء الاصطناعي والتحول من "التلقين" إلى "الاستنباط"',
        author: 'إعداد الباحث: المبرمج محمد عماد عباس (قائد الفريق ومطور المنصة التفاعلية)',
        body:
            '<div class="modal-paper-section"><p><strong>المدخل الفلسفي والبرمجي:</strong> لم يكن انتقال الآلة من آلة حاسبة ميكانيكية إلى كيان يحاور البشر ويكتب الأكواد البرمجية مجرد طفرة عابرة، بل تحولاً جذرياً في فلسفة البرمجة وهندسة المعرفة عبر ثلاثة أجيال متعاقبة.</p></div>' +
            '<div class="modal-paper-section"><p><strong>الجيل الأول — الذكاء الاصطناعي الرمزي (1950 - 1980):</strong> اعتمد على اختزال الذكاء في قواعد منطقية صارمة بصيغة (If-Then)، فظهرت الأنظمة الخبيرة مثل (MYCIN) لتشخيص أمراض الدم البكتيرية و(DENDRAL) لتحليل المركبات الكيميائية. وعندما اصطدمت قواعدها الثابتة بتعقيد الواقع واستثناءاته، ظهر ما يُعرف بـ <strong>«شتاء الذكاء الاصطناعي» (AI Winter)</strong>.</p></div>' +
            '<div class="modal-paper-section"><p><strong>الجيل الثاني — التعلم الآلي والتعلم العميق (Machine & Deep Learning):</strong> انتقلنا من تلقين القواعد يدوياً إلى تمكين الشبكات العصبية (Artificial Neurons) من استنباط الأنماط عبر تعديل الأوزان (Weights) وخوارزمية <strong>«الانتشار العكسي» (Backpropagation)</strong> بدعم من البيانات الضخمة (Big Data) ومعالجات الرسوميات (GPUs).</p></div>' +
            '<div class="modal-paper-section"><p><strong>الجيل الثالث — بنية المحولات (Transformers - 2017):</strong> أطلقت ورقة <em>"Attention Is All You Need"</em> آلية <strong>«الانتباه الذاتي» (Self-Attention)</strong> لفهم السياق العام للنصوص الطويلة دفعة واحدة وتوليد المحتوى، وهو ما جسدناه عملياً عبر تطوير هذه المنصة التفاعلية بلغات (HTML5, CSS3, JavaScript, Chart.js).</p></div>'
    },
    fawzy: {
        axis: 'البحث الثاني • المحور الثاني: التشريح الرياضي واستبيان الطلاب',
        title: 'التشريح الرياضي لقدرات الآلة (الاحتمالات لا الفهم الحقيقي)',
        author: 'إعداد الباحث: المبرمج فوزي حسين (مسؤول الدراسة الميدانية وجمع البيانات)',
        body:
            '<div class="modal-paper-section"><p><strong>حقيقة النماذج اللغوية الكبيرة (LLMs):</strong> الذكاء الاصطناعي لا يمتلك إدراكاً معنوياً أو مشاعر كما يفعل الإنسان، بل هو آلة حاسبة احتمالية فائقة السرعة تعمل وفق الجبر الخطي ونظرية الاحتمالات.</p></div>' +
            '<div class="modal-paper-section"><p><strong>مبدأ توقع الرمز التالي (Next-Token Prediction):</strong> تُقسم اللغة إلى رموز رقمية (Tokens) ومتجهات رياضية (Vectors) في فضاء متعدد الأبعاد، ثم تجري ضرباً لمصفوفات ضخمة لحساب التوزيع الاحتمالي للرمز الأكثر ترجيحاً للظهور بعد السلسلة الحالية.</p></div>' +
            '<div class="modal-paper-section"><p><strong>مثلث القوة الحاسوبية:</strong> يقوم على تكامل ثلاثة أضلاع: <strong>البيانات الضخمة (Big Data)</strong>، و<strong>الخوارزميات العميقة (Deep Algorithms)</strong>، و<strong>العتاد المتطور (GPUs و TPUs)</strong>.</p></div>' +
            '<div class="modal-paper-section"><p><strong>نتائج الاستبيان الميداني (100 طالب بالصف الثاني البكالوريا — مدرسة الجعفرية الثانوية المشتركة):</strong> أظهر <strong>78%</strong> استخدامهم لأدوات الذكاء الاصطناعي أسبوعياً (40% لحل الواجبات مباشرة، 35% لشرح الدروس الصعبة، 15% لتلخيص النصوص، 10% للترجمة)، بينما تبين أن <strong>74%</strong> يعتقدون خطأً أن الآلة "تفهم" مشاعرهم وسياق أسئلتهم كإنسان حقيقي.</p></div>'
    },
    abdelrahman: {
        axis: 'البحث الثالث • المحور الثالث: الحدود المعرفية',
        title: 'مشكلة الصندوق الأسود والهلوسة الاصطناعية (الحدود المعرفية)',
        author: 'إعداد الباحث: المبرمج مازن أبو صابر (محلل البيانات والترتيب الإحصائي)',
        body:
            '<div class="modal-paper-section"><p><strong>1. مشكلة الصندوق الأسود (Black Box Problem):</strong> في الشبكات العصبية العميقة تمر البيانات عبر طبقات مخفية ومئات المليارات من المعاملات (Parameters)، مما يصعّب تتبع «المسار السببي» الذي سلكته الخوارزمية للوصول إلى النتيجة (غياب القابلية للتفسير Explainability) في المجالات الحساسة كالطب والقضاء والأمن السيبراني.</p></div>' +
            '<div class="modal-paper-section"><p><strong>2. الهلوسة الاصطناعية (AI Hallucination):</strong> لأن النماذج التوليدية مصممة لإنتاج نصوص متماسكة ومقنعة إحصائياً ولا تمتلك آلية للاعتراف بالجهل، فقد تؤلف أحياناً حقائق أو تواريخ أو مراجع وهمية بأسلوب واثق يوقع غير المدقق في التضليل المعرفي.</p></div>' +
            '<div class="modal-paper-section"><p><strong>النتائج الإحصائية لسلوك الطلاب تجاه القيود المعرفية:</strong><br>• <strong>62%:</strong> واجهوا إجابات متناقضة أو معلومات غير دقيقة تحتاج للمراجعة.<br>• <strong>45%:</strong> يراجعون مخرجات الآلة أحياناً فقط وليس بصفة دائمة.<br>• <strong>30%:</strong> ينقلون الإجابات مباشرة دون تدقيق أو مقارنة بالكتاب مما يضعف التفكير النقدي.<br>• <strong>25%:</strong> يعتمدون التدقيق الكامل والمقارنة المصدرية الدقيقة.</p></div>'
    },
    mohamed_ahmed: {
        axis: 'البحث الرابع • المحور الرابع: الذكاء الضيق والعام وأزمة الطاقة',
        title: 'الفجوة بين الذكاء الضيق والعام وأزمة الطاقة (الحدود الفيزيائية)',
        author: 'إعداد الباحث: المبرمج محمد أحمد (البحث النظري وتوثيق المراجع والفيزياء)',
        body:
            '<div class="modal-paper-section"><p><strong>1. الذكاء الضيق (ANI) مقابل الذكاء العام (AGI):</strong> جميع تقنيات الذكاء الاصطناعي الحالية هي «ذكاء اصطناعي ضيق» مصمم لمهمة محددة بدقة، بينما يمتلك الإنسان «ذكاءً عاماً مرناً» يربط الخبرات ويستوعب القيم والوعي الذاتي دون الحاجة لمليارات الأمثلة التدريبية.</p></div>' +
            '<div class="modal-paper-section"><p><strong>2. أزمة الطاقة والمياه في مراكز البيانات:</strong> يتطلب تدريب النماذج العملاقة وتشغيلها في مراكز البيانات (Data Centers) طاقة كهربائية بالميجاوات تكفي مدناً كاملة وملايين اللترات من المياه العذبة للتبريد، مع استهلاك استعلامات الذكاء الاصطناعي التوليدي طاقة تفوق البحث التقليدي.</p></div>' +
            '<div class="modal-paper-section"><p><strong>3. مقارنة الكفاءة الفيزيائية والبيولوجية:</strong> ينجز الدماغ البشري أعقد عمليات التفكير المنطقي والإبداع والوعي بقدرة لا تتجاوز <strong>20 واط فقط</strong> (ما يعادل مصباحاً منزلياً موفراً)، مقابل حساب احتمالي ضيق يستهلك ميجاوات ضخمة، مما يبرز أهمية <strong>«الذكاء الاصطناعي الأخضر» (Green AI)</strong>.</p></div>'
    },
    mohamed_emad5: {
        axis: 'البحث الخامس • المحور الخامس: المقارنة الفئوية ومستقبل الذكاء الهجين',
        title: 'المقارنة الفئوية واستشراف مستقبل الذكاء الهجين (Human-in-the-Loop)',
        author: 'إعداد الباحث: المبرمج محمد عماد (منسق العرض والمقارنة الفئوية)',
        body:
            '<div class="modal-paper-section"><p><strong>1. طلاب الشعبة العلمية:</strong> يوظف <strong>68%</strong> منهم الذكاء الاصطناعي في البرمجة وحل المعادلات الرياضية وتبسيط قوانين الفيزياء والكيمياء، ويرى 68% منهم أن أكبر قيوده هو «الأخطاء المنطقية والهلوسة في الخطوات الرياضية والأكواد البرمجية»، بينما أشار 22% لصعوبة تتبع خطوات الحل (الصندوق الأسود).</p></div>' +
            '<div class="modal-paper-section"><p><strong>2. طلاب الشعبة الأدبية:</strong> يتجه <strong>72%</strong> منهم نحو التوظيف اللغوي في تلخيص النصوص التاريخية والفلسفية والترجمة وصياغة المقالات، ويرى 72% منهم أن القيد الجوهري هو «غياب الروح الإبداعية والمشاعر الإنسانية والوعي بالسياق الثقافي».</p></div>' +
            '<div class="modal-paper-section"><p><strong>3. مستقبل الذكاء الهجين (Human-in-the-Loop):</strong> يقوم المستقبل على التكامل لا الصراع؛ حيث تتولى الآلة السرعة الحسابية ومعالجة البيانات الضخمة، بينما يحتفظ الإنسان بدور القائد والموجه وصاحب القرار النهائي بوعيه وحدسه وبوصلته الأخلاقية.</p></div>'
    }
};

function openModal(key) {
    const data = researchDetails[key];
    if (!data) return;
    document.getElementById('modalAxis').textContent = data.axis;
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalAuthor').textContent = data.author;
    document.getElementById('modalBody').innerHTML = data.body;
    document.getElementById('researchModal').classList.add('open');
}

function closeModal(e) {
    if (e && e.target && e.target.id === 'researchModal') closeModalDirect();
}

function closeModalDirect() {
    document.getElementById('researchModal').classList.remove('open');
}

function openGuideModal() {
    document.getElementById('guideModal').classList.add('open');
}

function closeGuideModal(e) {
    if (e && e.target && e.target.id === 'guideModal') closeGuideModalDirect();
}

function closeGuideModalDirect() {
    document.getElementById('guideModal').classList.remove('open');
}

function filterResearch() {
    const query = document.getElementById('researchSearch').value.toLowerCase();
    document.querySelectorAll('.research-card').forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(query) ? 'flex' : 'none';
    });
}

// ============== 5. المقارنة الفئوية والرسوم البيانية والاستبيان الحي ==============
const streamData = {
    all: { m1: '40%', l1: 'حل الواجبات والتمارين', m2: '35%', l2: 'شرح الدروس والمفاهيم', m3: '25%', l3: 'التلخيص (15%) والترجمة (10%)' },
    science: { m1: '68%', l1: 'البرمجة والمعالجة الرياضية والفيزياء', m2: '68%', l2: 'يرون الخطر في الأخطاء المنطقية والهلوسة', m3: '22%', l3: 'يلاحظون صعوبة تتبع الخطوات (الصندوق الأسود)' },
    arts: { m1: '72%', l1: 'تلخيص النصوص التاريخية والفلسفية والترجمة', m2: '72%', l2: 'يرون القيد في غياب الحس الإبداعي والسياق', m3: '100%', l3: 'التركيز على البلاغة والتعبير والتناسق المعنوي' }
};

function switchStream(type, btn) {
    document.querySelectorAll('.stream-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    const d = streamData[type];
    if (!d) return;
    document.getElementById('sMetric1').textContent = d.m1;
    document.getElementById('sLabel1').textContent = d.l1;
    document.getElementById('sMetric2').textContent = d.m2;
    document.getElementById('sLabel2').textContent = d.l2;
    document.getElementById('sMetric3').textContent = d.m3;
    document.getElementById('sLabel3').textContent = d.l3;
}

const DEFAULT_SURVEY = {
    total: 100,
    purposeCounts: [40, 35, 15, 10],
    reviewCounts: [25, 45, 30]
};

let surveyState = JSON.parse(localStorage.getItem('bac_ai_survey_2027_v2')) || JSON.parse(JSON.stringify(DEFAULT_SURVEY));
let usageChart, reviewChart;

function syncSurveyUI() {
    const badge = document.getElementById('liveSampleBadge');
    if (badge) badge.textContent = 'عينة ' + surveyState.total + ' طالب';
    const sampleEl = document.getElementById('sampleCountStat');
    if (sampleEl) {
        sampleEl.setAttribute('data-target', surveyState.total);
        sampleEl.textContent = surveyState.total;
    }
}

function initCharts() {
    if (typeof Chart === 'undefined') return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#f1f5f9' : '#1e293b';

    const canvas1 = document.getElementById('usageChart');
    const canvas2 = document.getElementById('reviewChart');
    if (!canvas1 || !canvas2) return;

    usageChart = new Chart(canvas1.getContext('2d'), {
        type: 'doughnut',
        data: {
            labels: ['حل الواجبات مباشرة', 'شرح الدروس الصعبة', 'تلخيص النصوص', 'الترجمة وتعلم اللغات'],
            datasets: [{
                data: surveyState.purposeCounts,
                backgroundColor: ['#0f2942', '#0284c7', '#d4af37', '#10b981'],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom', labels: { color: textColor, font: { family: 'Cairo' } } } }
        }
    });

    reviewChart = new Chart(canvas2.getContext('2d'), {
        type: 'bar',
        data: {
            labels: ['تدقيق كامل (25%)', 'مراجعة أحياناً (45%)', 'نقل مباشر بدون تدقيق (30%)'],
            datasets: [{
                label: 'عدد الطلاب',
                data: surveyState.reviewCounts,
                backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
                borderRadius: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: true, ticks: { color: textColor } },
                x: { ticks: { color: textColor, font: { family: 'Cairo' } } }
            },
            plugins: { legend: { display: false } }
        }
    });

    syncSurveyUI();
}

function updateChartsTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#f1f5f9' : '#1e293b';
    if (usageChart && reviewChart) {
        usageChart.options.plugins.legend.labels.color = textColor;
        reviewChart.options.scales.y.ticks.color = textColor;
        reviewChart.options.scales.x.ticks.color = textColor;
        usageChart.update();
        reviewChart.update();
    }
}

function submitLiveSurvey(e) {
    e.preventDefault();
    const pIdx = +document.getElementById('surveyPurpose').value;
    const rIdx = +document.getElementById('surveyReview').value;

    surveyState.purposeCounts[pIdx]++;
    surveyState.reviewCounts[rIdx]++;
    surveyState.total++;

    localStorage.setItem('bac_ai_survey_2027_v2', JSON.stringify(surveyState));

    if (usageChart && reviewChart) {
        usageChart.data.datasets[0].data = surveyState.purposeCounts;
        reviewChart.data.datasets[0].data = surveyState.reviewCounts;
        usageChart.update();
        reviewChart.update();
    }

    syncSurveyUI();
    document.getElementById('surveyFeedback').textContent = '✅ تم تسجيل استجابتك وتحديث الرسوم البيانية فوراً!';
}

function resetSurveyData() {
    surveyState = JSON.parse(JSON.stringify(DEFAULT_SURVEY));
    localStorage.removeItem('bac_ai_survey_2027_v2');
    if (usageChart && reviewChart) {
        usageChart.data.datasets[0].data = surveyState.purposeCounts;
        reviewChart.data.datasets[0].data = surveyState.reviewCounts;
        usageChart.update();
        reviewChart.update();
    }
    syncSurveyUI();
    document.getElementById('surveyFeedback').textContent = '🔄 تمت استعادة البيانات الأصلية (100 طالب).';
}

// ============== 6. محاكي الذكاء الهجين (Human-in-the-Loop) ==============
function calculateScore() {
    const hours = +document.getElementById('hoursInput').value;
    const verify = +document.getElementById('verifyInput').value;
    document.getElementById('hoursVal').textContent = hours + ' ساعات';
    document.getElementById('verifyVal').textContent = verify + '%';

    const badge = document.getElementById('resultBadge');
    const text = document.getElementById('resultText');

    if (verify >= 65 && hours <= 12) {
        badge.textContent = '🌟 نموذج الذكاء الهجين المتوازن (Human-in-the-Loop)';
        text.textContent = 'أنت تمنح الآلة مهام المساعدة السريعة وتحتفظ بدور القائد والموجه وصاحب القرار النهائي بتفكيرك النقدي.';
    } else if (verify < 40) {
        badge.textContent = '⚠️ خطر الانزلاق وراء الهلوسة الاصطناعية';
        text.textContent = 'نسبة التحقق منخفضة؛ الاعتماد المباشر يعرضك للمعلومات المهلوسة ويضعف مهارات التفكير النقدي والاستنتاج.';
    } else {
        badge.textContent = '⚖️ استخدام متوسط يحتاج لضبط';
        text.textContent = 'ننصح برفع نسبة التدقيق النقدي ومقارنة مخرجات الآلة بالكتاب المدرسي لتجنب أخطاء الصندوق الأسود.';
    }
}

// ============== 7. بوابة تقييم لجنة التحكيم والشهادة ==============
function generateCertificate() {
    const juryName = document.getElementById('juryName').value.trim() || 'لجنة التحكيم الموقرة';
    const s1 = Math.min(40, Math.max(0, +document.getElementById('scoreScience').value || 0));
    const s2 = Math.min(35, Math.max(0, +document.getElementById('scoreTech').value || 0));
    const s3 = Math.min(25, Math.max(0, +document.getElementById('scoreTeam').value || 0));
    const total = s1 + s2 + s3;

    let grade = 'امتياز مع مرتبة الشرف';
    if (total < 90 && total >= 80) grade = 'جيد جداً مرتفع';
    else if (total < 80) grade = 'جيد';

    document.getElementById('certFinalScore').textContent = total + ' / 100 (' + grade + ')';
    document.getElementById('certJuryName').textContent = juryName;
    document.getElementById('certDate').textContent = new Date().toLocaleDateString('ar-EG');

    const certBox = document.getElementById('certificateBox');
    certBox.style.display = 'block';
    certBox.scrollIntoView({ behavior: 'smooth' });
}

// =========================================================================
// ============== 8. مساعد الذكاء الاصطناعي العالمي الفائق =================
// =========================================================================
let aiChatHistory = [];
let activeTypingTimer = null;
let isSpeaking = false;

function injectProChatbotUI() {
    if (document.getElementById('proAiStyles')) return;

    const style = document.createElement('style');
    style.id = 'proAiStyles';
    style.textContent = `
        #aiChatWindow {
            width: min(410px, 94vw) !important;
            max-height: 82vh !important;
            border-radius: 18px !important;
            box-shadow: 0 20px 50px rgba(15, 41, 66, 0.35) !important;
            border: 1px solid rgba(212, 175, 55, 0.45) !important;
            overflow: hidden !important;
        }
        .pro-ai-toolbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 6px;
            padding: 6px 12px;
            background: linear-gradient(90deg, #0b1f33, #143656);
            border-bottom: 1px solid rgba(212, 175, 55, 0.3);
            font-size: 11px;
            color: #e2e8f0;
        }
        .pro-ai-status {
            display: flex;
            align-items: center;
            gap: 5px;
            font-weight: 700;
            color: #34d399;
        }
        .pro-ai-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #10b981;
            box-shadow: 0 0 8px #10b981;
            animation: proPulse 1.6s infinite;
        }
        @keyframes proPulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.4; transform: scale(0.85); }
        }
        .pro-ai-tools-btns {
            display: flex;
            gap: 4px;
        }
        .pro-tool-btn {
            background: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.2);
            color: #fff;
            border-radius: 6px;
            padding: 2px 7px;
            font-size: 11px;
            cursor: pointer;
            font-family: inherit;
            transition: 0.2s;
        }
        .pro-tool-btn:hover {
            background: #d4af37;
            color: #0f2942;
            border-color: #d4af37;
        }
        .pro-api-panel {
            display: none;
            padding: 8px 10px;
            background: #f8fafc;
            border-bottom: 1px solid #cbd5e1;
            gap: 6px;
            align-items: center;
        }
        .pro-api-panel.open {
            display: flex;
        }
        .pro-api-panel input {
            flex: 1;
            padding: 5px 8px;
            border-radius: 6px;
            border: 1px solid #94a3b8;
            font-size: 11px;
            direction: ltr;
        }
        .pro-api-panel button {
            background: #0f2942;
            color: #fff;
            border: none;
            border-radius: 6px;
            padding: 5px 10px;
            font-size: 11px;
            cursor: pointer;
            font-family: inherit;
        }
        .pro-msg-actions {
            display: flex;
            gap: 6px;
            margin-top: 6px;
            padding-top: 5px;
            border-top: 1px dashed rgba(148, 163, 184, 0.35);
            font-size: 11px;
        }
        .pro-mini-action {
            background: rgba(15, 41, 66, 0.08);
            border: none;
            border-radius: 5px;
            padding: 2px 7px;
            font-size: 10.5px;
            cursor: pointer;
            color: inherit;
            font-family: inherit;
            transition: 0.2s;
        }
        .pro-mini-action:hover {
            background: #d4af37;
            color: #0f2942;
        }
        .pro-source-tag {
            margin-right: auto;
            font-size: 10px;
            opacity: 0.75;
            font-weight: 600;
        }
        .pro-mic-btn {
            background: #0284c7;
            color: #fff;
            border: none;
            border-radius: 8px;
            padding: 0 10px;
            cursor: pointer;
            font-size: 15px;
            transition: 0.2s;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .pro-mic-btn.recording {
            background: #ef4444;
            animation: proPulse 0.9s infinite;
        }
        .pro-followup-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 5px;
            margin-top: 6px;
        }
        .pro-chip {
            background: linear-gradient(135deg, #0f2942, #1e3a8a);
            color: #fff;
            border: 1px solid rgba(212, 175, 55, 0.5);
            border-radius: 14px;
            padding: 3px 9px;
            font-size: 11px;
            cursor: pointer;
            font-family: inherit;
            transition: 0.2s;
        }
        .pro-chip:hover {
            background: #d4af37;
            color: #0f2942;
        }
    `;
    document.head.appendChild(style);

    const chatWin = document.getElementById('aiChatWindow');
    const messagesBox = document.getElementById('aiChatMessages');
    if (chatWin && messagesBox && !document.getElementById('proAiToolbar')) {
        const toolbar = document.createElement('div');
        toolbar.id = 'proAiToolbar';
        toolbar.className = 'pro-ai-toolbar';
        toolbar.innerHTML = `
            <span class="pro-ai-status"><span class="pro-ai-dot"></span> AI Pro 2027 متصل</span>
            <div class="pro-ai-tools-btns">
                <button type="button" class="pro-tool-btn" onclick="toggleApiKeyPanel()" title="إعداد مفتاح Gemini API">🔒 API</button>
                <button type="button" class="pro-tool-btn" onclick="exportChatTranscript()" title="تحميل المحادثة كملف">📄 تصدير</button>
                <button type="button" class="pro-tool-btn" onclick="clearProChat()" title="مسح المحادثة">🗑️</button>
            </div>
        `;
        chatWin.insertBefore(toolbar, messagesBox);

        const apiPanel = document.createElement('div');
        apiPanel.id = 'proApiPanel';
        apiPanel.className = 'pro-api-panel';
        apiPanel.innerHTML = `
            <input type="password" id="proApiKeyInput" placeholder="الصق مفتاح Gemini API (AIzaSy...) هنا">
            <button type="button" onclick="saveProApiKey()">حفظ وتفعيل</button>
            <button type="button" onclick="lockApiPanel()" title="قفل الـ API">🔒</button>
        `;
        chatWin.insertBefore(apiPanel, messagesBox);
    }

    const botInput = document.getElementById('botInput');
    if (botInput && botInput.parentElement && !document.getElementById('proMicBtn')) {
        const micBtn = document.createElement('button');
        micBtn.type = 'button';
        micBtn.id = 'proMicBtn';
        micBtn.className = 'pro-mic-btn';
        micBtn.title = 'تحدث بصوتك بالعربية';
        micBtn.textContent = '🎤';
        micBtn.onclick = startVoiceRecognition;
        botInput.parentElement.insertBefore(micBtn, botInput);
    }
}

function toggleChatBot() {
    injectProChatbotUI();
    const win = document.getElementById('aiChatWindow');
    if (win) win.classList.toggle('open');
}

function toggleApiKeyPanel() {
    const panel = document.getElementById('proApiPanel');
    if (!panel) return;

    if (panel.classList.contains('open')) {
        panel.classList.remove('open');
        return;
    }

    const enteredPass = prompt('أدخل كلمة السر أولاً لفتح إعدادات API:');
    if (enteredPass === null) return;

    if (enteredPass !== API_PANEL_PASSCODE) {
        appendSystemNotice('⛔ كلمة السر غير صحيحة! لا يُسمح بفتح إعدادات API لغير المالك.');
        return;
    }

    panel.classList.add('open');
    const inp = document.getElementById('proApiKeyInput');
    if (inp) inp.value = localStorage.getItem('custom_gemini_key_2027') || '';
}

function lockApiPanel() {
    const panel = document.getElementById('proApiPanel');
    if (panel) panel.classList.remove('open');
    appendSystemNotice('🔒 تم قفل لوحة API بنجاح.');
}

function saveProApiKey() {
    const inp = document.getElementById('proApiKeyInput');
    if (!inp) return;
    const val = inp.value.trim();
    if (val.length > 15) {
        localStorage.setItem('custom_gemini_key_2027', val);
        document.getElementById('proApiPanel').classList.remove('open');
        appendSystemNotice('✅ تم تفعيل مفتاح Google Gemini API الشخصي بنجاح وتم قفل اللوحة!');
    } else if (!val) {
        localStorage.removeItem('custom_gemini_key_2027');
        document.getElementById('proApiPanel').classList.remove('open');
        appendSystemNotice('🔄 تمت العودة للوضع التلقائي الهجين وتم قفل اللوحة.');
    }
}

function appendSystemNotice(msg) {
    const box = document.getElementById('aiChatMessages');
    if (!box) return;
    const div = document.createElement('div');
    div.className = 'bot-msg';
    div.textContent = msg;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}

function clearProChat() {
    if (activeTypingTimer) clearInterval(activeTypingTimer);
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    aiChatHistory = [];
    const box = document.getElementById('aiChatMessages');
    if (box) {
        box.innerHTML = '<div class="bot-msg">مرحباً بك في المساعد الذكي لبحث «ما وراء الخوارزمية» 2027! 🚀\nاسألني عن المحاور الخمسة (البنية التقنية، التشريح الرياضي، الصندوق الأسود والهلوسة، أزمة الطاقة 20 واط، أو الذكاء الهجين) أو عن فريق العمل.</div>';
    }
}

function exportChatTranscript() {
    if (!aiChatHistory.length) {
        appendSystemNotice('ℹ️ ابدأ بطرح سؤال أولاً لتصدير المحادثة.');
        return;
    }
    let content = 'تقرير محادثة المساعد البحثي الذكي — ما وراء الخوارزمية 2027\n';
    content += 'مدرسة الجعفرية الثانوية المشتركة | تطوير: المبرمج محمد عماد عباس (01055212909)\n';
    content += 'التاريخ: ' + new Date().toLocaleString('ar-EG') + '\n';
    content += '====================================================\n\n';
    aiChatHistory.forEach(item => {
        content += (item.role === 'user' ? '👤 الزائر: ' : '🤖 المساعد الذكي: ') + item.text + '\n\n';
    });

    const blob = new Blob(['\uFEFF' + content], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'تقرير_ما_وراء_الخوارزمية_2027.txt';
    link.click();
}

function speakArabicText(text, btn) {
    if (!('speechSynthesis' in window)) {
        appendSystemNotice('⚠️ متصفحك لا يدعم القراءة الصوتية.');
        return;
    }
    if (isSpeaking) {
        window.speechSynthesis.cancel();
        isSpeaking = false;
        if (btn) btn.textContent = '🔊 استماع';
        return;
    }
    const clean = text.replace(/[^\u0600-\u06FFa-zA-Z0-9\s.,؟!:%()-]/g, ' ');
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = 'ar-EG';
    utter.rate = 1.02;
    utter.onend = () => {
        isSpeaking = false;
        if (btn) btn.textContent = '🔊 استماع';
    };
    isSpeaking = true;
    if (btn) btn.textContent = '⏹️ إيقاف';
    window.speechSynthesis.speak(utter);
}

function startVoiceRecognition() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
        appendSystemNotice('⚠️ الإدخال الصوتي يعمل على متصفح Google Chrome أو Edge.');
        return;
    }
    const micBtn = document.getElementById('proMicBtn');
    const recognition = new SpeechRec();
    recognition.lang = 'ar-EG';
    recognition.interimResults = false;

    if (micBtn) micBtn.classList.add('recording');
    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (micBtn) micBtn.classList.remove('recording');
        if (transcript) askBot(transcript);
    };
    recognition.onerror = () => {
        if (micBtn) micBtn.classList.remove('recording');
    };
    recognition.onend = () => {
        if (micBtn) micBtn.classList.remove('recording');
    };
    recognition.start();
}

function trySolveMath(q) {
    const cleanExpr = q.replace(/[^\d+\-*/().%]/g, '');
    if (cleanExpr.length >= 3 && /[+\-*/%]/.test(cleanExpr) && /\d/.test(cleanExpr)) {
        try {
            const result = Function('"use strict"; return (' + cleanExpr + ')')();
            if (typeof result === 'number' && isFinite(result)) {
                return '🧮 ناتج العملية الحسابية (' + cleanExpr + ') هو: ' + result;
            }
        } catch (_) {}
    }
    return null;
}

function getUniversalKnowledgeReply(q) {
    const text = q.trim().toLowerCase();

    if (text.includes('رقم') || text.includes('تليفون') || text.includes('هاتف') || text.includes('واتس') || text.includes('تواصل') || text.includes('موبايل')) {
        return '📱 رقم التواصل والواتساب المباشر لقائد الفريق ومطور المنصة المبرمج محمد عماد عباس:\n01055212909\nمتاح لأي استفسارات حول مشروع «ما وراء الخوارزمية» بمدرسة الجعفرية الثانوية المشتركة.';
    }
    if (text.includes('فريق') || text.includes('قائد') || text.includes('محمد عماد') || text.includes('فوزي') || text.includes('مازن') || text.includes('محمد أحمد') || text.includes('اعضاء') || text.includes('أعضاء')) {
        return '👥 فريق بحث «ما وراء الخوارزمية» بمدرسة الجعفرية الثانوية المشتركة (2027):\n1. المبرمج محمد عماد عباس: قائد الفريق ومطور المنصة (المحور الأول والخامس) — 01055212909.\n2. المبرمج فوزي حسين: مسؤول الدراسة الميدانية والتشريح الرياضي (المحور الثاني).\n3. المبرمج مازن أبو صابر: محلل البيانات والحدود المعرفية (المحور الثالث).\n4. المبرمج محمد أحمد: البحث النظري والفيزيائي وأزمة الطاقة (المحور الرابع).';
    }
    if (text.includes('صندوق') || text.includes('هلوسة') || text.includes('معرفية')) {
        return '🧠 الحدود المعرفية (بحث المبرمج مازن أبو صابر):\n• الصندوق الأسود (Black Box): تعقيد الطبقات المخفية يجعل تتبع المسار السببي لقرارات الشبكة العصبية مستحيلاً.\n• الهلوسة الاصطناعية: تؤلف النماذج أحياناً حقائق ومراجع وهمية بثقة عالية.\n• إحصائياً: 62% من الطلاب واجهوا معلومات غير دقيقة، و30% ينقلون دون تدقيق، مقابل 25% فقط يدققون بالكامل.';
    }
    if (text.includes('طاقة') || text.includes('واط') || text.includes('دماغ') || text.includes('ضيق') || text.includes('فيزيائية')) {
        return '⚡ الحدود الفيزيائية والبيولوجية (بحث المبرمج محمد أحمد):\n• جميع الأنظمة الحالية هي «ذكاء اصطناعي ضيق» (ANI) بعيد عن الذكاء العام (AGI).\n• مراكز البيانات تستهلك طاقة بالميجاوات وملايين اللترات من المياه للتبريد، بينما يعمل الدماغ البشري بقدرة 20 واط فقط بإدراك ووعي وإبداع كاملين!';
    }
    if (text.includes('عينة') || text.includes('نتائج') || text.includes('نسب') || text.includes('إحصائ') || text.includes('احصائ') || text.includes('استبيان') || text.includes('أهم')) {
        return '📊 أبرز نتائج الدراسة الميدانية (العينة: ' + surveyState.total + ' طالب بمدرسة الجعفرية الثانوية المشتركة):\n• 78% يستخدمون الذكاء الاصطناعي أسبوعياً (40% واجبات، 35% شرح، 15% تلخيص، 10% ترجمة).\n• 74% يعتقدون خطأً أن الآلة "تفهم" مشاعرهم، بينما هي تعمل بـ «توقع الرمز التالي» (Next-Token Prediction).\n• 62% واجهوا معلومات مهلوسة أو متناقضة.';
    }
    if (text.includes('علمي') || text.includes('أدبي') || text.includes('ادبي') || text.includes('مقارنة') || text.includes('فرق') || text.includes('هجين')) {
        return '⚖️ المقارنة الفئوية ومستقبل الذكاء الهجين:\n• الشعبة العلمية: 68% في البرمجة والمعادلات والفيزياء، ويرون القيد في الأخطاء المنطقية والهلوسة البرمجية.\n• الشعبة الأدبية: 72% في تلخيص النصوص التاريخية والفلسفية والترجمة، ويرون القيد في غياب الحس الإبداعي.\n• الحل: نموذج «الذكاء الهجين» (Human-in-the-Loop) حيث يقود الإنسان الآلة.';
    }
    const mathAns = trySolveMath(q);
    if (mathAns) return mathAns;

    return 'بخصوص سؤالك عن «' + q.trim() + '» ضمن بحث «ما وراء الخوارزمية»:\n• تخلص دراستنا بمدرسة الجعفرية الثانوية المشتركة إلى أن الذكاء الاصطناعي انتقل من التلقين الرمزي إلى الاستنباط الاحتمالي، لكنه يظل محكوماً بالصندوق الأسود والهلوسة وأزمة الطاقة، مما يجعل نموذج «الذكاء الهجين» بقيادة العقل البشري هو المستقبل.\n• يمكنك استعراض وطباعة البحث كاملاً من زر «📄 استكشاف البحث وطباعته» بالأعلى.';
}

async function fetchWithTimeout(url, options, timeoutMs) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
        const res = await fetch(url, { ...options, signal: controller.signal });
        clearTimeout(timer);
        return res;
    } catch (err) {
        clearTimeout(timer);
        throw err;
    }
}

function cleanAIOutput(raw) {
    if (!raw) return null;
    const cleaned = raw.split(/\n---|\*\*Sponsor|Support Pollinations/i)[0].trim();
    if (!cleaned || cleaned.length < 3 || cleaned.startsWith('<!DOCTYPE') || cleaned.startsWith('{')) {
        return null;
    }
    return cleaned;
}

function getSuggestedFollowups(q) {
    const t = q.toLowerCase();
    if (t.includes('صندوق') || t.includes('هلوسة')) {
        return ['مقارنة الطاقة (20 واط)', 'أهم نتائج العينة', 'ما هو الذكاء الهجين؟'];
    }
    if (t.includes('طاقة') || t.includes('واط')) {
        return ['الصندوق الأسود والهلوسة', 'الفرق بين العلمي والأدبي', 'قائد الفريق'];
    }
    return ['أهم النتائج 📊', 'الصندوق الأسود 🧠', 'أزمة الطاقة ⚡'];
}

function renderStreamedBotResponse(botDiv, fullText, sourceLabel, question) {
    const box = document.getElementById('aiChatMessages');
    aiChatHistory.push({ role: 'assistant', text: fullText });
    if (aiChatHistory.length > 12) aiChatHistory = aiChatHistory.slice(-12);

    const textSpan = document.createElement('div');
    botDiv.textContent = '';
    botDiv.appendChild(textSpan);

    let idx = 0;
    const step = Math.max(2, Math.ceil(fullText.length / 45));

    if (activeTypingTimer) clearInterval(activeTypingTimer);
    activeTypingTimer = setInterval(() => {
        idx += step;
        if (idx >= fullText.length) {
            textSpan.textContent = fullText;
            clearInterval(activeTypingTimer);
            activeTypingTimer = null;

            const actionsBar = document.createElement('div');
            actionsBar.className = 'pro-msg-actions';

            const speakBtn = document.createElement('button');
            speakBtn.type = 'button';
            speakBtn.className = 'pro-mini-action';
            speakBtn.textContent = '🔊 استماع';
            speakBtn.onclick = () => speakArabicText(fullText, speakBtn);

            const copyBtn = document.createElement('button');
            copyBtn.type = 'button';
            copyBtn.className = 'pro-mini-action';
            copyBtn.textContent = '📋 نسخ';
            copyBtn.onclick = () => {
                navigator.clipboard?.writeText(fullText);
                copyBtn.textContent = '✅ تم النسخ';
                setTimeout(() => (copyBtn.textContent = '📋 نسخ'), 1500);
            };

            const badge = document.createElement('span');
            badge.className = 'pro-source-tag';
            badge.textContent = sourceLabel;

            actionsBar.appendChild(speakBtn);
            actionsBar.appendChild(copyBtn);
            actionsBar.appendChild(badge);
            botDiv.appendChild(actionsBar);

            const chipsRow = document.createElement('div');
            chipsRow.className = 'pro-followup-chips';
            getSuggestedFollowups(question).forEach(label => {
                const chip = document.createElement('button');
                chip.type = 'button';
                chip.className = 'pro-chip';
                chip.textContent = label;
                chip.onclick = () => askBot(label);
                chipsRow.appendChild(chip);
            });
            botDiv.appendChild(chipsRow);
            if (box) box.scrollTop = box.scrollHeight;
        } else {
            textSpan.textContent = fullText.slice(0, idx) + ' ▍';
            if (box) box.scrollTop = box.scrollHeight;
        }
    }, 18);
}

async function askBot(question) {
    injectProChatbotUI();
    const box = document.getElementById('aiChatMessages');
    if (!box) return;

    const userDiv = document.createElement('div');
    userDiv.className = 'user-msg';
    userDiv.textContent = question;
    box.appendChild(userDiv);

    aiChatHistory.push({ role: 'user', text: question });

    const botDiv = document.createElement('div');
    botDiv.className = 'bot-msg';
    botDiv.style.whiteSpace = 'pre-line';
    botDiv.textContent = '⚡ جاري التحليل الذكي...';
    box.appendChild(botDiv);
    box.scrollTop = box.scrollHeight;

    const qLower = question.trim().toLowerCase();
    const isInstantLocal =
        qLower.includes('رقم') ||
        qLower.includes('واتس') ||
        qLower.includes('تليفون') ||
        qLower.includes('موبايل') ||
        trySolveMath(question) !== null;

    if (isInstantLocal) {
        setTimeout(() => {
            renderStreamedBotResponse(botDiv, getUniversalKnowledgeReply(question), '⚡ استجابة فورية', question);
        }, 180);
        return;
    }

    const customSavedKey = (localStorage.getItem('custom_gemini_key_2027') || '').trim();
    const activeGeminiKey = customSavedKey || DEFAULT_GEMINI_KEY;

    const recentMemory = aiChatHistory
        .slice(-4)
        .map(m => (m.role === 'user' ? 'المستخدم: ' : 'المساعد: ') + m.text)
        .join('\n');

    const systemPrompt =
        'أنت المساعد البحثي الذكي لمشروع "ما وراء الخوارزمية: رحلة تطور تقنيات الذكاء الاصطناعي من محاكاة المنطق إلى حدود الإدراك البشري" (2026-2027) بمدرسة الجعفرية الثانوية المشتركة (إدارة أبو حماد التعليمية - الصف الثاني البكالوريا). ' +
        'قائد الفريق ومطور المنصة: المبرمج محمد عماد عباس (01055212909 - المحور الأول: البنية التقنية والتحول البرمجي، والمحور الخامس: المقارنة الفئوية والذكاء الهجين). ' +
        'الأعضاء: المبرمج فوزي حسين (المحور الثاني: التشريح الرياضي وتوقع الرمز التالي واستبيان 100 طالب: 78% أسبوعياً، 74% يعتقدون خطأً أن الآلة تفهم)، ' +
        'المبرمج مازن أبو صابر (المحور الثالث: الصندوق الأسود والهلوسة الاصطناعية: 62% واجهوا أخطاء، 30% نقل دون تدقيق، 25% تدقيق كامل)، ' +
        'والمبرمج محمد أحمد (المحور الرابع: الذكاء الضيق ANI والعام AGI وأزمة الطاقة: الدماغ 20 واط مقابل ميجاوات مراكز البيانات). ' +
        'أجب بالعربية الفصحى المبسطة وبإيجاز علمي منظم.';

    let liveReply = null;
    let sourceName = '🧠 AI Pro Engine';

    if (activeGeminiKey) {
        try {
            const gemRes = await fetchWithTimeout(
                'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-goog-api-key': activeGeminiKey
                    },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: systemPrompt + '\n\nسياق المحادثة:\n' + recentMemory }] }]
                    })
                },
                customSavedKey ? 15000 : 12000
            );
            if (gemRes.ok) {
                const gemData = await gemRes.json();
                liveReply = cleanAIOutput(gemData?.candidates?.[0]?.content?.parts?.[0]?.text);
                if (liveReply) sourceName = '✨ Gemini Live API';
            }
        } catch (_) {}
    }

    if (!liveReply) {
        try {
            const apiRes = await fetchWithTimeout(
                'https://text.pollinations.ai/openai',
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        model: 'openai',
                        messages: [
                            { role: 'system', content: systemPrompt },
                            ...aiChatHistory.slice(-4).map(m => ({ role: m.role, content: m.text }))
                        ]
                    })
                },
                6500
            );
            if (apiRes.ok) {
                const apiData = await apiRes.json();
                liveReply = cleanAIOutput(apiData?.choices?.[0]?.message?.content);
                if (liveReply) sourceName = '🌐 Live Cloud AI';
            }
        } catch (_) {}
    }

    const finalAnswer = liveReply || getUniversalKnowledgeReply(question);
    renderStreamedBotResponse(botDiv, finalAnswer, sourceName, question);
}

function sendBotMessage() {
    const input = document.getElementById('botInput');
    if (!input) return;
    const val = input.value.trim();
    if (!val) return;
    input.value = '';
    askBot(val);
}

// ============== 9. وضع العرض التقديمي السينمائي ==============
const slides = [
    {
        tag: 'الشريحة 1 • عنوان المشروع والانتماء المؤسسي',
        title: 'ما وراء الخوارزمية: رحلة تطور تقنيات الذكاء الاصطناعي من محاكاة المنطق إلى حدود الإدراك البشري',
        desc: 'الصف الثاني البكالوريا | مدرسة الجعفرية الثانوية المشتركة (إدارة أبو حماد التعليمية) 2026 - 2027'
    },
    {
        tag: 'الشريحة 2 • التحول التقني والتشريح الرياضي',
        title: 'من التلقين الرمزي إلى بنية المحولات وتوقع الرمز التالي',
        desc: 'الآلة لا "تفهم" المعاني بل تضرب المصفوفات لتوقع الرمز التالي (Next-Token Prediction) — بينما يعتقد 74% من الطلاب خطأً أنها تفهم كالإنسان!'
    },
    {
        tag: 'الشريحة 3 • الحدود المعرفية (الصندوق الأسود والهلوسة)',
        title: 'مؤشرات الاستبيان الميداني (عينة 100 طالب)',
        desc: 'غياب القابلية للتفسير في الطبقات المخفية وظاهرة تأليف المعلومات غير الدقيقة',
        cards: [
            { val: '62%', lbl: 'واجهوا معلومات مهلوسة' },
            { val: '30%', lbl: 'نقل مباشر بدون تدقيق' },
            { val: '25%', lbl: 'تدقيق كامل ومقارنة بالكتاب' }
        ]
    },
    {
        tag: 'الشريحة 4 • الحدود الفيزيائية والبيولوجية',
        title: 'الفجوة بين الذكاء الضيق (ANI) والعام (AGI) وأزمة الطاقة',
        desc: 'مقارنة الكفاءة المعجزة للدماغ البشري مقابل مراكز البيانات العملاقة',
        cards: [
            { val: '20 واط', lbl: 'الدماغ البشري: وعي وإدراك وإبداع' },
            { val: 'ميجاوات', lbl: 'النماذج الذكية: حساب احتمالي ضيق' }
        ]
    },
    {
        tag: 'الشريحة 5 • المقارنة الفئوية والذكاء الهجين',
        title: 'نموذج الذكاء الهجين (Human-in-the-Loop) هو المستقبل',
        desc: 'الشعبة العلمية (68% برمجة ومعادلات) vs الشعبة الأدبية (72% تلخيص وترجمة)\nالآلة للسرعة الحسابية.. والإنسان للقيادة والوعي والقرار الأخلاقي.'
    },
    {
        tag: 'الشريحة 6 • فريق العمل البحثي والبرمجي',
        title: 'مدرسة الجعفرية الثانوية المشتركة — 2027',
        desc: 'قائد الفريق ومطور المنصة: المبرمج محمد عماد عباس (01055212909)\nالأعضاء: المبرمج فوزي حسين، المبرمج مازن أبو صابر، والمبرمج محمد أحمد'
    }
];

let currentSlide = 0;

function renderSlide() {
    const s = slides[currentSlide];
    const counter = document.getElementById('slideCounter');
    const stage = document.getElementById('presStage');
    if (!s || !counter || !stage) return;
    counter.textContent = (currentSlide + 1) + ' / ' + slides.length;
    let cardsHtml = '';
    if (s.cards) {
        cardsHtml = '<div class="slide-cards">' + s.cards.map(c => '<div class="slide-mini-card"><strong>' + c.val + '</strong><span>' + c.lbl + '</span></div>').join('') + '</div>';
    }
    stage.innerHTML =
        '<span class="slide-tag">' + s.tag + '</span>' +
        '<h2>' + s.title + '</h2>' +
        '<p style="white-space: pre-line;">' + s.desc + '</p>' +
        cardsHtml;
}

function openPresentation() {
    currentSlide = 0;
    renderSlide();
    const overlay = document.getElementById('presentationOverlay');
    if (overlay) overlay.classList.add('active');
}

function closePresentation() {
    const overlay = document.getElementById('presentationOverlay');
    if (overlay) overlay.classList.remove('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    renderSlide();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    renderSlide();
}

document.addEventListener('keydown', (e) => {
    const pres = document.getElementById('presentationOverlay');
    if (!pres || !pres.classList.contains('active')) return;
    if (e.key === 'ArrowLeft') nextSlide();
    if (e.key === 'ArrowRight') prevSlide();
    if (e.key === 'Escape') closePresentation();
});

// ============== 10. الباركود الذكي القابل للمسح الفعلي بالكاميرا ==============
function renderRealQRCode() {
    const container = document.getElementById('qrcode');
    if (!container) return;

    const qrSummaryAndAnswer = [
        'بحث: ما وراء الخوارزمية (2026-2027)',
        'مدرسة الجعفرية الثانوية المشتركة - الصف الثاني البكالوريا',
        'الفريق: م. محمد عماد عباس (قائد ومطور)، م. فوزي حسين، م. مازن أبو صابر، م. محمد أحمد.',
        'الملخص الكامل: انتقل الذكاء الاصطناعي من التلقين الرمزي (If-Then) والتعلم الآلي/العميق إلى المحولات (Transformers) وتوقع الرمز التالي (Next-Token Prediction) عبر الجبر الخطي والاحتمالات.',
        'النتائج (100 طالب): 78% استخدام أسبوعي (40% واجبات، 35% شرح، 15% تلخيص، 10% ترجمة)، 74% يعتقدون خطأً أن الآلة تفهم كالإنسان، 62% واجهوا هلوسة/أخطاء، 30% نقل دون تدقيق مقابل 25% تدقيق كامل. العلمي 68% برمجة/معادلات vs الأدبي 72% تلخيص/ترجمة. الطاقة: الدماغ 20 واط مقابل ميجاوات مراكز البيانات.',
        'الإجابة الدقيقة: الآلة تحسب احتمالات ولا تملك وعياً حقيقياً؛ والحل هو الذكاء الهجين (Human-in-the-Loop) حيث يقود الإنسان الآلة ويدقق مخرجاتها.'
    ].join('\n');

    const qrApiUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=180x180&ecc=M&color=0f2942&bgcolor=ffffff&data=' + encodeURIComponent(qrSummaryAndAnswer);

    const img = document.createElement('img');
    img.src = qrApiUrl;
    img.alt = 'QR Code ملخص البحث الكامل والإجابة الدقيقة';
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.borderRadius = '6px';
    img.style.pointerEvents = 'none';
    img.style.userSelect = 'none';

    img.onerror = function () {
        container.innerHTML =
            '<svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">' +
            '<rect width="100" height="100" fill="#ffffff"/>' +
            '<rect x="8" y="8" width="26" height="26" fill="none" stroke="#0f2942" stroke-width="5"/>' +
            '<rect x="15" y="15" width="12" height="12" fill="#0f2942"/>' +
            '<rect x="66" y="8" width="26" height="26" fill="none" stroke="#0f2942" stroke-width="5"/>' +
            '<rect x="73" y="15" width="12" height="12" fill="#0f2942"/>' +
            '<rect x="8" y="66" width="26" height="26" fill="none" stroke="#0f2942" stroke-width="5"/>' +
            '<rect x="15" y="73" width="12" height="12" fill="#0f2942"/>' +
            '<rect x="42" y="10" width="6" height="8" fill="#0f2942"/>' +
            '<rect x="52" y="16" width="6" height="12" fill="#0f2942"/>' +
            '<rect x="42" y="34" width="16" height="16" fill="#d4af37"/>' +
            '<rect x="10" y="44" width="12" height="6" fill="#0f2942"/>' +
            '<rect x="28" y="48" width="8" height="10" fill="#0f2942"/>' +
            '<rect x="66" y="44" width="10" height="14" fill="#0f2942"/>' +
            '<rect x="82" y="48" width="10" height="20" fill="#0f2942"/>' +
            '<rect x="44" y="62" width="12" height="8" fill="#0f2942"/>' +
            '<rect x="64" y="66" width="12" height="12" fill="#0f2942"/>' +
            '<rect x="82" y="72" width="10" height="20" fill="#0f2942"/>' +
            '<rect x="44" y="80" width="14" height="12" fill="#0f2942"/>' +
            '</svg>';
    };

    container.innerHTML = '';
    container.appendChild(img);
}


// ============== 11. قائمة المراجع والمصادر التفاعلية ==============
function injectInteractiveReferencesUI() {
    if (document.getElementById('interactiveRefsStyle')) return;

    const style = document.createElement('style');
    style.id = 'interactiveRefsStyle';
    style.textContent = `
        .ref-filter-group {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
        }
        .ref-filter-btn {
            padding: 6px 12px;
            border-radius: 999px;
            border: 1px solid var(--accent);
            background: transparent;
            color: var(--text-main);
            font-family: inherit;
            font-size: 0.82rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .ref-filter-btn.active,
        .ref-filter-btn:hover {
            background: var(--accent);
            color: #0f2942;
        }
        .interactive-refs-list {
            display: flex;
            flex-direction: column;
            gap: 10px;
            margin-top: 12px;
        }
        .ref-link-item {
            display: flex;
            align-items: center;
            gap: 14px;
            padding: 13px 16px;
            border-radius: 14px;
            text-decoration: none;
            color: var(--text-main);
            background: rgba(15, 41, 66, 0.04);
            border: 1px solid rgba(212, 175, 55, 0.35);
            transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
        }
        [data-theme="dark"] .ref-link-item {
            background: rgba(255, 255, 255, 0.04);
        }
        .ref-link-item:hover {
            transform: translateX(-4px);
            border-color: var(--accent);
            background: var(--accent-soft);
        }
        .ref-num {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            background: var(--primary);
            color: #fbbf24;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-weight: 800;
            flex-shrink: 0;
        }
        .ref-content {
            display: flex;
            flex-direction: column;
            gap: 3px;
            flex: 1;
        }
        .ref-content strong {
            font-size: 0.96rem;
            line-height: 1.5;
        }
        .ref-content span {
            font-size: 0.84rem;
            opacity: 0.82;
        }
        .ref-go-badge {
            padding: 6px 12px;
            border-radius: 10px;
            background: var(--accent);
            color: #0f2942;
            font-weight: 800;
            font-size: 0.82rem;
            white-space: nowrap;
            flex-shrink: 0;
        }
    `;
    document.head.appendChild(style);
}

function filterReferences(category, btn) {
    document.querySelectorAll('.ref-filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    document.querySelectorAll('#interactiveRefsList .ref-link-item').forEach(item => {
        const matches = category === 'all' || item.dataset.refType === category;
        item.style.display = matches ? 'flex' : 'none';
    });
}

// ============== 12. المزامنة السحابية الحية للاستبيان (Firebase) ==============
(function () {
    const FIREBASE_DB_URL = "https://jaafaria-bac-2027-default-rtdb.europe-west1.firebasedatabase.app";
    const SURVEY_ENDPOINT = FIREBASE_DB_URL + "/survey_2027.json";
    const VOTED_STORAGE_KEY = "jaafaria_2027_voted_v1";

    const BASE_SURVEY = {
        total: 100,
        purposeCounts: [40, 35, 15, 10],
        reviewCounts: [25, 45, 30]
    };

    function hasAlreadyVoted() {
        try {
            return localStorage.getItem(VOTED_STORAGE_KEY) === "true";
        } catch (_) {
            return false;
        }
    }

    function markAsVoted() {
        try {
            localStorage.setItem(VOTED_STORAGE_KEY, "true");
        } catch (_) {}
    }

    function applySurveySnapshot(data) {
        if (!data || typeof data.total !== "number") return;

        surveyState = {
            total: data.total,
            purposeCounts: Array.isArray(data.purposeCounts) && data.purposeCounts.length === 4
                ? data.purposeCounts.map(Number)
                : BASE_SURVEY.purposeCounts.slice(),
            reviewCounts: Array.isArray(data.reviewCounts) && data.reviewCounts.length === 3
                ? data.reviewCounts.map(Number)
                : BASE_SURVEY.reviewCounts.slice()
        };

        try {
            localStorage.setItem("bac_ai_survey_2027_v2", JSON.stringify(surveyState));
        } catch (_) {}

        if (typeof usageChart !== "undefined" && usageChart) {
            usageChart.data.datasets[0].data = surveyState.purposeCounts.slice();
            usageChart.update();
        }

        if (typeof reviewChart !== "undefined" && reviewChart) {
            const sumReview = surveyState.reviewCounts.reduce((a, b) => a + b, 0) || 1;
            const pct0 = Math.round((surveyState.reviewCounts[0] / sumReview) * 100);
            const pct1 = Math.round((surveyState.reviewCounts[1] / sumReview) * 100);
            const pct2 = Math.max(0, 100 - pct0 - pct1);

            reviewChart.data.labels = [
                `تدقيق كامل (${pct0}%)`,
                `مراجعة أحياناً (${pct1}%)`,
                `نقل مباشر بدون تدقيق (${pct2}%)`
            ];
            reviewChart.data.datasets[0].data = surveyState.reviewCounts.slice();
            reviewChart.update();
        }

        if (typeof syncSurveyUI === "function") {
            syncSurveyUI();
        }
    }

    async function initCloudSurveySync() {
        if (!FIREBASE_DB_URL || FIREBASE_DB_URL.includes("YOUR-PROJECT-ID")) return;

        try {
            const res = await fetch(SURVEY_ENDPOINT);
            const current = await res.json();

            if (!current) {
                await fetch(SURVEY_ENDPOINT, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(BASE_SURVEY)
                });
                applySurveySnapshot(BASE_SURVEY);
            } else {
                applySurveySnapshot(current);
            }
        } catch (_) {}

        try {
            const evSource = new EventSource(SURVEY_ENDPOINT);
            evSource.addEventListener("put", async () => {
                try {
                    const r = await fetch(SURVEY_ENDPOINT);
                    const latest = await r.json();
                    if (latest) applySurveySnapshot(latest);
                } catch (_) {}
            });
        } catch (_) {}
    }

    window.submitLiveSurvey = async function (e) {
        e.preventDefault();
        const feedback = document.getElementById("surveyFeedback");

        if (hasAlreadyVoted()) {
            if (feedback) {
                feedback.textContent = "⚠️ تم تسجيل مشاركتك مسبقاً من هذا المتصفح (مسموح بصوت واحد لكل متصفح).";
            }
            return;
        }

        const pIdx = +document.getElementById("surveyPurpose").value;
        const rIdx = +document.getElementById("surveyReview").value;

        try {
            const res = await fetch(SURVEY_ENDPOINT);
            let latest = await res.json();
            if (!latest || typeof latest.total !== "number") {
                latest = JSON.parse(JSON.stringify(BASE_SURVEY));
            }

            latest.purposeCounts[pIdx] = (latest.purposeCounts[pIdx] || 0) + 1;
            latest.reviewCounts[rIdx] = (latest.reviewCounts[rIdx] || 0) + 1;
            latest.total = (latest.total || 0) + 1;

            await fetch(SURVEY_ENDPOINT, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(latest)
            });

            markAsVoted();
            applySurveySnapshot(latest);
            if (feedback) {
                feedback.textContent = "✅ تم تسجيل مشاركتك في قاعدة البيانات الحية وتحديث الإحصاءات للجميع!";
            }
        } catch (_) {
            if (feedback) {
                feedback.textContent = "⚠️ تعذر الاتصال بقاعدة البيانات حالياً، حاول مرة أخرى.";
            }
        }
    };

    window.resetSurveyData = async function () {
        const feedback = document.getElementById("surveyFeedback");
        try {
            localStorage.removeItem(VOTED_STORAGE_KEY);
            localStorage.removeItem("bac_ai_survey_2027_v2");
        } catch (_) {}

        try {
            await fetch(SURVEY_ENDPOINT, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(BASE_SURVEY)
            });
            applySurveySnapshot(BASE_SURVEY);
            if (feedback) {
                feedback.textContent = "🔄 تمت إعادة ضبط العينة الحية في قاعدة البيانات إلى 100 طالب.";
            }
        } catch (_) {
            if (feedback) {
                feedback.textContent = "⚠️ تعذر إعادة الضبط في السحابة حالياً.";
            }
        }
    };

    window.addEventListener("DOMContentLoaded", () => {
        setTimeout(initCloudSurveySync, 250);
    });
})();

// ============== 13. القائمة الجانبية الإضافية السريعة ==============
(function () {
    function buildOptionalSidebar() {
        if (document.getElementById("jaafariaOptionalSidebar")) return;

        const style = document.createElement("style");
        style.id = "jaafariaOptionalSidebarStyle";
        style.textContent = `
            .j-opt-fab {
                position: fixed;
                bottom: 22px;
                right: 18px;
                z-index: 9985;
                width: 44px;
                height: 44px;
                border-radius: 12px;
                border: 1.5px solid #d4af37;
                background: linear-gradient(135deg, #0f2942, #1e4976);
                color: #fbbf24;
                font-size: 1.15rem;
                font-weight: 800;
                cursor: pointer;
                box-shadow: 0 8px 20px rgba(15, 41, 66, 0.25);
                display: inline-flex;
                align-items: center;
                justify-content: center;
                transition: transform 0.2s ease, box-shadow 0.2s ease;
            }
            .j-opt-fab:hover {
                transform: translateY(-2px);
            }
            .j-opt-backdrop {
                position: fixed;
                inset: 0;
                background: rgba(3, 10, 22, 0.5);
                backdrop-filter: blur(3px);
                z-index: 9990;
                opacity: 0;
                visibility: hidden;
                transition: opacity 0.22s ease, visibility 0.22s ease;
            }
            .j-opt-backdrop.open {
                opacity: 1;
                visibility: visible;
            }
            .j-opt-drawer {
                position: fixed;
                top: 0;
                right: -320px;
                width: min(300px, 84vw);
                height: 100vh;
                background: #0b1f33;
                color: #f8fafc;
                z-index: 9995;
                padding: 20px 16px;
                box-shadow: -10px 0 32px rgba(0, 0, 0, 0.42);
                border-left: 1.5px solid rgba(212, 175, 55, 0.45);
                display: flex;
                flex-direction: column;
                gap: 12px;
                overflow-y: auto;
                transition: right 0.26s cubic-bezier(0.22, 1, 0.36, 1);
            }
            .j-opt-drawer.open {
                right: 0;
            }
            .j-opt-head {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding-bottom: 12px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.12);
            }
            .j-opt-head strong {
                color: #fbbf24;
                font-size: 0.98rem;
            }
            .j-opt-close {
                background: rgba(255, 255, 255, 0.08);
                border: 1px solid rgba(255, 255, 255, 0.18);
                color: #fff;
                width: 32px;
                height: 32px;
                border-radius: 8px;
                cursor: pointer;
                font-size: 1rem;
            }
            .j-opt-label {
                font-size: 0.78rem;
                color: #94a3b8;
                font-weight: 700;
                margin-top: 4px;
            }
            .j-opt-btn {
                width: 100%;
                text-align: right;
                padding: 10px 12px;
                border-radius: 10px;
                border: 1px solid rgba(255, 255, 255, 0.1);
                background: rgba(255, 255, 255, 0.05);
                color: #f1f5f9;
                font-family: inherit;
                font-size: 0.88rem;
                font-weight: 700;
                cursor: pointer;
                transition: all 0.2s ease;
                display: flex;
                align-items: center;
                justify-content: space-between;
            }
            .j-opt-btn:hover {
                background: rgba(212, 175, 55, 0.18);
                border-color: #d4af37;
                color: #fde68a;
            }
            .j-opt-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 8px;
            }
        `;
        document.head.appendChild(style);

        const fab = document.createElement("button");
        fab.type = "button";
        fab.className = "j-opt-fab";
        fab.id = "jOptFabBtn";
        fab.title = "قائمة إضافية سريعة";
        fab.setAttribute("aria-label", "فتح القائمة الجانبية الإضافية");
        fab.textContent = "☰";

        const backdrop = document.createElement("div");
        backdrop.className = "j-opt-backdrop";
        backdrop.id = "jOptBackdrop";

        const drawer = document.createElement("aside");
        drawer.className = "j-opt-drawer";
        drawer.id = "jaafariaOptionalSidebar";
        drawer.setAttribute("aria-label", "القائمة الجانبية الإضافية");

        drawer.innerHTML = `
            <div class="j-opt-head">
                <strong>قائمة سريعة • 2027</strong>
                <button type="button" class="j-opt-close" id="jOptCloseBtn" aria-label="إغلاق القائمة">✕</button>
            </div>

            <span class="j-opt-label">الأقسام</span>
            <button type="button" class="j-opt-btn" data-tab="home"><span>المقدمة والخطة</span><span>←</span></button>
            <button type="button" class="j-opt-btn" data-tab="team"><span>الأبحاث الفردية (5)</span><span>←</span></button>
            <button type="button" class="j-opt-btn" data-tab="analytics"><span>النتائج والمحاكي</span><span>←</span></button>
            <button type="button" class="j-opt-btn" data-tab="conclusion"><span>الخلاصة والتقييم</span><span>←</span></button>
            <button type="button" class="j-opt-btn" data-tab="about"><span>من نحن</span><span>←</span></button>

            <span class="j-opt-label">أدوات سريعة</span>
            <div class="j-opt-grid">
                <button type="button" class="j-opt-btn" id="jOptPdf">استكشاف / طباعة</button>
                <button type="button" class="j-opt-btn" id="jOptPres">عرض</button>
                <button type="button" class="j-opt-btn" id="jOptFontPlus">+A تكبير</button>
                <button type="button" class="j-opt-btn" id="jOptFontMinus">-A تصغير</button>
            </div>
            <button type="button" class="j-opt-btn" id="jOptTheme">تبديل الوضع الليلي / النهاري</button>
        `;

        document.body.appendChild(backdrop);
        document.body.appendChild(drawer);
        document.body.appendChild(fab);

        function openDrawer() {
            drawer.classList.add("open");
            backdrop.classList.add("open");
        }

        function closeDrawer() {
            drawer.classList.remove("open");
            backdrop.classList.remove("open");
        }

        fab.addEventListener("click", openDrawer);
        backdrop.addEventListener("click", closeDrawer);
        drawer.querySelector("#jOptCloseBtn").addEventListener("click", closeDrawer);

        drawer.querySelectorAll(".j-opt-btn[data-tab]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const target = btn.getAttribute("data-tab");
                if (typeof window.switchTab === "function") window.switchTab(target);
                closeDrawer();
            });
        });

        drawer.querySelector("#jOptPdf").addEventListener("click", () => {
            closeDrawer();
            if (typeof window.openResearchPdfModal === "function") window.openResearchPdfModal();
        });

        drawer.querySelector("#jOptPres").addEventListener("click", () => {
            closeDrawer();
            if (typeof window.openPresentation === "function") window.openPresentation();
        });

        drawer.querySelector("#jOptFontPlus").addEventListener("click", () => {
            if (typeof window.changeFontSize === "function") window.changeFontSize(1);
        });

        drawer.querySelector("#jOptFontMinus").addEventListener("click", () => {
            if (typeof window.changeFontSize === "function") window.changeFontSize(-1);
        });

        drawer.querySelector("#jOptTheme").addEventListener("click", () => {
            const toggle = document.getElementById("themeToggle");
            if (toggle) toggle.click();
        });
    }

    if (document.body) {
        buildOptionalSidebar();
    } else {
        document.addEventListener("DOMContentLoaded", buildOptionalSidebar, { once: true });
    }
})();

// ============== التشغيل عند تحميل الصفحة ==============
window.addEventListener('DOMContentLoaded', () => {
    animateCounters(surveyState.total);
    initCharts();
    renderRealQRCode();
    injectProChatbotUI();
    injectInteractiveReferencesUI();

    const botInput = document.getElementById('botInput');
    if (botInput) {
        botInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendBotMessage();
            }
        });
    }
});
