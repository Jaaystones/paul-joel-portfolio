import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
};

/**
 * Section (near full-height on desktop) whose content sits in a narrow left column, leaving
 * the right side of the viewport clear for the fixed portrait stage.
 */
const Section = ({ id, children, className, innerClassName }: SectionProps) => (
  <section
    id={id}
    tabIndex={-1}
    className={cn('flex items-center focus:outline-none lg:min-h-[88dvh]', className)}
  >
    <div className={cn('mx-auto w-full max-w-7xl px-5 py-12 sm:px-6 sm:py-16 lg:px-12 lg:py-20', innerClassName)}>
      <div className="max-w-xl lg:max-w-[33rem] xl:max-w-[36rem]">{children}</div>
    </div>
  </section>
);

export default Section;
