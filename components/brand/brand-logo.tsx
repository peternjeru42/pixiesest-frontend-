import Image from 'next/image';
import { cn } from '@/lib/utils';

type BrandLogoProps = {
  size?: number;
  showName?: boolean;
  className?: string;
  nameClassName?: string;
};

export function BrandLogo({ size = 40, showName = true, className, nameClassName }: BrandLogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <Image src="/droptop-mark.svg" alt={showName ? '' : 'Droptop'} width={size} height={size} className="shrink-0" />
      {showName ? <span className={cn('text-[15px] font-semibold tracking-[-0.02em]', nameClassName)}>Droptop</span> : null}
    </span>
  );
}
