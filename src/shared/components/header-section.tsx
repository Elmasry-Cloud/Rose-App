import { cn } from '../lib/utils';

export default function HeaderSection({
  sectionTitle,
  sectionText,
  id,
  style,
  className,
}: {
  sectionTitle?: string;
  sectionText?: string;
  id?: string;
  style?: string;
  className?: string;
}) {
  return (
    <div
      id={id}
      className={cn(
        'flex flex-col justify-center gap-2',
        className ? className : 'sm:items-center'
      )}
    >
      {sectionTitle && (
        <h2 className="font-bold w-fit text-base text-ds-text-secondary uppercase tracking-[25%]">
          {sectionTitle}
        </h2>
      )}
      {sectionText && (
        <p
          className={`header-description w-fit relative font-bold text-ds-text-primary ${style ? style : 'text-2xl md:text-4xl'}`}
        >
          {sectionText}
        </p>
      )}
    </div>
  );
}
