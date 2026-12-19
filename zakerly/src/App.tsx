import React from 'react';
import { Closing, FileCard, NavLink, Route, Routes, useLocalState } from '@instinct/files';
import { Auth, Dashboard, Files, Flashcards, Home, Plan, Policies, Profile, Quiz, Summary, Support, Tutor } from './screens';
import { ThemeContext } from './ui';

export function App() {
    const [theme, setTheme, savedTheme] = useLocalState('zk.theme.v1', 'light');

    React.useEffect(() => {
        document.body.classList.toggle('zk-dark', theme === 'dark');
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme, saved: savedTheme }}>
        <FileCard dir="rtl" lang="ar">
            <div className="zk-brandbar">
                <span className="zk-brand-mark">ذ</span>
                <span className="zk-brand-text">
                    <span className="zk-brand-name">ذاكرلي</span>
                    <span className="zk-brand-tag">اتعلم بطريقتك.. وافهم بذكاء.</span>
                </span>
                <button
                    type="button"
                    className="zk-theme-toggle"
                    onClick={() => { if (savedTheme.ready) setTheme(theme === 'dark' ? 'light' : 'dark'); }}
                    aria-pressed={theme === 'dark'}
                >
                    {theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}
                </button>
                <span className="zk-brand-state">نموذج أولي</span>
            </div>
            <nav className="file-nav zk-nav" aria-label="صفحات الموقع">
                <NavLink to="/" end>الرئيسية</NavLink>
                <NavLink to="/dashboard">لوحة الطالب</NavLink>
                <NavLink to="/tutor">المدرس الذكي</NavLink>
                <NavLink to="/files">ملفاتي</NavLink>
                <NavLink to="/summary">الملخص</NavLink>
                <NavLink to="/quiz">الاختبارات</NavLink>
                <NavLink to="/flashcards">البطاقات</NavLink>
                <NavLink to="/plan">الخطة</NavLink>
                <NavLink to="/profile">حسابي</NavLink>
                <NavLink to="/auth">الدخول</NavLink>
                <NavLink to="/support">الدعم والمساعدة</NavLink>
                <NavLink to="/policies">السياسات</NavLink>
            </nav>
            <div className="zk-strip">
                <span>نموذج أولي للمرحلة الأولى — بيانات تجريبية، والخدمات الذكية غير متصلة.</span>
            </div>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/tutor" element={<Tutor />} />
                <Route path="/files" element={<Files />} />
                <Route path="/summary" element={<Summary />} />
                <Route path="/quiz" element={<Quiz />} />
                <Route path="/flashcards" element={<Flashcards />} />
                <Route path="/plan" element={<Plan />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/support" element={<Support />} />
                <Route path="/policies" element={<Policies />} />
            </Routes>
            <Closing>
                واجهة تجريبية للمرحلة الأولى. مفيش حسابات ولا سيرفر ولا خدمة مدفوعة، والبيانات المعروضة للعرض فقط.
            </Closing>
        </FileCard>
        </ThemeContext.Provider>
    );
}
