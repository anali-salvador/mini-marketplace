import { AlertCircle } from 'lucide-react';

export default function FormAlert({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex animate-fade-up items-start gap-2.5 rounded-2xl bg-brand-soft px-4 py-3 text-sm font-medium text-brand-hover"
    >
      <AlertCircle size={18} className="mt-px shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
