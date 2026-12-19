import React from 'react';

/* Standalone web shim for the Instinct Files component API used by the ذاكرلي prototype.
   Renders the same class names the prototype styles, with hash routing and browser storage. */

type Ctx = { path: string; go: (to: string) => void };
const RouterCtx = React.createContext<Ctx>({ path: '/', go: () => {} });

function currentPath(): string {
    const raw = window.location.hash.replace(/^#/, '');
    return raw.startsWith('/') ? raw : '/';
}

export function FileRouter({ children }: { children: React.ReactNode }) {
    const [path, setPath] = React.useState<string>(currentPath());
    React.useEffect(() => {
        const onHash = () => setPath(currentPath());
        window.addEventListener('hashchange', onHash);
        return () => window.removeEventListener('hashchange', onHash);
    }, []);
    const go = React.useCallback((to: string) => {
        window.location.hash = to;
        setPath(to);
        window.scrollTo(0, 0);
    }, []);
    return <RouterCtx.Provider value={{ path, go }}>{children}</RouterCtx.Provider>;
}

export function FileCard({ dir, lang, children }: { dir?: string; lang?: string; children: React.ReactNode }) {
    return (
        <div className="file-card" dir={dir ?? 'rtl'} lang={lang ?? 'ar'}>
            {children}
        </div>
    );
}

export function Header({ title, fact, intro }: { title: string; fact?: string; intro?: string }) {
    return (
        <header className="zk-file-head">
            <h1 className="zk-h1">{title}</h1>
            {fact ? <p className="zk-file-fact">{fact}</p> : null}
            {intro ? <p className="zk-para">{intro}</p> : null}
        </header>
    );
}

export function Paragraph({ children }: { children: React.ReactNode }) {
    return <p className="zk-para">{children}</p>;
}

export function Caption({ children }: { children: React.ReactNode }) {
    return <p className="zk-caption">{children}</p>;
}

export function Closing({ children }: { children: React.ReactNode }) {
    return <footer className="zk-closing">{children}</footer>;
}

export function Callout({ title, tone = 'note', children }: { title?: string; tone?: 'note' | 'warning'; children: React.ReactNode }) {
    return (
        <div className={`zk-callout zk-callout-${tone}`}>
            {title ? <p className="zk-callout-title">{title}</p> : null}
            <div className="zk-callout-body">{children}</div>
        </div>
    );
}

export function KeySentence({ children }: { children: React.ReactNode }) {
    return <p className="zk-key">{children}</p>;
}

export function Bullets({ items }: { items: React.ReactNode[] }) {
    return (
        <ul className="zk-list">
            {items.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
    );
}

export function NumberedList({ items }: { items: React.ReactNode[] }) {
    return (
        <ol className="zk-list">
            {items.map((item, index) => <li key={index}>{item}</li>)}
        </ol>
    );
}

export function Rows({ children }: { children: React.ReactNode }) {
    return <div className="zk-rows">{children}</div>;
}

export function Row({ number, name, detail }: { number?: number; name: string; detail?: string }) {
    return (
        <div className="zk-row">
            {typeof number === 'number' ? <span className="zk-row-num">{number}</span> : null}
            <span className="zk-row-body">
                <span className="zk-row-name">{name}</span>
                {detail ? <span className="zk-row-detail">{detail}</span> : null}
            </span>
        </div>
    );
}

export function Facts({ items }: { items: { label: string; value: string }[] }) {
    return (
        <dl className="zk-facts">
            {items.map((item) => (
                <div className="zk-fact" key={item.label}>
                    <dt className="zk-fact-label">{item.label}</dt>
                    <dd className="zk-fact-value">{item.value}</dd>
                </div>
            ))}
        </dl>
    );
}

export function ChoiceRow({
    label,
    options,
    value,
    onChange,
}: {
    label: string;
    options: { value: string; label: string }[];
    value: string;
    onChange: (value: string) => void;
}) {
    return (
        <div className="zk-choice" role="group" aria-label={label}>
            <span className="zk-choice-label">{label}</span>
            <div className="zk-choice-options">
                {options.map((option) => (
                    <button
                        key={option.value}
                        type="button"
                        className={`zk-choice-option${option.value === value ? ' zk-choice-chosen' : ''}`}
                        aria-pressed={option.value === value}
                        onClick={() => onChange(option.value)}
                    >
                        {option.label}
                    </button>
                ))}
            </div>
        </div>
    );
}

export function TextField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
    const id = React.useId();
    return (
        <div className="zk-field">
            <label className="zk-field-label" htmlFor={id}>{label}</label>
            <input id={id} className="zk-field-input" type="text" value={value} onChange={(event) => onChange(event.target.value)} />
        </div>
    );
}

export function Link({ to, className, children }: { to: string; className?: string; children: React.ReactNode }) {
    const { go } = React.useContext(RouterCtx);
    return (
        <a
            className={className}
            href={`#${to}`}
            onClick={(event) => {
                event.preventDefault();
                go(to);
            }}
        >
            {children}
        </a>
    );
}

export function NavLink({ to, end, children }: { to: string; end?: boolean; children: React.ReactNode }) {
    const { path, go } = React.useContext(RouterCtx);
    const active = end ? path === to : path === to || path.startsWith(to + '/');
    return (
        <a
            href={`#${to}`}
            aria-current={active ? 'page' : undefined}
            onClick={(event) => {
                event.preventDefault();
                go(to);
            }}
        >
            {children}
        </a>
    );
}

export function Route({ path, element }: { path: string; element: React.ReactNode }) {
    const { path: current } = React.useContext(RouterCtx);
    return current === path ? <>{element}</> : null;
}

export function Routes({ children }: { children: React.ReactNode }) {
    const { path } = React.useContext(RouterCtx);
    const items = React.Children.toArray(children) as React.ReactElement<{ path: string }>[];
    const match = items.find((child) => child.props.path === path);
    if (match) return <>{match.props.element}</>;
    const home = items.find((child) => child.props.path === '/');
    return home ? <>{home.props.element}</> : null;
}

export function useLocalState<T>(key: string, initial: T): [T, (value: T) => void, { ready: boolean; message?: string }] {
    const [value, setValue] = React.useState<T>(() => {
        try {
            const stored = window.localStorage.getItem(key);
            return stored === null ? initial : (JSON.parse(stored) as T);
        } catch {
            return initial;
        }
    });
    const [ready, setReady] = React.useState(false);
    React.useEffect(() => {
        try {
            window.localStorage.setItem('zk.probe', '1');
            window.localStorage.removeItem('zk.probe');
            setReady(true);
        } catch {
            setReady(false);
        }
    }, []);
    const update = React.useCallback((next: T) => {
        setValue(next);
        try {
            window.localStorage.setItem(key, JSON.stringify(next));
        } catch {
            /* storage unavailable: state still changes for this session */
        }
    }, [key]);
    const message = ready
        ? 'محفوظ في المتصفح، وبيفضل بعد إعادة التحميل.'
        : 'التخزين مش متاح هنا، والتغيير بيفضل شغال طول ما الصفحة مفتوحة.';
    return [value, update, { ready, message }];
}
