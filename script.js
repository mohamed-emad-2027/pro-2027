// =========================================================================
// 🚀 محرك الذكاء الاصطناعي العالمي الفائق - منصة أبحاث البكالوريا 2027
// المشروع الثالث: التسلسل الهيكلي لتقنيات الذكاء الاصطناعي (AI, ML, DL, GenAI) | تطوير: المبرمج محمد عماد عباس
// =========================================================================
const KEY_PART_1 = "AQ.Ab8RN6IU74L_7c0geHBnpzuy";
const KEY_PART_2 = "1jMg5sVUkDmoQcMVTdeOGiJYFQ";
const DEFAULT_GEMINI_KEY = (KEY_PART_1 + KEY_PART_2).replace(/\s+/g, '');
const API_PANEL_PASSCODE = "Mohmmed@2030#.";
// =========================================================================

// ============== أداة الإشعارات السريعة (Pro Toast) ==============
function showProToast(message) {
    const container = document.getElementById('proToastContainer');
    if (!container || !message) return;
    const toast = document.createElement('div');
    toast.className = 'pro-toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-8px)';
        toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
        setTimeout(() => toast.remove(), 260);
    }, 2600);
}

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

    if (targetId === 'analytics') {
        setTimeout(() => {
            if (typeof usageChart !== 'undefined' && usageChart) usageChart.resize();
            if (typeof reviewChart !== 'undefined' && reviewChart) reviewChart.resize();
            if (typeof radarChart !== 'undefined' && radarChart) radarChart.resize();
        }, 60);
    }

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
}, { passive: true });

let currentScale = 1;
try {
    const savedScale = parseFloat(localStorage.getItem('bac_font_scale_2027'));
    if (!isNaN(savedScale) && savedScale >= 0.85 && savedScale <= 1.2) {
        currentScale = savedScale;
        document.documentElement.style.setProperty('--font-scale', currentScale);
    }
} catch (_) {}

function changeFontSize(delta) {
    currentScale = Math.min(1.2, Math.max(0.85, Number((currentScale + delta * 0.05).toFixed(2))));
    document.documentElement.style.setProperty('--font-scale', currentScale);
    try { localStorage.setItem('bac_font_scale_2027', String(currentScale)); } catch (_) {}
    showProToast(delta > 0 ? '🔍 تم تكبير حجم الخط' : '🔎 تم تصغير حجم الخط');
}

// ============== نافذة استكشاف البحث وطباعته (research.pdf) ==============
function openResearchPdfModal() {
    const modal = document.getElementById('researchPdfModal');
    const frame = document.getElementById('researchPdfFrame');
    if (frame) {
        frame.src = 'research.pdf?v=' + Date.now();
    }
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

try {
    const savedTheme = localStorage.getItem('bac_theme_2027');
    if (savedTheme === 'dark' || savedTheme === 'light') {
        document.documentElement.setAttribute('data-theme', savedTheme);
        if (themeIcon) themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
    }
} catch (_) {}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const html = document.documentElement;
        const isDark = html.getAttribute('data-theme') === 'dark';
        const nextTheme = isDark ? 'light' : 'dark';
        html.setAttribute('data-theme', nextTheme);
        if (themeIcon) themeIcon.textContent = isDark ? '🌙' : '☀️';
        try { localStorage.setItem('bac_theme_2027', nextTheme); } catch (_) {}
        updateChartsTheme();
        showProToast(nextTheme === 'dark' ? '🌙 تم تفعيل الوضع الليلي' : '☀️ تم تفعيل الوضع النهاري');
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

// ============== 4. الأبحاث الفردية الكاملة لكل طالب (المشروع الثالث: AI, ML, DL, GenAI) ==============
const researchDetails = {
    mohamed: {
        axis: 'المشروع الثالث • المحور الأول: الذكاء الاصطناعي والبرمجة التقليدية',
        title: 'مفهوم الذكاء الاصطناعي وحل تصنيف البريد المزعج بالبرمجة التقليدية',
        author: 'إعداد الطالب: المبرمج محمد عماد عباس (قائد الفريق ومطور المنصة التفاعلية)',
        body:
            '<div class="modal-paper-section"><p><strong>موقع الذكاء الاصطناعي (AI) ضمن التسلسل الهيكلي:</strong> يمثل الذكاء الاصطناعي (AI) المظلة الشاملة لأي نظام أو سلوك برمجي يحاكي قدرات أو مهام تتطلب ذكاءً، ويتفرع منه التعلم الآلي (ML) ثم التعلم العميق (DL) الذي يعتمد على الشبكات العصبية متعددة الطبقات، وصولاً إلى الذكاء الاصطناعي التوليدي (GenAI) القادر على توليد نصوص وصور وأكواد ومحتوى جديد.</p></div>' +
            '<div class="modal-paper-section"><p><strong>تصنيف البريد المزعج بالبرمجة التقليدية:</strong> يعتمد النهج التقليدي على كتابة قواعد وشروط صريحة (مثل الكلمات المفتاحية أو عناوين المرسل أو الروابط المشبوهة) يحددها المبرمج مسبقاً بوضوح.</p></div>' +
            '<div class="modal-paper-section"><p><strong>تحديث القواعد يدوياً وتحدياتها:</strong> عندما يغير المرسلون أساليبهم أو يستخدمون تلاعبات لغوية أو رموزاً جديدة، يضطر المبرمج إلى مراجعة القواعد وتعديلها أو إضافة شروط جديدة يدوياً، وهو ما يزيد العبء الصياني كلما تعقدت الأنماط.</p></div>'
    },
    fawzy: {
        axis: 'المشروع الثالث • المحور الثاني: التعلم الآلي (ML)',
        title: 'التعلم الآلي وتدريب نموذج تصنيف البريد المزعج',
        author: 'إعداد الطالب: المبرمج فوزي حسين (مسؤول الدراسة الميدانية وجمع البيانات)',
        body:
            '<div class="modal-paper-section"><p><strong>التعلم من البيانات دون كتابة قاعدة يدوية لكل حالة:</strong> في التعلم الآلي (ML) يتعلم النموذج الأنماط الإحصائية من أمثلة سابقة من رسائل البريد الإلكتروني بدلاً من أن يكتب المبرمج قاعدة صريحة لكل حالة على حدة.</p></div>' +
            '<div class="modal-paper-section"><p><strong>التعلم بإشراف والتعلم بدون إشراف:</strong> يعتمد <em>التعلم بإشراف (Supervised Learning)</em> على بيانات مصنفة مسبقاً (مزعج أو غير مزعج) لتدريب النموذج على التنبؤ، بينما يبحث <em>التعلم بدون إشراف (Unsupervised Learning)</em> عن تجمعات أو أنماط كامنة في البيانات غير المصنفة.</p></div>' +
            '<div class="modal-paper-section"><p><strong>التدريب والاختبار وأثر جودة البيانات المسماة:</strong> يمر بناء النموذج بمرحلة التدريب لاكتساب الأنماط ثم مرحلة الاختبار على بيانات جديدة لقياس الأداء، وتؤثر <strong>جودة البيانات المسماة</strong> (دقتها وتنوعها وخلوها من التحيز أو الأخطاء) تأثيراً مباشراً في دقة التصنيف.</p></div>'
    },
    abdelrahman: {
        axis: 'المشروع الثالث • المحور الثالث: التعلم العميق (DL)',
        title: 'الشبكات العصبية الاصطناعية في التعلم العميق',
        author: 'إعداد الطالب: المبرمج مازن أبو صابر (محلل البيانات والترتيب الإحصائي)',
        body:
            '<div class="modal-paper-section"><p><strong>بنية الشبكات العصبية متعددة الطبقات:</strong> يقوم التعلم العميق (DL) على شبكات عصبية اصطناعية تتكون من طبقة إدخال وطبقات مخفية متعددة وطبقة إخراج، حيث تمر الإشارات والتمثيلات العددية عبر طبقات متتابعة.</p></div>' +
            '<div class="modal-paper-section"><p><strong>تدرج استخلاص السمات ودور المبرمج:</strong> تستخلص الطبقات الأولى سمات أولية بسيطة بينما تستخلص الطبقات الأعمق سمات مركبة وأكثر تجريداً، ويتركز دور المبرمج في اختيار المعمارية وتهيئة البيانات وضبط التدريب وتقييم النتائج.</p></div>' +
            '<div class="modal-paper-section"><p><strong>الحدود العلمية لتشبيه الشبكات العصبية بالدماغ البشري:</strong> رغم الاستلهام التاريخي من الخلايا العصبية البيولوجية، فإن العقد والعمليات الرياضية في الشبكات العصبية الاصطناعية تبسيط حسابي ولا تماثل الوعي أو الإدراك أو البيولوجيا المعقدة للدماغ البشري.</p></div>'
    },
    mohamed_ahmed: {
        axis: 'المشروع الثالث • المحور الرابع: المقارنة واستطلاع GenAI',
        title: 'مقارنة دور المبرمج بين النهجين واستطلاع GenAI',
        author: 'إعداد الطالب: المبرمج محمد أحمد (البحث النظري وتوثيق المراجع)',
        body:
            '<div class="modal-paper-section"><p><strong>الجهد والبيانات في البرمجة التقليدية مقابل التعلم الآلي:</strong> في البرمجة التقليدية يبذل المبرمج جهده في صياغة القواعد والشروط وصيانتها يدوياً، بينما في التعلم الآلي يوجه جهده نحو إعداد البيانات المسماة وتدريب النموذج واختباره.</p></div>' +
            '<div class="modal-paper-section"><p><strong>الدقة وقابلية التفسير:</strong> تتميز القواعد الصريحة بوضوح مسار القرار وسهولة تتبعه (قابلية التفسير)، بينما تتفوق نماذج التعلم الآلي في التعامل مع الأنماط المتغيرة والمعقدة إذا توافرت بيانات جيدة، مع حاجة أكبر لفحص السلوك والحدود.</p></div>' +
            '<div class="modal-paper-section"><p><strong>استطلاع رأي الطلاب حول استخدام أدوات GenAI:</strong> يعكس استطلاع طلاب الصف الثاني البكالوريا بمدرسة الجعفرية الثانوية المشتركة تنوع استخدام أدوات الذكاء الاصطناعي التوليدي بين المساعدة في الفهم والشرح والتلخيص والبرمجة، مع الحاجة المستمرة لمراجعة المخرجات والتحقق منها.</p></div>'
    },
    mohamed_emad5: {
        axis: 'المشروع الثالث • المحور الخامس: GenAI والهلوسة والخلاصة',
        title: 'تغير دور المبرمج مع الذكاء الاصطناعي التوليدي والهلوسة والتحقق والخلاصة',
        author: 'إعداد الطالب: المبرمج محمد عماد (منسق العرض والمراجعة والتحقق)',
        body:
            '<div class="modal-paper-section"><p><strong>تغير دور المبرمج مع الذكاء الاصطناعي التوليدي (GenAI):</strong> يتسع دور المبرمج من مجرد كتابة السطور يدوياً إلى صياغة التوجيهات والقيود، وتقييم المخرجات المقترحة، ودمجها بأمان ضمن الأنظمة البرمجية.</p></div>' +
            '<div class="modal-paper-section"><p><strong>ظاهرة «الهلوسة» وطرق التحقق:</strong> قد يولد نموذج GenAI نصاً أو كوداً أو معلومة غير صحيحة أو غير دقيقة رغم صياغته السلسة؛ لذا يجب التحقق من المخرجات عبر الاختبار العملي، ومراجعة الشروط والمنطق، ومقارنتها بالمصادر الموثوقة.</p></div>' +
            '<div class="modal-paper-section"><p><strong>الخلاصة والتكامل عبر الصفحات الخمس:</strong> يختلف دور المبرمج بين كتابة القواعد الصريحة وتحديثها يدوياً في البرمجة التقليدية وبين جمع البيانات وتسميتها وتدريب النموذج واختباره في التعلم الآلي، ويتسع مع GenAI لفحص المخرجات ومواجهة الهلوسة، ويتكامل عمل الفريق عبر ربط الصفحات الخمس في موقع موحد يستعرض التسلسل الهيكلي (AI, ML, DL, GenAI).</p></div>'
    }
};

const RESEARCH_KEYS = ['mohamed', 'fawzy', 'abdelrahman', 'mohamed_ahmed', 'mohamed_emad5'];

function openModal(key) {
    const data = researchDetails[key];
    if (!data) return;
    markResearchRead(key);
    document.getElementById('modalAxis').textContent = data.axis;
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalAuthor').textContent = data.author;
    document.getElementById('modalBody').innerHTML = data.body;

    const footer = document.getElementById('modalNavFooter');
    if (footer) {
        const idx = RESEARCH_KEYS.indexOf(key);
        const prevKey = RESEARCH_KEYS[(idx - 1 + RESEARCH_KEYS.length) % RESEARCH_KEYS.length];
        const nextKey = RESEARCH_KEYS[(idx + 1) % RESEARCH_KEYS.length];
        footer.innerHTML = '';

        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'modal-nav-btn';
        prevBtn.textContent = '➡️ المحور السابق';
        prevBtn.onclick = () => openModal(prevKey);

        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'modal-nav-btn';
        copyBtn.textContent = '📋 نسخ نص المحور';
        copyBtn.onclick = () => {
            const plain = data.title + '\n' + data.author + '\n\n' + document.getElementById('modalBody').innerText;
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(plain).then(() => showProToast('✅ تم نسخ نص المحور بنجاح')).catch(() => {});
            } else {
                const ta = document.createElement('textarea');
                ta.value = plain;
                document.body.appendChild(ta);
                ta.select();
                try { document.execCommand('copy'); showProToast('✅ تم نسخ نص المحور بنجاح'); } catch (_) {}
                ta.remove();
            }
        };

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'modal-nav-btn';
        nextBtn.textContent = 'المحور التالي ⬅️';
        nextBtn.onclick = () => openModal(nextKey);

        footer.appendChild(prevBtn);
        footer.appendChild(copyBtn);
        footer.appendChild(nextBtn);
    }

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
    science: { m1: '68%', l1: 'البرمجة والمعالجة الرياضية والفيزياء', m2: '68%', l2: 'يرون الخطر في الأخطاء المنطقية والهلوسة', m3: '22%', l3: 'يلاحظون صعوبة تتبع الخطوات في النماذج العميقة' },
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

let surveyState = JSON.parse(JSON.stringify(DEFAULT_SURVEY));
try {
    const savedSurvey = localStorage.getItem('bac_ai_survey_2027_v2');
    if (savedSurvey) surveyState = JSON.parse(savedSurvey);
} catch (_) {}

let usageChart, reviewChart, radarChart;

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

    const canvas3 = document.getElementById('radarChart');
    if (canvas3) {
        radarChart = new Chart(canvas3.getContext('2d'), {
            type: 'radar',
            data: {
                labels: ['التعامل مع الأنماط المعقدة', 'الاعتماد على البيانات', 'مرونة التحديث', 'قابلية التفسير'],
                datasets: [
                    {
                        label: 'البرمجة التقليدية',
                        data: [30, 15, 25, 95],
                        borderColor: '#d4af37',
                        backgroundColor: 'rgba(212, 175, 55, 0.18)',
                        borderWidth: 2
                    },
                    {
                        label: 'التعلم الآلي (ML)',
                        data: [75, 75, 70, 65],
                        borderColor: '#0284c7',
                        backgroundColor: 'rgba(2, 132, 199, 0.18)',
                        borderWidth: 2
                    },
                    {
                        label: 'التعلم العميق (DL)',
                        data: [92, 95, 80, 30],
                        borderColor: '#38e8ff',
                        backgroundColor: 'rgba(56, 232, 255, 0.16)',
                        borderWidth: 2
                    },
                    {
                        label: 'التوليدي (GenAI)',
                        data: [90, 85, 95, 45],
                        borderColor: '#10b981',
                        backgroundColor: 'rgba(16, 185, 129, 0.16)',
                        borderWidth: 2
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: { color: textColor, font: { family: 'Cairo' } } }
                },
                scales: {
                    r: {
                        min: 0,
                        max: 100,
                        ticks: { display: false },
                        pointLabels: { color: textColor, font: { family: 'Cairo', size: 12, weight: '700' } },
                        grid: { color: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,41,66,0.12)' },
                        angleLines: { color: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,41,66,0.12)' }
                    }
                }
            }
        });
    }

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
    if (radarChart) {
        const gridClr = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,41,66,0.12)';
        radarChart.options.plugins.legend.labels.color = textColor;
        radarChart.options.scales.r.pointLabels.color = textColor;
        radarChart.options.scales.r.grid.color = gridClr;
        radarChart.options.scales.r.angleLines.color = gridClr;
        radarChart.update();
    }
}

function submitLiveSurvey(e) {
    e.preventDefault();
    const pIdx = +document.getElementById('surveyPurpose').value;
    const rIdx = +document.getElementById('surveyReview').value;

    surveyState.purposeCounts[pIdx]++;
    surveyState.reviewCounts[rIdx]++;
    surveyState.total++;

    try { localStorage.setItem('bac_ai_survey_2027_v2', JSON.stringify(surveyState)); } catch (_) {}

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
    try { localStorage.removeItem('bac_ai_survey_2027_v2'); } catch (_) {}
    if (usageChart && reviewChart) {
        usageChart.data.datasets[0].data = surveyState.purposeCounts;
        reviewChart.data.datasets[0].data = surveyState.reviewCounts;
        usageChart.update();
        reviewChart.update();
    }
    syncSurveyUI();
    document.getElementById('surveyFeedback').textContent = '🔄 تمت استعادة البيانات الأصلية (100 طالب).';
}

// ============== 6. محاكي التحقق والاعتماد الواعي ==============
function calculateScore() {
    const hours = +document.getElementById('hoursInput').value;
    const verify = +document.getElementById('verifyInput').value;
    document.getElementById('hoursVal').textContent = hours + ' ساعات';
    document.getElementById('verifyVal').textContent = verify + '%';

    const badge = document.getElementById('resultBadge');
    const text = document.getElementById('resultText');

    if (verify >= 65 && hours <= 12) {
        badge.textContent = '🌟 نموذج التحقق والاعتماد الواعي';
        text.textContent = 'أنت تراجع المخرجات وتختبر صحتها وتتحقق من مصادرها قبل اعتمادها في عملك الدراسي أو البرمجي.';
    } else if (verify < 40) {
        badge.textContent = '⚠️ خطر الانزلاق وراء الهلوسة دون تحقق';
        text.textContent = 'نسبة التحقق منخفضة؛ الاعتماد المباشر على مخرجات GenAI دون فحص أو اختبار يزيد من احتمالية الوقوع في أخطاء الهلوسة.';
    } else {
        badge.textContent = '⚖️ مراجعة متوسطة تحتاج لتعزيز التحقق';
        text.textContent = 'ننصح بزيادة فحص المخرجات ومقارنة المعلومات بالمصادر الموثوقة واختبار النتائج عملياً قبل الاعتماد النهائي.';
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
    showProToast('🏆 تم إصدار شهادة الاعتماد الرسمية');
}

// =========================================================================
// ============== 8. مساعد الذكاء الاصطناعي العالمي الفائق =================
// =========================================================================
let aiChatHistory = [];
let activeTypingTimer = null;
let activeAiAbortController = null;
const aiResponseCache = new Map();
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
    if (inp) {
        try { inp.value = localStorage.getItem('custom_gemini_key_2027') || ''; } catch (_) {}
    }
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
        try { localStorage.setItem('custom_gemini_key_2027', val); } catch (_) {}
        document.getElementById('proApiPanel').classList.remove('open');
        appendSystemNotice('✅ تم تفعيل مفتاح Google Gemini API الشخصي بنجاح وتم قفل اللوحة!');
    } else if (!val) {
        try { localStorage.removeItem('custom_gemini_key_2027'); } catch (_) {}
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
        box.innerHTML = '<div class="bot-msg">مرحباً بك في المساعد الذكي للمشروع الثالث «التسلسل الهيكلي لتقنيات الذكاء الاصطناعي: AI, ML, DL, GenAI» 2027! 🚀\nاسألني عن المحاور الخمسة، تصنيف البريد المزعج، التعلم الآلي، الشبكات العصبية، أو الهلوسة والتحقق.</div>';
    }
}

function exportChatTranscript() {
    if (!aiChatHistory.length) {
        appendSystemNotice('ℹ️ ابدأ بطرح سؤال أولاً لتصدير المحادثة.');
        return;
    }
    let content = 'تقرير محادثة المساعد البحثي الذكي — المشروع الثالث (AI, ML, DL, GenAI) 2027\n';
    content += 'مدرسة الجعفرية الثانوية المشتركة | تطوير: المبرمج محمد عماد عباس (01055212909)\n';
    content += 'التاريخ: ' + new Date().toLocaleString('ar-EG') + '\n';
    content += '====================================================\n\n';
    aiChatHistory.forEach(item => {
        content += (item.role === 'user' ? '👤 الزائر: ' : '🤖 المساعد الذكي: ') + item.text + '\n\n';
    });

    const blob = new Blob(['\uFEFF' + content], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'تقرير_المشروع_الثالث_2027.txt';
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
        return '📱 رقم التواصل والواتساب المباشر لقائد الفريق ومطور المنصة المبرمج محمد عماد عباس:\n01055212909\nمتاح لأي استفسارات حول المشروع الثالث بمدرسة الجعفرية الثانوية المشتركة.';
    }
    if (text.includes('فريق') || text.includes('قائد') || text.includes('محمد عماد') || text.includes('فوزي') || text.includes('مازن') || text.includes('محمد أحمد') || text.includes('اعضاء') || text.includes('أعضاء') || text.includes('محاور')) {
        return '👥 فريق المشروع الثالث بمدرسة الجعفرية الثانوية المشتركة (2027):\n1. المبرمج محمد عماد عباس: المحور الأول (AI والبرمجة التقليدية) وتطوير المنصة — 01055212909.\n2. المبرمج فوزي حسين: المحور الثاني (التعلم الآلي وتدريب نموذج تصنيف البريد المزعج).\n3. المبرمج مازن أبو صابر: المحور الثالث (الشبكات العصبية الاصطناعية في التعلم العميق).\n4. المبرمج محمد أحمد: المحور الرابع (مقارنة دور المبرمج بين النهجين واستطلاع GenAI).\n5. المبرمج محمد عماد: المحور الخامس (تغير دور المبرمج مع GenAI والهلوسة والتحقق والخلاصة).';
    }
    if (text.includes('هلوسة') || text.includes('تحقق') || text.includes('genai') || text.includes('توليدي')) {
        return '🧠 GenAI والهلوسة والتحقق:\n• يتسع دور المبرمج مع الذكاء الاصطناعي التوليدي (GenAI) ليشمل تقييم المخرجات ومواجهة ظاهرة «الهلوسة» (توليد معلومات أو أكواد غير دقيقة بصياغة واثقة).\n• يتم التحقق عبر فحص المخرجات واختبارها عملياً ومقارنتها بالمصادر الموثوقة قبل الاعتماد عليها.';
    }
    if (text.includes('تعلم آلي') || text.includes('تعلم الي') || text.includes('بيانات') || text.includes('إشراف') || text.includes('اشراف') || text.includes('ml')) {
        return '⚙️ التعلم الآلي (ML) وتصنيف البريد المزعج:\n• يتعلم النموذج من البيانات دون كتابة قاعدة يدوية لكل حالة.\n• يشمل التعلم بإشراف والتعلم بدون إشراف، ويمر بمراحل التدريب والاختبار.\n• تؤثر جودة البيانات المسماة مباشرة في دقة التصنيف.';
    }
    if (text.includes('تقليدية') || text.includes('قواعد') || text.includes('مزعج') || text.includes('بريد') || text.includes('فرق') || text.includes('مقارنة') || text.includes('نهجين')) {
        return '⚖️ مقارنة دور المبرمج بين البرمجة التقليدية والتعلم الآلي:\n• في البرمجة التقليدية: يكتب المبرمج قواعد وشروطاً صريحة ويحدثها يدوياً مع تغير الأساليب.\n• في التعلم الآلي: يركز على جمع البيانات وتسميتها وتدريب النموذج واختباره.\n• يختلفان في الجهد والبيانات والدقة وقابلية التفسير.';
    }
    if (text.includes('شبكات') || text.includes('عصبية') || text.includes('عميق') || text.includes('دماغ') || text.includes('dl') || text.includes('تسلسل')) {
        return '🔗 التسلسل الهيكلي (AI, ML, DL, GenAI) والتعلم العميق:\n• يمثل AI المظلة الشاملة، يليه ML، ثم DL القائم على الشبكات العصبية متعددة الطبقات وتدرج استخلاص السمات، ثم GenAI.\n• تشبيه الشبكات العصبية بالدماغ له حدود علمية واضحة فلا يماثله في الوعي أو الإدراك.';
    }
    const mathAns = trySolveMath(q);
    if (mathAns) return mathAns;

    return 'بخصوص سؤالك عن «' + q.trim() + '» ضمن المشروع الثالث (التسلسل الهيكلي لتقنيات الذكاء الاصطناعي: AI, ML, DL, GenAI):\n• يختلف دور المبرمج في حل مشكلة مثل تصنيف البريد المزعج بين كتابة القواعد الصريحة وتحديثها يدوياً في البرمجة التقليدية، وبين جمع البيانات وتسميتها وتدريب النموذج واختباره في التعلم الآلي، ويتسع مع GenAI لفحص المخرجات ومواجهة الهلوسة.\n• يمكنك استعراض وطباعة البحث كاملاً من زر «📄 استكشاف البحث وطباعته» بالأعلى.';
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
    if (t.includes('هلوسة') || t.includes('تحقق') || t.includes('genai')) {
        return ['الفرق بين النهجين', 'التعلم الآلي والبيانات المسماة', 'المحاور الخمسة'];
    }
    if (t.includes('تعلم') || t.includes('تقليدية') || t.includes('بريد')) {
        return ['الهلوسة والتحقق', 'الشبكات العصبية والتعلم العميق', 'المحاور الخمسة'];
    }
    return ['الفرق بين النهجين 📊', 'الهلوسة والتحقق 🧠', 'المحاور الخمسة ⚡'];
}

function formatProBotHtml(text) {
    const escaped = String(text || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    return escaped
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/^\s*[-*]\s+/gm, '• ')
        .replace(/\n/g, '<br>');
}

function stopActiveAiGeneration() {
    if (activeAiAbortController) {
        try { activeAiAbortController.abort(); } catch (_) {}
        activeAiAbortController = null;
    }
    if (activeTypingTimer) {
        clearInterval(activeTypingTimer);
        activeTypingTimer = null;
    }
    const stopBtn = document.getElementById('proStopAiBtn');
    if (stopBtn) stopBtn.remove();
}

function finalizeBotMessageActions(botDiv, fullText, sourceLabel, question) {
    const box = document.getElementById('aiChatMessages');
    aiChatHistory.push({ role: 'assistant', text: fullText });
    if (aiChatHistory.length > 12) aiChatHistory = aiChatHistory.slice(-12);

    const stopBtn = document.getElementById('proStopAiBtn');
    if (stopBtn) stopBtn.remove();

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
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(fullText);
        } else {
            const ta = document.createElement('textarea');
            ta.value = fullText;
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); } catch (_) {}
            ta.remove();
        }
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
}

function renderStreamedBotResponse(botDiv, fullText, sourceLabel, question) {
    const box = document.getElementById('aiChatMessages');
    const textSpan = document.createElement('div');
    botDiv.textContent = '';
    botDiv.appendChild(textSpan);

    let idx = 0;
    const step = Math.max(4, Math.ceil(fullText.length / 22));

    if (activeTypingTimer) clearInterval(activeTypingTimer);
    activeTypingTimer = setInterval(() => {
        idx += step;
        if (idx >= fullText.length) {
            textSpan.innerHTML = formatProBotHtml(fullText);
            clearInterval(activeTypingTimer);
            activeTypingTimer = null;
            finalizeBotMessageActions(botDiv, fullText, sourceLabel, question);
        } else {
            textSpan.innerHTML = formatProBotHtml(fullText.slice(0, idx)) + ' ▍';
            if (box) box.scrollTop = box.scrollHeight;
        }
    }, 12);
}

async function streamGeminiLive(modelName, apiKey, promptText, onChunk, signal) {
    const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(modelName) + ':streamGenerateContent?alt=sse';
    const res = await fetch(url, {
        method: 'POST',
        signal,
        headers: {
            'Content-Type': 'application/json',
            'X-goog-api-key': apiKey
        },
        body: JSON.stringify({
            contents: [{ parts: [{ text: promptText }] }],
            generationConfig: {
                temperature: 0.5,
                maxOutputTokens: 650,
                thinkingConfig: { thinkingBudget: 0 }
            }
        })
    });

    if (!res.ok) {
        const err = new Error('HTTP ' + res.status);
        err.status = res.status;
        throw err;
    }

    if (!res.body || typeof res.body.getReader !== 'function') {
        const rawText = await res.text();
        let combined = '';
        rawText.split('\n').forEach(line => {
            if (line.startsWith('data:')) {
                try {
                    const obj = JSON.parse(line.slice(5).trim());
                    const part = obj?.candidates?.[0]?.content?.parts?.[0]?.text || '';
                    combined += part;
                } catch (_) {}
            }
        });
        if (combined.trim()) onChunk(combined);
        return combined.trim();
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';
    let fullText = '';

    while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith('data:')) continue;
            const jsonStr = trimmed.slice(5).trim();
            if (!jsonStr || jsonStr === '[DONE]') continue;
            try {
                const parsed = JSON.parse(jsonStr);
                const chunkText = parsed?.candidates?.[0]?.content?.parts?.[0]?.text || '';
                if (chunkText) {
                    fullText += chunkText;
                    onChunk(fullText);
                }
            } catch (_) {}
        }
    }

    return fullText.trim();
}

async function queryGlobalCloudRace(systemPrompt, question, historyMessages, signal) {
    const fetchPollinationsModel = async (modelId, label) => {
        const res = await fetchWithTimeout(
            'https://text.pollinations.ai/openai',
            {
                method: 'POST',
                signal,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: modelId,
                    messages: [
                        { role: 'system', content: systemPrompt },
                        ...historyMessages
                    ]
                })
            },
            5500
        );
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        const text = cleanAIOutput(data?.choices?.[0]?.message?.content);
        if (!text) throw new Error('Empty output');
        return { text, source: label };
    };

    const fetchWikipediaAr = async () => {
        const cleanQ = question.replace(/[؟?!.,،"«»]/g, '').trim();
        if (cleanQ.length < 3) throw new Error('Too short');
        const searchUrl = 'https://ar.wikipedia.org/w/api.php?action=opensearch&search=' +
            encodeURIComponent(cleanQ) + '&limit=1&namespace=0&format=json&origin=*';
        const sRes = await fetchWithTimeout(searchUrl, { signal }, 4000);
        if (!sRes.ok) throw new Error('Wiki search failed');
        const sData = await sRes.json();
        const title = sData?.[1]?.[0];
        if (!title) throw new Error('No wiki title');
        const sumUrl = 'https://ar.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(title);
        const sumRes = await fetchWithTimeout(sumUrl, { signal }, 4000);
        if (!sumRes.ok) throw new Error('Wiki summary failed');
        const sumData = await sumRes.json();
        if (!sumData?.extract || sumData.extract.length < 25) throw new Error('No extract');
        return {
            text: '📚 **' + title + '**\n' + sumData.extract,
            source: '📚 Wikipedia Global'
        };
    };

    return Promise.any([
        fetchPollinationsModel('openai', '🌐 Global Cloud (OpenAI)'),
        fetchPollinationsModel('mistral', '🌐 Global Cloud (Mistral)'),
        fetchWikipediaAr()
    ]);
}

async function askBot(question) {
    injectProChatbotUI();
    stopActiveAiGeneration();

    const box = document.getElementById('aiChatMessages');
    if (!box) return;

    const userDiv = document.createElement('div');
    userDiv.className = 'user-msg';
    userDiv.textContent = question;
    box.appendChild(userDiv);

    aiChatHistory.push({ role: 'user', text: question });

    const botDiv = document.createElement('div');
    botDiv.className = 'bot-msg';
    botDiv.style.whiteSpace = 'normal';
    botDiv.innerHTML = '<span style="opacity:0.8;">⚡ جاري الاتصال بأسرع سيرفر عالمي...</span>';
    box.appendChild(botDiv);
    box.scrollTop = box.scrollHeight;

    const qNorm = question.trim().toLowerCase();
    const isInstantLocal =
        qNorm.includes('رقم') ||
        qNorm.includes('واتس') ||
        qNorm.includes('تليفون') ||
        qNorm.includes('موبايل') ||
        trySolveMath(question) !== null;

    if (isInstantLocal) {
        setTimeout(() => {
            renderStreamedBotResponse(botDiv, getUniversalKnowledgeReply(question), '⚡ استجابة فورية', question);
        }, 80);
        return;
    }

    if (aiResponseCache.has(qNorm)) {
        const cached = aiResponseCache.get(qNorm);
        setTimeout(() => {
            renderStreamedBotResponse(botDiv, cached.text, cached.source + ' (ذاكرة فورية)', question);
        }, 70);
        return;
    }

    let customSavedKey = '';
    try { customSavedKey = (localStorage.getItem('custom_gemini_key_2027') || '').trim(); } catch (_) {}
    const activeGeminiKey = customSavedKey || DEFAULT_GEMINI_KEY;

    const recentMemory = aiChatHistory
        .slice(-4)
        .map(m => (m.role === 'user' ? 'المستخدم: ' : 'المساعد: ') + m.text)
        .join('\n');

    const systemPrompt =
        'أنت المساعد البحثي الذكي السريع للمشروع الثالث "التسلسل الهيكلي لتقنيات الذكاء الاصطناعي: AI, ML, DL, GenAI" (2026-2027) بمدرسة الجعفرية الثانوية المشتركة (إدارة أبو حماد التعليمية - الصف الثاني البكالوريا). ' +
        'قائد الفريق ومطور المنصة: المبرمج محمد عماد عباس (01055212909 - المحور الأول: مفهوم الذكاء الاصطناعي وتصنيف البريد المزعج بالبرمجة التقليدية). ' +
        'الأعضاء: المبرمج فوزي حسين (المحور الثاني: التعلم الآلي وتدريب نموذج تصنيف البريد المزعج وجودة البيانات المسماة)، ' +
        'المبرمج مازن أبو صابر (المحور الثالث: الشبكات العصبية الاصطناعية في التعلم العميق)، ' +
        'المبرمج محمد أحمد (المحور الرابع: مقارنة دور المبرمج بين النهجين واستطلاع GenAI)، ' +
        'والمبرمج محمد عماد (المحور الخامس: تغير دور المبرمج مع GenAI والهلوسة والتحقق والخلاصة). ' +
        'أجب بالعربية الفصحى المبسطة أو المصرية المهذبة مباشرة وبإيجاز علمي منظم ومفيد بدون مقدمات طويلة.';

    const toolbar = document.getElementById('proAiToolbar');
    if (toolbar && !document.getElementById('proStopAiBtn')) {
        const stopBtn = document.createElement('button');
        stopBtn.type = 'button';
        stopBtn.id = 'proStopAiBtn';
        stopBtn.className = 'pro-tool-btn';
        stopBtn.textContent = '⏹ إيقاف';
        stopBtn.onclick = stopActiveAiGeneration;
        const btnsWrap = toolbar.querySelector('.pro-ai-tools-btns');
        if (btnsWrap) btnsWrap.prepend(stopBtn);
    }

    activeAiAbortController = new AbortController();
    const timeoutId = setTimeout(() => {
        if (activeAiAbortController) activeAiAbortController.abort();
    }, 10000);

    let liveReply = null;
    let sourceName = '🧠 AI Pro Engine';

    // 1) Try Google Gemini Global Models in order: gemini-2.5-flash -> gemini-2.5-flash-lite
    if (activeGeminiKey) {
        const geminiModels = [
            { id: 'gemini-2.5-flash', label: '⚡ Gemini 2.5 Flash (Google)' },
            { id: 'gemini-2.5-flash-lite', label: '⚡ Gemini 2.5 Lite (Google)' }
        ];
        const streamTextEl = document.createElement('div');

        for (const gm of geminiModels) {
            try {
                let startedStreaming = false;
                const fullStreamed = await streamGeminiLive(
                    gm.id,
                    activeGeminiKey,
                    systemPrompt + '\n\nسياق المحادثة:\n' + recentMemory,
                    (partial) => {
                        if (!startedStreaming) {
                            startedStreaming = true;
                            botDiv.textContent = '';
                            botDiv.appendChild(streamTextEl);
                        }
                        streamTextEl.innerHTML = formatProBotHtml(partial) + ' ▍';
                        box.scrollTop = box.scrollHeight;
                    },
                    activeAiAbortController.signal
                );
                const cleaned = cleanAIOutput(fullStreamed);
                if (cleaned) {
                    clearTimeout(timeoutId);
                    liveReply = cleaned;
                    sourceName = gm.label;
                    streamTextEl.innerHTML = formatProBotHtml(liveReply);
                    aiResponseCache.set(qNorm, { text: liveReply, source: sourceName });
                    finalizeBotMessageActions(botDiv, liveReply, sourceName, question);
                    activeAiAbortController = null;
                    return;
                }
            } catch (err) {
                if (err && err.name === 'AbortError' && !activeAiAbortController) {
                    clearTimeout(timeoutId);
                    return;
                }
            }
        }
    }

    // 2) Parallel Race across Global Cloud AI Servers (OpenAI / Mistral / Wikipedia Arabic)
    if (!liveReply && activeAiAbortController && !activeAiAbortController.signal.aborted) {
        try {
            const historyMsgs = aiChatHistory.slice(-4).map(m => ({ role: m.role, content: m.text }));
            const raced = await queryGlobalCloudRace(systemPrompt, question, historyMsgs, activeAiAbortController.signal);
            if (raced && raced.text) {
                liveReply = raced.text;
                sourceName = raced.source;
                aiResponseCache.set(qNorm, { text: liveReply, source: sourceName });
            }
        } catch (_) {}
    }

    clearTimeout(timeoutId);
    activeAiAbortController = null;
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

// ============== 9. وضع العرض التقديمي (PDF 12 شريحة • تقليب تلقائي كل 5 ثواني • صوت song.mp4) ==============
const PRESENTATION_PDF_URL = 'ai-hierarchy-presentation.pdf';
const PRESENTATION_AUDIO_URL = 'song.mp4';
const AUTO_SLIDE_INTERVAL_MS = 5000;

let pdfDocInstance = null;
let currentSlide = 1;
let totalPdfSlides = 12;
let autoSlideTimer = null;
let presentationAudioEl = null;
let isRenderingSlide = false;

function getPresentationAudio() {
    if (!presentationAudioEl) {
        const existing = document.querySelector('audio[src*="song.mp4"], video[src*="song.mp4"]');
        if (existing) {
            presentationAudioEl = existing;
        } else {
            const audio = document.createElement('audio');
            audio.id = 'presentationSongAudio';
            audio.src = PRESENTATION_AUDIO_URL;
            audio.loop = true;
            audio.preload = 'auto';
            audio.style.display = 'none';
            document.body.appendChild(audio);
            presentationAudioEl = audio;
        }
    }
    return presentationAudioEl;
}

function playPresentationAudio() {
    const audio = getPresentationAudio();
    if (!audio) return;
    try {
        audio.currentTime = 0;
        audio.muted = false;
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {});
        }
    } catch (_) {}
}

function stopPresentationAudio() {
    const audio = getPresentationAudio();
    if (!audio) return;
    try {
        audio.pause();
        audio.currentTime = 0;
    } catch (_) {}
}

function togglePresentationAudio() {
    const audio = getPresentationAudio();
    const btn = document.getElementById('insidePresentationAudioBtn');
    if (!audio) return;
    if (!audio.paused) {
        audio.pause();
        if (btn) btn.textContent = '🎵 تشغيل الفيديو';
    } else {
        audio.muted = false;
        audio.play().catch(() => {});
        if (btn) btn.textContent = '🔊 إيقاف الفيديو';
    }
}

function stopAutoSlideTimer() {
    if (autoSlideTimer) {
        clearInterval(autoSlideTimer);
        autoSlideTimer = null;
    }
}

function startAutoSlideTimer() {
    stopAutoSlideTimer();
    autoSlideTimer = setInterval(() => {
        const overlay = document.getElementById('presentationOverlay');
        if (!overlay || !overlay.classList.contains('active')) {
            stopAutoSlideTimer();
            return;
        }
        nextSlide();
    }, AUTO_SLIDE_INTERVAL_MS);
}

async function ensurePdfJsLoaded() {
    if (window.pdfjsLib) return window.pdfjsLib;
    await new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
    });
    if (window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
            'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    }
    return window.pdfjsLib;
}

async function loadPresentationPdf() {
    if (pdfDocInstance) return pdfDocInstance;
    const pdfjsLib = await ensurePdfJsLoaded();
    if (!pdfjsLib) throw new Error('PDF.js unavailable');
    const loadingTask = pdfjsLib.getDocument(PRESENTATION_PDF_URL);
    pdfDocInstance = await loadingTask.promise;
    totalPdfSlides = pdfDocInstance.numPages || 12;
    return pdfDocInstance;
}

async function renderSlide() {
    const counter = document.getElementById('slideCounter');
    const stage = document.getElementById('presStage');
    if (!stage) return;

    if (counter) {
        counter.textContent = currentSlide + ' / ' + totalPdfSlides;
    }

    if (isRenderingSlide) return;
    isRenderingSlide = true;

    try {
        const pdf = await loadPresentationPdf();
        totalPdfSlides = pdf.numPages || 12;
        if (currentSlide < 1) currentSlide = totalPdfSlides;
        if (currentSlide > totalPdfSlides) currentSlide = 1;
        if (counter) counter.textContent = currentSlide + ' / ' + totalPdfSlides;

        const page = await pdf.getPage(currentSlide);
        const stageRect = stage.getBoundingClientRect();
        const maxW = Math.max(320, (stageRect.width || window.innerWidth) - 48);
        const maxH = Math.max(240, (stageRect.height || window.innerHeight) - 48);

        const baseViewport = page.getViewport({ scale: 1 });
        const fitScale = Math.min(maxW / baseViewport.width, maxH / baseViewport.height);
        const renderScale = Math.max(1, fitScale * (window.devicePixelRatio || 1.5));
        const viewport = page.getViewport({ scale: renderScale });

        stage.innerHTML =
            '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;padding:12px;">' +
            '<canvas id="pdfSlideCanvas" style="max-width:100%;max-height:100%;border-radius:14px;box-shadow:0 20px 50px rgba(0,0,0,0.55);background:#ffffff;"></canvas>' +
            '</div>';

        const canvas = document.getElementById('pdfSlideCanvas');
        if (canvas) {
            const ctx = canvas.getContext('2d');
            canvas.width = Math.floor(viewport.width);
            canvas.height = Math.floor(viewport.height);
            canvas.style.width = Math.floor(viewport.width / (window.devicePixelRatio || 1.5)) + 'px';
            canvas.style.height = Math.floor(viewport.height / (window.devicePixelRatio || 1.5)) + 'px';
            await page.render({ canvasContext: ctx, viewport }).promise;
        }
    } catch (_) {
        stage.innerHTML =
            '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">' +
            '<iframe src="' + PRESENTATION_PDF_URL + '#page=' + currentSlide + '&toolbar=0&navpanes=0" style="width:100%;height:100%;min-height:72vh;border:none;border-radius:14px;background:#fff;" title="العرض التقديمي"></iframe>' +
            '</div>';
    } finally {
        isRenderingSlide = false;
    }
}

function openPresentation() {
    currentSlide = 1;
    const overlay = document.getElementById('presentationOverlay');
    if (overlay) overlay.classList.add('active');
    playPresentationAudio();
    renderSlide();
    startAutoSlideTimer();
}

function closePresentation() {
    stopAutoSlideTimer();
    stopPresentationAudio();
    const overlay = document.getElementById('presentationOverlay');
    if (overlay) overlay.classList.remove('active');
}

function nextSlide() {
    currentSlide = (currentSlide % totalPdfSlides) + 1;
    renderSlide();
    startAutoSlideTimer();
}

function prevSlide() {
    currentSlide = ((currentSlide - 2 + totalPdfSlides) % totalPdfSlides) + 1;
    renderSlide();
    startAutoSlideTimer();
}

document.addEventListener('keydown', (e) => {
    const pres = document.getElementById('presentationOverlay');
    if (pres && pres.classList.contains('active')) {
        if (e.key === 'ArrowLeft') nextSlide();
        if (e.key === 'ArrowRight') prevSlide();
        if (e.key === 'Escape') closePresentation();
        return;
    }
    if (e.key === 'Escape') {
        closeModalDirect();
        closeGuideModalDirect();
        closeResearchPdfModalDirect();
        const chatWin = document.getElementById('aiChatWindow');
        if (chatWin) chatWin.classList.remove('open');
    }
});

// ============== 10. الباركود الذكي القابل للمسح الفعلي بالكاميرا ==============
function renderRealQRCode() {
    const container = document.getElementById('qrcode');
    if (!container) return;

    const summaryPdfUrl = 'https://mohamed-emad-2027.github.io/pro-2027/Summary.pdf';
    const qrApiUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=220x220&ecc=M&color=0f2942&bgcolor=ffffff&data=' + encodeURIComponent(summaryPdfUrl);

    const img = document.createElement('img');
    img.src = qrApiUrl;
    img.alt = 'QR Code استعراض ملخص البحث';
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
            '</svg>';
    };

    container.innerHTML = '';
    container.appendChild(img);
}

// ============== 11. قائمة المراجع وكلمات المراجعة التفاعلية ==============
const MODERN_REVIEW_NOTES = {
    hierarchy: 'الذكاء الاصطناعي يمثل الإطار العام للأنظمة الذكية، ويتفرع منه التعلم الآلي المعتمد على البيانات، ثم التعلم العميق متعدد الطبقات، وصولاً إلى الذكاء الاصطناعي التوليدي الذي يتطلب تحققاً مستمراً.',
    'rules-vs-ml': 'في البرمجة التقليدية يكتب المبرمج قواعد وشروطاً صريحة ويحدثها يدوياً مع تغير الأنماط، بينما في التعلم الآلي يركز على إعداد البيانات وتدريب النموذج واختباره لاستخلاص الأنماط من الأمثلة.',
    'data-split': 'تؤثر جودة البيانات المسماة وتنوعها وسلامتها مباشرة في دقة النموذج، كما يُعد الفصل الواضح بين بيانات التدريب والاختبار أساساً لقياس التعميم الحقيقي للنموذج.',
    'brain-limits': 'رغم أن الشبكات العصبية الاصطناعية تستلهم فكرة الطبقات والوحدات الحسابية، فإنها تختلف جوهرياً عن الدماغ البشري ولا تماثل وعيه أو إدراكه أو تعقيده البيولوجي.',
    'hallucination-verify': 'قد تنتج النماذج التوليدية (GenAI) معلومات أو أكواد غير دقيقة تبدو مقنعة لغوياً (الهلوسة)، مما يجعل الفحص العملي ومراجعة المنطق والتحقق من المصادر الموثوقة خطوة لا غنى عنها.'
};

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
        .ref-num {
            width: 30px;
            height: 30px;
            border-radius: 50%;
            background: var(--primary);
            color: #fbbf24;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-weight: 800;
            flex-shrink: 0;
            font-size: 0.88rem;
        }
    `;
    document.head.appendChild(style);
}

function filterReferences(category, btn) {
    const filterGroup = btn && btn.closest('.ref-filter-group');
    const allFilterBtns = filterGroup
        ? filterGroup.querySelectorAll('.ref-filter-btn')
        : document.querySelectorAll('.references-card .ref-filter-group .ref-filter-btn');

    allFilterBtns.forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const targetAxis = String(category || 'all').trim();
    const items = document.querySelectorAll('#interactiveRefsList .ref-item, #interactiveRefsList a');

    items.forEach(item => {
        const axesAttr = (item.getAttribute('data-axes') || '').trim();
        const axesList = axesAttr ? axesAttr.split(',').map(s => s.trim()) : [];
        const matches = targetAxis === 'all' || axesList.includes(targetAxis);
        item.style.display = matches ? 'flex' : 'none';
    });
}

function selectReviewKeyword(kwKey, btn) {
    const kwBtns = document.querySelectorAll('#modernReviewKeywords .ref-filter-btn');
    kwBtns.forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const noteEl = document.getElementById('modernReviewNote');
    if (noteEl && MODERN_REVIEW_NOTES[kwKey]) {
        noteEl.textContent = MODERN_REVIEW_NOTES[kwKey];
    }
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

// ============== 13. القائمة الجانبية الإضافية السريعة (برمجتهالك + أوراق بحثية) ==============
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
                right: -330px;
                width: min(310px, 85vw);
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
                gap: 8px;
                padding-bottom: 14px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.14);
            }
            .j-brand-banner {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                flex: 1;
                min-width: 0;
            }
            .j-brand-title-wrap {
                display: flex;
                align-items: center;
                gap: 8px;
                min-width: 0;
            }
            .j-brand-name {
                color: #ffffff;
                font-size: 1.06rem;
                font-weight: 900;
                line-height: 1.2;
                white-space: nowrap;
            }
            .j-brand-badge {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                padding: 4px 9px;
                border-radius: 999px;
                background: rgba(212, 175, 55, 0.16);
                border: 1px solid rgba(251, 191, 36, 0.45);
                color: #fbbf24;
                font-size: 0.74rem;
                font-weight: 800;
                white-space: nowrap;
                flex-shrink: 0;
            }
            .j-brand-papers-svg {
                width: 24px;
                height: 24px;
                flex-shrink: 0;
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
                flex-shrink: 0;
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
                <div class="j-brand-banner">
                    <div class="j-brand-title-wrap">
                        <svg class="j-brand-papers-svg" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <rect x="5" y="7" width="15" height="19" rx="2.5" fill="#1e4976" stroke="#fbbf24" stroke-width="1.8"/>
                            <path d="M10 4H23C24.6569 4 26 5.34315 26 7V22" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/>
                            <line x1="8.5" y1="12" x2="16.5" y2="12" stroke="#e2e8f0" stroke-width="1.6" stroke-linecap="round"/>
                            <line x1="8.5" y1="16" x2="16.5" y2="16" stroke="#e2e8f0" stroke-width="1.6" stroke-linecap="round"/>
                            <line x1="8.5" y1="20" x2="13.5" y2="20" stroke="#fbbf24" stroke-width="1.6" stroke-linecap="round"/>
                        </svg>
                        <strong class="j-brand-name">برمجتهالك</strong>
                    </div>
                    <span class="j-brand-badge">📄 أوراق بحثية</span>
                </div>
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

// ============== 14. حركات الظهور التدريجي عند التمرير (Scroll Reveal) ==============
function initScrollReveal() {
    if (!('IntersectionObserver' in window)) return;
    const targets = document.querySelectorAll('.glass-card, .research-card, .member-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                entry.target.classList.remove('reveal-ready');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    targets.forEach(el => {
        el.classList.add('reveal-ready');
        observer.observe(el);
    });
}

// ============== التشغيل عند تحميل الصفحة ==============
window.addEventListener('DOMContentLoaded', () => {
    animateCounters(surveyState.total);
    initCharts();
    renderRealQRCode();
    injectProChatbotUI();
    injectInteractiveReferencesUI();
    initScrollReveal();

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


// ============== 15. مختبر مقارنة الكود الحي (AI -> ML -> DL -> GenAI) ==============
const CODE_LAB_DATA = {
    trad: {
        badge: 'النهج التقليدي (قواعد صريحة If-Else)',
        code: `function isSpam(emailText) {
  const banned = ["اربح", "جائزة", "اضغط على الرابط", "مليون"];
  for (const word of banned) {
    if (emailText.includes(word)) return true;
  }
  return false;
}`,
        note: 'دور المبرمج: يكتب كل قاعدة شرطية بيده، وإذا غيّر المرسلون صيغة الرسالة يجب تعديل الكود يدوياً.'
    },
    ml: {
        badge: 'التعلم الآلي (Supervised ML Classifier)',
        code: `# تدريب النموذج على بيانات مصنفة (Spam / Ham)
vectorizer = TfidfVectorizer()
X_train = vectorizer.fit_transform(emails)
model = MultinomialNB().fit(X_train, labels)
prediction = model.predict(vectorizer.transform([new_email]))`,
        note: 'دور المبرمج: يجهّز البيانات المسماة وينظفها ويقسمها لتدريب واختبار النموذج بدلاً من كتابة شروط يدوية.'
    },
    dl: {
        badge: 'التعلم العميق (Deep Neural Network)',
        code: `model = Sequential([
  Embedding(vocab_size, 64),
  GlobalAveragePooling1D(),
  Dense(32, activation="relu"),
  Dense(1, activation="sigmoid")
])
model.fit(train_sequences, train_labels, epochs=10)`,
        note: 'دور المبرمج: يصمم طبقات الشبكة العصبية ويضبط المعاملات؛ والشبكة تستخلص السمات اللغوية تدريجياً.'
    },
    genai: {
        badge: 'الذكاء التوليدي (GenAI Prompt + Verification)',
        code: `const prompt = \`صنف الرسالة التالية إلى (مزعجة / عادية)
مع ذكر السبب في سطر واحد، وتحقق من وجود روابط احتيالية:
"\${emailText}"\`;
// ثم يفحص المبرمج المخرج ضد الهلوسة قبل الاعتماد`,
        note: 'دور المبرمج: يصوغ التوجيهات والقيود، يدمج النموذج بالنظام، ويتحقق من المخرجات لمنع الهلوسة.'
    }
};

let activeCodeLabKey = 'trad';

function switchCodeLab(key, btn) {
    if (!CODE_LAB_DATA[key]) return;
    activeCodeLabKey = key;
    document.querySelectorAll('#codeLabTabs .lab-tab-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    const info = CODE_LAB_DATA[key];
    const badge = document.getElementById('labTitleBadge');
    const pre = document.getElementById('labCodePre');
    const note = document.getElementById('labRoleNote');
    if (badge) badge.textContent = info.badge;
    if (pre) pre.textContent = info.code;
    if (note) note.textContent = info.note;
    runLabClassifier();
}

function copyLabCode() {
    const pre = document.getElementById('labCodePre');
    if (!pre) return;
    const text = pre.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showProToast('✅ تم نسخ كود المختبر')).catch(() => {});
    }
}

function setLabSample(sampleText) {
    const inp = document.getElementById('labEmailInput');
    if (inp) {
        inp.value = sampleText;
        runLabClassifier();
    }
}

function runLabClassifier() {
    const inp = document.getElementById('labEmailInput');
    const out = document.getElementById('labClassifierOutput');
    if (!inp || !out) return;
    const text = inp.value.trim();
    if (!text) {
        out.innerHTML = '⚠️ اكتب نص رسالة أولاً لاختبار التصنيف.';
        return;
    }
    const spamSignals = ['اربح', 'جائزة', 'الرابط', 'مجاناً', 'مليون', 'تأكيد حسابك', '50000', 'عرض حصري'];
    const hits = spamSignals.filter(w => text.includes(w));
    const isSpam = hits.length > 0;
    const paradigmNames = {
        trad: 'البرمجة التقليدية',
        ml: 'التعلم الآلي (ML)',
        dl: 'التعلم العميق (DL)',
        genai: 'الذكاء التوليدي (GenAI)'
    };
    const reasonMap = {
        trad: isSpam ? `تطابقت كلمات شرطية صريحة: (${hits.join('، ')})` : 'لم تنطبق أي كلمة من القائمة المحظورة.',
        ml: isSpam ? `احتمالية Spam مرتفعة (94%) بناءً على أوزان الكلمات المتعلمة.` : 'احتمالية رسالة عادية (96%) وفق التوزيع الإحصائي للتدريب.',
        dl: isSpam ? 'رصدت الطبقات العصبية سياق إغراء واستعجال مالي.' : 'السياق اللغوي متماسك ويشير لمراسلة مدرسية اعتيادية.',
        genai: isSpam ? 'تحليل سياقي: رسالة تصيّد محتملة تتطلب حظر الرابط والتحقق.' : 'تحليل سياقي: رسالة تواصل أكاديمي سليمة (مع توصية المراجعة الدورية).'
    };
    out.innerHTML = `<strong>النتيجة (${paradigmNames[activeCodeLabKey]}):</strong> ${isSpam ? '🚨 رسالة مزعجة (Spam)' : '✅ رسالة عادية (Ham)'}<br><span style="color:var(--text-muted);">${reasonMap[activeCodeLabKey]}</span>`;
}

// ============== 16. مؤشر تقدم قراءة الأبحاث الفردية ==============
const READ_AXES_KEY = 'bac_read_axes_2027';
function getReadAxes() {
    try {
        const arr = JSON.parse(localStorage.getItem(READ_AXES_KEY) || '[]');
        return Array.isArray(arr) ? arr : [];
    } catch (_) {
        return [];
    }
}

function markResearchRead(key) {
    const read = getReadAxes();
    if (!read.includes(key)) {
        read.push(key);
        try { localStorage.setItem(READ_AXES_KEY, JSON.stringify(read)); } catch (_) {}
    }
    updateReadingProgressUI();
}

function updateReadingProgressUI() {
    const read = getReadAxes();
    const count = read.length;
    const pct = Math.round((count / 5) * 100);
    const label = document.getElementById('readingProgressLabel');
    const fill = document.getElementById('readingProgressFill');
    if (label) label.textContent = `تمت قراءة ${count} من 5 محاور (${pct}%)`;
    if (fill) fill.style.width = pct + '%';
    document.querySelectorAll('.research-card[data-key]').forEach(card => {
        if (read.includes(card.getAttribute('data-key'))) {
            card.classList.add('is-read');
        }
    });
}

// ============== 17. اختبار الفهم السريع (4 أسئلة) ==============
const QUICK_QUIZ_DATA = [
    {
        q: '1. ما الدور الأساسي للمبرمج في حل مشكلة تصنيف البريد المزعج بالبرمجة التقليدية؟',
        opts: ['جمع بيانات مسماة فقط', 'كتابة قواعد وشروط صريحة وتحديثها يدوياً', 'ترك النموذج بلا قواعد'],
        ans: 1
    },
    {
        q: '2. ما العامل الأكثر تأثيراً في دقة نموذج التعلم الآلي (ML)؟',
        opts: ['جودة البيانات المسماة وتنوعها', 'لون واجهة الموقع', 'عدد أسطر If-Else'],
        ans: 0
    },
    {
        q: '3. أي العبارات أدق حول الشبكات العصبية الاصطناعية في التعلم العميق (DL)؟',
        opts: ['تطابق الدماغ البشري في الوعي تماماً', 'تبسيط حسابي متعدد الطبقات ولا تماثل وعي الدماغ', 'لا تحتاج لتدريب'],
        ans: 1
    },
    {
        q: '4. كيف نواجه ظاهرة «الهلوسة» في مخرجات الذكاء الاصطناعي التوليدي (GenAI)؟',
        opts: ['النسخ المباشر دون قراءة', 'الفحص والاختبار العملي والتحقق من المصادر الموثوقة', 'إخفاء المخرجات'],
        ans: 1
    }
];
let quickQuizState = {};

function renderQuickQuiz() {
    const container = document.getElementById('quickQuizBody');
    const scoreEl = document.getElementById('quickQuizScore');
    if (!container) return;

    let score = 0;
    QUICK_QUIZ_DATA.forEach((item, idx) => {
        if (quickQuizState[idx] === item.ans) score++;
    });
    if (scoreEl) scoreEl.textContent = `النتيجة: ${score} / ${QUICK_QUIZ_DATA.length}`;

    container.innerHTML = QUICK_QUIZ_DATA.map((item, qIdx) => `
        <div class="quiz-q-card">
            <div class="quiz-q-title">${item.q}</div>
            ${item.opts.map((opt, oIdx) => {
                let cls = 'quiz-opt-btn';
                if (quickQuizState[qIdx] !== undefined) {
                    if (oIdx === item.ans) cls += ' is-correct';
                    else if (quickQuizState[qIdx] === oIdx) cls += ' is-wrong';
                }
                return `<button type="button" class="${cls}" onclick="answerQuickQuiz(${qIdx}, ${oIdx})">${opt}</button>`;
            }).join('')}
        </div>
    `).join('');
}

function answerQuickQuiz(qIdx, oIdx) {
    quickQuizState[qIdx] = oIdx;
    renderQuickQuiz();
}

function resetQuickQuiz() {
    quickQuizState = {};
    renderQuickQuiz();
    showProToast('🔄 تمت إعادة ضبط الاختبار السريع');
}

window.addEventListener('DOMContentLoaded', () => {
    switchCodeLab('trad');
    updateReadingProgressUI();
    renderQuickQuiz();
});


// ============== 18. إشعار تثبيت التطبيق التلقائي (PWA) ==============
let deferredInstallPrompt = null;
const PWA_DISMISS_KEY = 'bac_pwa_banner_dismissed_2027';

if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
}

function showPwaInstallBanner() {
    try {
        if (sessionStorage.getItem(PWA_DISMISS_KEY) === '1') return;
    } catch (_) {}
    if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) return;
    const banner = document.getElementById('pwaInstallBanner');
    if (banner) banner.style.display = 'flex';
}

function dismissPwaBanner() {
    const banner = document.getElementById('pwaInstallBanner');
    if (banner) banner.style.display = 'none';
    try { sessionStorage.setItem(PWA_DISMISS_KEY, '1'); } catch (_) {}
}

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    setTimeout(showPwaInstallBanner, 3200);
});

window.addEventListener('load', () => {
    setTimeout(() => {
        const isMobileOrTouch = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
        if (deferredInstallPrompt || isMobileOrTouch) {
            showPwaInstallBanner();
        }
    }, 3600);
});

window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    dismissPwaBanner();
    showProToast('✅ تم تثبيت منصة أبحاث البكالوريا كتطبيق بنجاح!');
});

async function installPwaApp() {
    if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
            showProToast('📲 جاري تثبيت التطبيق...');
            dismissPwaBanner();
        }
        deferredInstallPrompt = null;
        return;
    }
    dismissPwaBanner();
    showProToast('📲 من قائمة المتصفح اختر "إضافة إلى الشاشة الرئيسية" أو "تثبيت التطبيق"');
}
