import { WarningCircleIcon } from '../icons/WarningCircleIcon';

interface ErrorMessageProps {
  title: string;
  message: string;
  className?: string;
}

export const ErrorMessage = ({ title, message, className = '' }: ErrorMessageProps) => (
  <div className={`${className} flex w-full gap-4 bg-primary/15 padding-x py-8`}>
    <div className="flex items-center justify-center">
      <WarningCircleIcon className="size-16 text-red-700 xs:size-18" />
    </div>
    <div>
      <h2 className="pb-2 text-xl font-medium text-primary xs:text-2xl">{title}</h2>
      <p>{message}</p>
    </div>
  </div>
);
