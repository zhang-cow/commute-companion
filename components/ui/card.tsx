import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
}

export function Card({ title, description, className, children, ...props }: CardProps) {
  return (
    <div className={cn('rounded-[2.5rem] border border-pink-200/60 bg-white shadow-[0_20px_60px_-40px_rgba(249,115,22,0.18)]', className)} {...props}>
      {title ? (
        <div className="mb-4 px-5 pt-5">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-orange-600 shadow-[0_8px_18px_-10px_rgba(249,115,22,0.35)]">✨</div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-950">{title}</h2>
              {description ? <p className="mt-1 text-sm text-slate-500">{description}</p> : null}
            </div>
          </div>
        </div>
      ) : null}
      <div className="rounded-[2rem] bg-pink-50 px-5 pb-5 pt-3">{children}</div>
    </div>
  );
}
