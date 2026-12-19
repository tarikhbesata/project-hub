import React from 'react';

export type ThemeValue = {
    theme: string;
    setTheme: (value: string) => void;
    saved: { ready: boolean; message?: string };
};

export const ThemeContext = React.createContext<ThemeValue>({
    theme: 'light',
    setTheme: () => {},
    saved: { ready: false },
});

/* ---------- shared bits ---------- */

export function DemoBadge({ children = 'نسخة تجريبية' }: { children?: React.ReactNode }) {
    return <span className="zk-badge">{children}</span>;
}

export function ZkButton({
    children,
    onClick,
    variant = 'primary',
    disabled = false,
}: {
    children: React.ReactNode;
    onClick?: () => void;
    variant?: 'primary' | 'secondary' | 'ghost';
    disabled?: boolean;
}) {
    return (
        <button
            type="button"
            className={`zk-btn zk-btn-${variant}${disabled ? ' zk-btn-disabled' : ''}`}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
}

export function ScreenHead({ title, sub }: { title: string; sub?: string }) {
    return (
        <div className="zk-screen-head">
            <h2 className="zk-h2">{title}</h2>
            {sub ? <p className="zk-sub">{sub}</p> : null}
        </div>
    );
}

export function Bar({ label, value }: { label: string; value: number }) {
    return (
        <div className="zk-bar-row">
            <span className="zk-bar-label">{label}</span>
            <span className="zk-bar"><span style={{ width: `${value}%` }} /></span>
            <span className="zk-bar-num">{value}%</span>
        </div>
    );
}

