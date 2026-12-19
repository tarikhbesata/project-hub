import React, { useContext, useState } from 'react';
import {
    Bullets,
    Callout,
    Caption,
    ChoiceRow,
    Facts,
    KeySentence,
    Link,
    NavLink,
    NumberedList,
    Paragraph,
    Row,
    Rows,
    TextField,
    useLocalState,
} from '@instinct/files';
import { Bar, DemoBadge, ScreenHead, ThemeContext, ZkButton } from './ui';
import { faq, flashcards, initialPlan, libraryFiles, quizQuestions, services, stages, subjects } from './data';

/* ---------- screens ---------- */

export function Home() {
    return (
        <>
            <div className="zk-hero">
                <div className="zk-hero-top">
                    <span className="zk-brand-mark">ذ</span>
                    <span className="zk-hero-badge">المرحلة الأولى — نموذج واجهات</span>
                </div>
                <h1 className="zk-hero-title">اتعلم بطريقتك.. وافهم بذكاء.</h1>
                <p className="zk-hero-text">
                    «ذاكرلي» مساعد تعليمي عربي بيرافقك من المدرسة للجامعة: يشرح، يلخّص، يعمل لك اختبارات وبطاقات مراجعة،
                    ويرتّب خطة مذاكرة على وقتك.
                </p>
                <div className="zk-hero-actions">
                    <Link className="zk-btn zk-btn-primary" to="/tutor">شوف المدرس الذكي — معاينة</Link>
                    <Link className="zk-btn zk-btn-hero" to="/dashboard">شوف لوحة الطالب</Link>
                </div>
            </div>

            <Callout title="اللي شغال واللي لسه تجريبي" tone="note">
                التنقل والاختبارات والبطاقات وخطة المذاكرة شغالين فعلًا هنا. المدرس الذكي والتلخيص وتوليد الأسئلة
                <bdi> «نسخة تجريبية» </bdi> ومش متصلة بأي خدمة، وكل بيانات الموقع تجريبية.
            </Callout>

            <ScreenHead title="الخدمات" sub="سبع خدمات — كلها معاينة للمرحلة الأولى." />
            <div className="zk-grid">
                {services.map((s) => (
                    <Link className="zk-card" key={s.title} to={s.to}>
                        <span className="zk-card-head">
                            <span className="zk-card-title">{s.title}</span>
                            <span className={s.state === 'شغال محلي' ? 'zk-tag zk-tag-live' : 'zk-tag'}>معاينة · {s.state}</span>
                        </span>
                        <span className="zk-card-desc">{s.desc}</span>
                    </Link>
                ))}
            </div>
            <p className="zk-note">لو بتجرّب النسخة دي، متكتبش كلمات مرور ولا بيانات شخصية ولا ترفع ملفات حقيقية.</p>

            <ScreenHead title="لمين؟" sub="البنية متعملة تستقبل كل المراحل، والإطلاق بيبدأ بنطاق صغير ونوسّع حسب الطلب." />
            <div className="zk-chips">
                {stages.map((s) => <span className="zk-chip" key={s}>{s}</span>)}
            </div>

            <ScreenHead title="بيشتغل إزاي؟" />
            <NumberedList
                items={[
                    'في النسخة الكاملة: ترفع ملفك أو تكتب سؤالك، وتختار مادتك — هنا معاينة للشكل بس.',
                    'اختار أسلوب الشرح اللي يناسبك: مبسط، تفصيلي، أو أكاديمي.',
                    'راجع بالملخص والبطاقات، واختبر نفسك بأسئلة بتصحيح وشرح.',
                    'رتّب خطة مذاكرة على وقتك، وتابع نقاط ضعفك.',
                ]}
            />

            <ScreenHead title="أسئلة شائعة" />
            <Rows>
                {faq.map((item, index) => (
                    <Row key={item.q} number={index + 1} name={item.q} detail={item.a} />
                ))}
            </Rows>

            <p className="zk-policy">
                السياسات: سياسة الخصوصية، شروط الاستخدام، سياسة الاستخدام العادل — مسودة تجريبية ومش نص قانوني معتمد.
            </p>
        </>
    );
}

export function Auth() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    return (
        <>
            <ScreenHead title="تسجيل الدخول" sub="الشاشة تصميم فقط في المرحلة دي — مفيش حسابات ولا حفظ بيانات." />
            <Callout title="متعمّلش حساب حقيقي هنا" tone="warning">
                الحقول مش متصلة بأي سيرفر ومش بتتحفظ. اكتب أي نص للتجربة، ومن غير بيانات حقيقية أو كلمة سر بتستخدمها.
            </Callout>
            <div className="zk-form">
                <TextField label="البريد الإلكتروني" value={email} onChange={setEmail} />
                <TextField label="كلمة المرور" value={password} onChange={setPassword} />
                <div className="zk-row-actions">
                    <ZkButton disabled>تسجيل الدخول</ZkButton>
                    <span className="zk-note">تصميم فقط — غير مفعّل</span>
                </div>
            </div>
            <ScreenHead title="حساب جديد" sub="نفس الشكل بتاع التسجيل: بريد، كلمة مرور، والمرحلة الدراسية." />
            <Facts
                items={[
                    { label: 'المرحلة الدراسية', value: 'اختيار من المراحل المتاحة' },
                    { label: 'لغة الشرح', value: 'العربية أو الإنجليزية' },
                    { label: 'الحالة', value: 'تصميم فقط — مفيش إنشاء حساب' },
                ]}
            />
        </>
    );
}

export function Dashboard() {
    const stats = [
        { label: 'دقائق المذاكرة هذا الأسبوع', value: '185' },
        { label: 'أيام متواصلة', value: '6' },
        { label: 'اختبارات مكتملة', value: '4' },
        { label: 'بطاقات مستحقة للمراجعة', value: '23' },
    ];
    return (
        <>
            <ScreenHead title="أهلًا، أحمد" sub="لوحة الطالب — الأرقام هنا تجريبية للعرض." />
            <DemoBadge>بيانات تجريبية</DemoBadge>
            <div className="zk-stats">
                {stats.map((s) => (
                    <div className="zk-stat" key={s.label}>
                        <span className="zk-stat-value">{s.value}</span>
                        <span className="zk-stat-label">{s.label}</span>
                    </div>
                ))}
            </div>

            <ScreenHead title="مستوى الإتقان حسب المادة" />
            <div className="zk-bars">
                {subjects.map((s) => <Bar key={s.name} label={s.name} value={s.value} />)}
            </div>

            <ScreenHead title="خطة النهاردة" />
            <Rows>
                {initialPlan.map((item, index) => (
                    <Row
                        key={item.id}
                        number={index + 1}
                        name={item.task}
                        detail={`${item.subject} — ${item.minutes} دقيقة — ${item.done ? 'خلصت' : 'لسه'}`}
                    />
                ))}
            </Rows>

            <Callout title="نقاط الضعف" tone="note">
                أحياء 41% وكيمياء 54% أقل مادتين في الإتقان. ابدأ بالبطاقات، وبعدها اختبار قصير على الروابط الكيميائية.
            </Callout>
        </>
    );
}

export function Tutor() {
    const [style, setStyle, savedStyle] = useLocalState('zk.tutor.style.v1', 'مبسط');
    const [question, setQuestion] = useState('');
    const [asked, setAsked] = useState('');

    const sample = asked.trim().length > 0 ? asked.trim() : 'قانون نيوتن التاني بيقول إيه؟';

    return (
        <>
            <ScreenHead title="المدرس الذكي" sub="اسأل، واختار أسلوب الشرح اللي يناسبك." />
            <Callout title="الخدمة غير متصلة" tone="warning">
                دي واجهة السؤال والجواب. الإجابة اللي بتظهر تحت إجابة نموذجية ثابتة من بيانات تجريبية، ومفيش شرح
                فعلي ولا خدمة ذكاء اصطناعي مربوطة في المرحلة دي.
            </Callout>
            <ChoiceRow
                label="أسلوب الشرح"
                options={[
                    { value: 'مبسط', label: 'مبسط' },
                    { value: 'تفصيلي', label: 'تفصيلي' },
                    { value: 'أكاديمي', label: 'أكاديمي' },
                ]}
                value={style}
                onChange={setStyle}
            />
            <Caption>{savedStyle.message}</Caption>
            <div className="zk-form">
                <TextField label="سؤالك" value={question} onChange={setQuestion} />
                <div className="zk-row-actions">
                    <ZkButton onClick={() => setAsked(question)}>اسأل</ZkButton>
                    <span className="zk-note">بيرجع إجابة نموذجية ثابتة</span>
                </div>
            </div>

            <div className="zk-answer">
                <div className="zk-answer-head">
                    <span className="zk-answer-q">{sample}</span>
                    <DemoBadge>إجابة نموذجية</DemoBadge>
                </div>
                <p className="zk-answer-text">
                    {style === 'مبسط'
                        ? 'القانون بيقول: لما تدفع حاجة، حركتها بتزيد على قد قوتك وبالعكس على قد كتلتها. تخيّل عربية فاضية وعربية محمّلة: نفس الدفعة تحرّك الفاضية أسرع.'
                        : style === 'تفصيلي'
                            ? 'القوة المحصلة المؤثرة على جسم تساوي كتلته مضروبة في تسارعه، واتجاه التسارع في اتجاه القوة المحصلة. من العلاقة دي بنقدر نحسب التسارع لو عرفنا القوة والكتلة، أو نحسب القوة لو عرفنا الكتلة والتسارع.'
                            : 'القانون الثاني للحركة: القوة المحصلة = الكتلة × التسارع (F = ma)، وهو قانون متجهي، ويعني أن التسارع يتناسب طرديًا مع القوة المحصلة وعكسيًا مع الكتلة عند ثبات القوة.'}
                </p>
                <p className="zk-answer-note">
                    ده نص نموذجي مكتوب مسبقًا للعرض، مش إجابة متولدة على سؤالك. لما الخدمة تتوصل، الإجابة هتتولد من مادتك
                    وملفاتك.
                </p>
            </div>
        </>
    );
}

export function Files() {
    return (
        <>
            <ScreenHead title="ملفاتي" sub="ارفع محاضراتك وملفاتك، وارجع لها في أي وقت." />
            <Callout title="الرفع غير مفعّل" tone="warning">
                زرار الرفع موجود للتصميم بس. مفيش سيرفر في المرحلة دي، ومفيش ملف بيتحمّل أو بيتخزن. الملفات اللي تحت
                بيانات تجريبية.
            </Callout>
            <div className="zk-upload">
                <span className="zk-upload-title">اسحب ملفك هنا أو اختار ملف</span>
                <span className="zk-upload-sub">PDF، صور، ومحاضرات — بحد أقصى مقترح 50 ميجابايت للملف</span>
                <ZkButton variant="secondary" disabled>اختار ملف</ZkButton>
                <span className="zk-note">تصميم فقط — الرفع غير مفعّل</span>
            </div>

            <ScreenHead title="المكتبة" sub="3 ملفات — بيانات تجريبية" />
            <Rows>
                {libraryFiles.map((file, index) => (
                    <Row key={file.name} number={index + 1} name={file.name} detail={`${file.subject} — ${file.pages} صفحة — ${file.date}`} />
                ))}
            </Rows>
            <div className="zk-row-actions">
                <Link className="zk-btn zk-btn-ghost" to="/summary">افتح الملخص</Link>
                <Link className="zk-btn zk-btn-ghost" to="/quiz">اعمل اختبار من ملف</Link>
            </div>
        </>
    );
}

export function Summary() {
    return (
        <>
            <ScreenHead title="الملخص" sub="ملخص منظم لملف «الفيزياء — الحركة والقوى»." />
            <DemoBadge>ملخص تجريبي</DemoBadge>
            <Callout title="التلخيص مش متوصل" tone="warning">
                الملخص ده مكتوب مسبقًا للعرض. مفيش قراءة للملفات ولا تلخيص فعلي في المرحلة دي.
            </Callout>
            <KeySentence>القوة المحصلة هي اللي بتحدد حركة الجسم، مش القوة الواحدة.</KeySentence>
            <ScreenHead title="النقاط الرئيسية" />
            <Bullets
                items={[
                    'الحركة نوعين: منتظمة بسرعة ثابتة، ومتغيرة بتسارع.',
                    'القانون الأول: الجسم بيفضل على حالته لو القوة المحصلة صفر.',
                    'القانون الثاني: القوة = الكتلة × التسارع.',
                    'القانون الثالث: لكل فعل رد فعل مساوي له في المقدار ومضاد في الاتجاه.',
                ]}
            />
            <ScreenHead title="تعريفات" />
            <Facts
                items={[
                    { label: 'التسارع', value: 'معدل تغيّر السرعة بالنسبة للزمن' },
                    { label: 'الكتلة', value: 'مقدار المادة في الجسم، ووحدتها الكيلوجرام' },
                    { label: 'الوزن', value: 'قوة جذب الأرض للجسم، ووحدتها النيوتن' },
                ]}
            />
            <Caption>مصدر الملخص في النسخة الكاملة: الملف اللي ترفعه، مع الإشارة للصفحة.</Caption>
        </>
    );
}

export function Quiz() {
    const [answers, setAnswers] = useState<Record<number, number>>({});
    const [submitted, setSubmitted] = useState(false);
    const answeredCount = Object.keys(answers).length;
    const score = quizQuestions.reduce((total, question, index) => (answers[index] === question.correct ? total + 1 : total), 0);

    return (
        <>
            <ScreenHead title="اختبار قصير — الحركة والقوى" sub="3 أسئلة اختيار من متعدد. التصحيح بيحصل هنا في المتصفح." />
            <Callout title="الأسئلة جاهزة مسبقًا" tone="note">
                الاختبار شغال فعلًا: بتختار إجاباتك، وزرار «صحّح الاختبار» بيشتغل بعد ما تجاوب على التلاتة، وبيظهر النتيجة وشرح كل سؤال. التنقل سؤال بسؤال والتصحيح الفوري بعد كل اختيار مش منفّذين في المرحلة دي، وتوليد أسئلة جديدة من ملفك مش متوصل.
            </Callout>
            {submitted ? (
                <div className="zk-result" role="status">
                    <span className="zk-result-score">نتيجتك {score} من {quizQuestions.length}</span>
                    <span className="zk-result-note">كل الأسئلة في صفحة واحدة، والتصحيح بيحصل بعد الإجابة على الكل. الشرح تحت كل سؤال.</span>
                </div>
            ) : null}

            {quizQuestions.map((question, index) => (
                <div className="zk-question" key={question.q}>
                    <p className="zk-question-text">{index + 1}. {question.q}</p>
                    <div className="zk-options">
                        {question.options.map((option, optionIndex) => {
                            const chosen = answers[index] === optionIndex;
                            const right = submitted && optionIndex === question.correct;
                            const wrong = submitted && chosen && optionIndex !== question.correct;
                            return (
                                <button
                                    key={option}
                                    type="button"
                                    className={`zk-option${chosen ? ' zk-option-chosen' : ''}${right ? ' zk-option-right' : ''}${wrong ? ' zk-option-wrong' : ''}`}
                                    onClick={() => { if (!submitted) setAnswers((prev) => ({ ...prev, [index]: optionIndex })); }}
                                    aria-pressed={chosen}
                                >
                                    {option}
                                </button>
                            );
                        })}
                    </div>
                    {submitted ? <p className="zk-why">{answers[index] === question.correct ? 'صح. ' : 'الإجابة الصح: ' + question.options[question.correct] + '. '}{question.why}</p> : null}
                </div>
            ))}

            <div className="zk-row-actions">
                {submitted
                    ? <ZkButton variant="secondary" onClick={() => { setAnswers({}); setSubmitted(false); }}>أعد الاختبار</ZkButton>
                    : <ZkButton disabled={answeredCount < quizQuestions.length} onClick={() => setSubmitted(true)}>صحّح الاختبار</ZkButton>}
                <span className="zk-note">{submitted ? `نتيجتك ${score} من ${quizQuestions.length}` : `جاوبت ${answeredCount} من ${quizQuestions.length}`}</span>
            </div>
            <div className="zk-row-actions">
                <ZkButton variant="secondary" disabled>أنشئ اختبار جديد من ملف</ZkButton>
                <span className="zk-note">توليد الأسئلة غير متوصل</span>
            </div>
        </>
    );
}

export function Flashcards() {
    const [known, setKnown, savedKnown] = useLocalState<number[]>('zk.cards.known.v1', []);
    const [index, setIndex] = useState(0);
    const [flipped, setFlipped] = useState(false);
    const card = flashcards[index];
    const isKnown = known.includes(index);

    const go = (next: number) => {
        setIndex((next + flashcards.length) % flashcards.length);
        setFlipped(false);
    };

    return (
        <>
            <ScreenHead title="بطاقات المراجعة" sub="4 بطاقات على الحركة والقوى. اضغط البطاقة تتقلب." />
            <Callout title="البطاقات جاهزة مسبقًا" tone="note">
                التقليب والتنقل وتعليم «أعرفها» شغالين فعلًا في الصفحة. الحفظ بين الزيارات مش متاح في المعاينة دي، وتحويل درسك لبطاقات تلقائيًا مش متوصل.
            </Callout>
            <button type="button" className={`zk-flash${flipped ? ' zk-flash-flipped' : ''}`} onClick={() => setFlipped(!flipped)}>
                <span className="zk-flash-side">{flipped ? 'الظهر' : 'السؤال'}</span>
                <span className="zk-flash-text">{flipped ? card.back : card.front}</span>
                <span className="zk-flash-hint">{flipped ? 'اضغط ترجع للسؤال' : 'اضغط تشوف الإجابة'}</span>
            </button>
            <div className="zk-row-actions">
                <ZkButton variant="secondary" onClick={() => go(index - 1)}>السابق</ZkButton>
                <ZkButton variant="secondary" onClick={() => go(index + 1)}>التالي</ZkButton>
                <ZkButton
                    variant={isKnown ? 'primary' : 'secondary'}
                    onClick={() => setKnown((prev) => isKnown ? prev.filter((value) => value !== index) : [...prev, index])}
                >
                    {isKnown ? 'أعرفها' : 'لسه محتاج مراجعة'}
                </ZkButton>
                <span className="zk-note">{index + 1} من {flashcards.length} — عارف {known.length}</span>
            </div>
            <Caption>{savedKnown.message}</Caption>
        </>
    );
}

export function Plan() {
    const [items, setItems, savedPlan] = useLocalState('zk.plan.v1', initialPlan);
    const [task, setTask] = useState('');
    const [subject, setSubject] = useState('فيزياء');
    const totalMinutes = items.reduce((total, item) => total + item.minutes, 0);
    const doneMinutes = items.filter((item) => item.done).reduce((total, item) => total + item.minutes, 0);

    const add = () => {
        if (!task.trim()) return;
        setItems([...items, { id: Date.now(), subject, task: task.trim(), minutes: 30, done: false }]);
        setTask('');
    };

    return (
        <>
            <ScreenHead title="خطة المذاكرة" sub="عدّل الخطة زي ما تحب — التعديلات شغالة في الصفحة." />
            <Callout title="الخطة محلية" tone="note">
                الإضافة والتعليم والحذف شغالين فعلًا جوه الصفحة. الحفظ بين الزيارات والتوزيع التلقائي على موعدك النهائي مش متوصلين.
            </Callout>
            <Facts
                items={[
                    { label: 'إجمالي الخطة', value: `${totalMinutes} دقيقة` },
                    { label: 'خلصت', value: `${doneMinutes} دقيقة` },
                    { label: 'فاضل', value: `${totalMinutes - doneMinutes} دقيقة` },
                ]}
            />
            <div className="zk-plan-list">
                {items.map((item) => (
                    <div className={`zk-plan-item${item.done ? ' zk-plan-done' : ''}`} key={item.id}>
                        <button type="button" className="zk-check" onClick={() => setItems((prev) => prev.map((entry) => entry.id === item.id ? { ...entry, done: !entry.done } : entry))} aria-pressed={item.done}>
                            {item.done ? '✓' : ''}
                        </button>
                        <span className="zk-plan-body">
                            <span className="zk-plan-task">{item.task}</span>
                            <span className="zk-plan-meta">{item.subject} — {item.minutes} دقيقة</span>
                        </span>
                        <button type="button" className="zk-plan-delete" onClick={() => setItems((prev) => prev.filter((entry) => entry.id !== item.id))}>
                            حذف
                        </button>
                    </div>
                ))}
            </div>
            <div className="zk-form">
                <TextField label="مهمة جديدة" value={task} onChange={setTask} />
                <ChoiceRow
                    label="المادة"
                    options={[
                        { value: 'فيزياء', label: 'فيزياء' },
                        { value: 'كيمياء', label: 'كيمياء' },
                        { value: 'رياضيات', label: 'رياضيات' },
                        { value: 'أحياء', label: 'أحياء' },
                    ]}
                    value={subject}
                    onChange={setSubject}
                />
                <div className="zk-row-actions">
                    <ZkButton onClick={add} disabled={task.trim().length === 0}>أضف للخطة</ZkButton>
                    <span className="zk-note">المدة الافتراضية 30 دقيقة</span>
                </div>
            </div>
            <Caption>{savedPlan.message}</Caption>
        </>
    );
}

export function Profile() {
    const [language, setLanguage, savedLanguage] = useLocalState('zk.profile.language.v1', 'العربية');
    const [style, setStyle, savedStyle] = useLocalState('zk.profile.style.v1', 'مبسط');
    const [notifications, setNotifications, savedNotifications] = useLocalState('zk.profile.notify.v1', 'مفعلة');

    return (
        <>
            <ScreenHead title="الملف الشخصي والإعدادات" sub="بيانات الحساب تجريبية، والاختيارات بتتطبق في الصفحة." />
            <Facts
                items={[
                    { label: 'الاسم', value: 'أحمد محمود (تجريبي)' },
                    { label: 'المرحلة', value: 'ثانوية عامة — علمي (تجريبي)' },
                    { label: 'البريد', value: 'demo@zakerly.app (تجريبي)' },
                ]}
            />
            <ScreenHead title="اللغة" />
            <ChoiceRow
                label="لغة الشرح"
                options={[
                    { value: 'العربية', label: 'العربية' },
                    { value: 'الإنجليزية', label: 'الإنجليزية', unavailable: true },
                ]}
                value={language}
                onChange={setLanguage}
            />
            <Caption>الواجهة الإنجليزية غير متاحة في الإطلاق الأول.</Caption>
            <ScreenHead title="أسلوب الشرح" />
            <ChoiceRow
                label="أسلوب الشرح"
                options={[
                    { value: 'مبسط', label: 'مبسط' },
                    { value: 'تفصيلي', label: 'تفصيلي' },
                    { value: 'أكاديمي', label: 'أكاديمي' },
                ]}
                value={style}
                onChange={setStyle}
            />
            <ScreenHead title="الوضع الداكن" />
            <ThemeChoice />
            <ScreenHead title="التنبيهات" />
            <ChoiceRow
                label="التنبيهات"
                options={[
                    { value: 'مفعلة', label: 'مفعلة' },
                    { value: 'مقفولة', label: 'مقفولة' },
                ]}
                value={notifications}
                onChange={setNotifications}
            />
            <Caption>{savedNotifications.message} — التنبيهات الحقيقية (إيميل أو إشعار) مش متوصلة في المرحلة دي.</Caption>
            <Caption>{savedLanguage.message}</Caption>
        </>
    );
}

export function Policies() {
    return (
        <>
            <ScreenHead title="السياسات" sub="مسودة هيكل للسياسات — محتاجة صياغة ومراجعة قانونية قبل النشر." />
            <Callout title="نص تجريبي" tone="warning">
                الصفحات دي مكانها محجوز في التصميم. مفيش نص قانوني معتمد، ومفيش جمع بيانات فعلًا في المرحلة دي.
            </Callout>
            <ScreenHead title="سياسة الخصوصية" />
            <Paragraph>
                في النسخة الكاملة، الصفحة دي هتوضح إيه البيانات اللي بتتجمع (الحساب، الملفات اللي ترفعها، استخدام الخدمة)،
                ومدة الاحتفاظ بيها، ومين بيشوفها، وإزاي تطلب حذفها.
            </Paragraph>
            <ScreenHead title="شروط الاستخدام" />
            <Paragraph>
                هتوضح الاستخدام المسموح، والمحتوى الممنوع، وحقوق الملكية الفكرية للملفات اللي ترفعها والملخصات المولّدة منها.
            </Paragraph>
            <ScreenHead title="الاستخدام العادل" />
            <Paragraph>
                هتوضح حدود الاستخدام اليومي للخدمات الذكية، والاستخدام الشخصي مقابل الاستخدام التجاري.
            </Paragraph>
        </>
    );
}


export function ThemeChoice() {
    const { theme, setTheme, saved } = useContext(ThemeContext);
    return (
        <>
            <ChoiceRow
                label="مظهر الواجهة"
                options={[
                    { value: 'light', label: 'فاتح' },
                    { value: 'dark', label: 'داكن' },
                ]}
                value={theme}
                onChange={(value) => setTheme(value)}
            />
            <Caption>{saved.message} — الاختيار بيغيّر الشكل طول ما الصفحة مفتوحة، وممكن كمان تبدّل من الزرار فوق جنب اسم الموقع.</Caption>
        </>
    );
}

export function Support() {
    const [type, setType] = useState('مشكلة');
    const [subject, setSubject] = useState('');
    const [details, setDetails] = useState('');
    const [sent, setSent] = useState(false);

    return (
        <>
            <ScreenHead title="الدعم والمساعدة" sub="ابعت ملاحظة أو اقتراح أو بلّغ عن مشكلة." />
            <Callout title="النموذج تجريبي" tone="warning">
                الإرسال مش متوصل بأي خدمة، ومفيش رسالة بتتبعت ولا بيانات بتتجمع أو بتتحفظ. النموذج ده بيوضح الشكل والحقول
                والرسالة اللي بتظهر بعد الإرسال، وبس.
            </Callout>
            <ChoiceRow
                label="نوع الرسالة"
                options={[
                    { value: 'مشكلة', label: 'مشكلة' },
                    { value: 'اقتراح', label: 'اقتراح' },
                    { value: 'استفسار', label: 'استفسار' },
                ]}
                value={type}
                onChange={setType}
            />
            <div className="zk-form">
                <TextField label="الموضوع" value={subject} onChange={setSubject} />
                <TextField label="التفاصيل" value={details} onChange={setDetails} />
                <div className="zk-row-actions">
                    <ZkButton
                        onClick={() => setSent(true)}
                        disabled={subject.trim().length === 0 || details.trim().length === 0}
                    >
                        ابعت الرسالة
                    </ZkButton>
                    <span className="zk-note">مفيش إرسال فعلي</span>
                </div>
            </div>
            {sent ? (
                <div className="zk-confirm" role="status">
                    <span className="zk-confirm-title">ده عرض شكلي — مفيش إرسال</span>
                    <span className="zk-confirm-text">
                        الشاشة دي بتوضح شكل رسالة التأكيد بس. مفيش رسالة اتبعتت، ومفيش فريق دعم متوصل، ومفيش بيانات اتحفظت، ومفيش أي وعد برد.
                    </span>
                    <button type="button" className="zk-link-button" onClick={() => { setSent(false); setSubject(''); setDetails(''); }}>
                        اكتب رسالة تانية
                    </button>
                </div>
            ) : null}
            <Facts
                items={[
                    { label: 'قنوات الدعم', value: 'بريد إلكتروني — لسه مش متوصل' },
                    { label: 'بيانات بتتجمع', value: 'مفيش — النموذج تجريبي' },
                ]}
            />
        </>
    );
}
