import React from 'react';

type CardProps = {
  title?: string;
  description?: string;
  image?: string;
  footer?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
};

export default function Card({
  title,
  description,
  image,
  footer,
  actions,
  className = '',
  children,
}: CardProps) {
  return (
    <article className={`bg-white dark:bg-slate-800 shadow-sm rounded-lg overflow-hidden ${className}`}>
      {image && (
        <img src={image} alt={title ?? 'card image'} className="w-full h-48 object-cover" />
      )}

      <div className="p-4">
        {title && (
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
        )}

        {description && (
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{description}</p>
        )}

        {children && <div className="mt-3">{children}</div>}

        {(actions || footer) && (
          <div className="mt-4 flex items-center justify-between">
            {actions ? <div>{actions}</div> : <div />}
            {footer ? (
              <div className="text-xs text-slate-500 dark:text-slate-400">{footer}</div>
            ) : null}
          </div>
        )}
      </div>
    </article>
  );
}
