import InputError from '@/Components/InputError';
import type {
    InputHTMLAttributes,
    PropsWithChildren,
    SelectHTMLAttributes,
    TextareaHTMLAttributes,
} from 'react';

const inputClassName =
    'mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[color:var(--shop-accent)] focus:outline-none focus:ring-0';

export function AdminField({
    label,
    error,
    children,
    hint,
}: PropsWithChildren<{ label: string; error?: string; hint?: string }>) {
    return (
        <label className="block">
            <span className="text-sm font-medium text-slate-200">{label}</span>
            {hint && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
            {children}
            <InputError message={error} className="mt-2" />
        </label>
    );
}

export function AdminInput(props: InputHTMLAttributes<HTMLInputElement>) {
    return <input {...props} className={`${inputClassName} ${props.className ?? ''}`.trim()} />;
}

export function AdminTextarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
    return <textarea {...props} className={`${inputClassName} min-h-32 ${props.className ?? ''}`.trim()} />;
}

export function AdminSelect(props: SelectHTMLAttributes<HTMLSelectElement>) {
    return <select {...props} className={`${inputClassName} ${props.className ?? ''}`.trim()} />;
}

export function AdminCheckbox({
    label,
    checked,
    onChange,
}: {
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
}) {
    return (
        <label className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950/50 px-4 py-3 text-sm text-slate-200">
            <input
                type="checkbox"
                checked={checked}
                onChange={(event) => onChange(event.target.checked)}
                className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-[color:var(--shop-accent)] focus:ring-[color:var(--shop-accent)]"
            />
            <span>{label}</span>
        </label>
    );
}

export function AdminFormActions({
    processing,
    submitLabel,
}: {
    processing: boolean;
    submitLabel: string;
}) {
    return (
        <div className="flex flex-wrap items-center gap-3">
            <button
                type="submit"
                disabled={processing}
                className="rounded-full bg-[color:var(--shop-accent)] px-5 py-3 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
                {processing ? 'Сохранение...' : submitLabel}
            </button>
        </div>
    );
}

