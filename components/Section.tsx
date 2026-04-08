import { ReactNode } from 'react';

type SectionProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
  light?: boolean;
  dark?: boolean;
};

export function Section({ title, subtitle, children, light, dark }: SectionProps) {
  const classNames = ['section'];
  if (light) classNames.push('section-light');
  if (dark) classNames.push('section-dark');

  return (
    <section className={classNames.join(' ')}>
      <div className="container">
        <div className="section-head">
          <h2>{title}</h2>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}
