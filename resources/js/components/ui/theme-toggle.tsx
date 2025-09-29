import { useAppearance } from '@/hooks/use-appearance';
import { Moon, Sun } from 'lucide-react';
import { HTMLAttributes } from 'react';
import './theme-toggle.css';

interface ThemeToggleProps extends HTMLAttributes<HTMLButtonElement> {
    className?: string;
}

export function ThemeToggle({ className = '', ...props }: ThemeToggleProps) {
    const { appearance, toggleTheme } = useAppearance();

    const isDark = appearance === 'dark';

    return (
        <div className={`flex items-center ${className}`}>
            <button
                onClick={toggleTheme}
                className="theme-toggle"
                title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                type="button"
                role="switch"
                aria-checked={isDark}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                {...props}
            >
                <div className="toggle-track">
                    <div className="toggle-thumb">
                        {!isDark ? (
                            <Sun className="toggle-icon toggle-icon-light" />
                        ) : (
                            <Moon className="toggle-icon toggle-icon-dark" />
                        )}
                    </div>
                    <div className="toggle-background">
                        <div className="toggle-sun"></div>
                        <div className="toggle-moon"></div>
                    </div>
                </div>
            </button>
        </div>
    );
}
