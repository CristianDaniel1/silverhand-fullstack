import { type ComponentPropsWithoutRef } from 'react';

type InputProps = {
  label: string;
  id: string;
  isInValid?: boolean;
  className?: string;
} & ComponentPropsWithoutRef<'input'>;

export const Input = ({ label, id, isInValid = false, className = '', ...props }: InputProps) => (
  <div className={`${className ? className : 'py-4'}`}>
    <label htmlFor={id} className="block pb-[2px] font-medium">
      {label}
    </label>
    <input
      id={id}
      name={id}
      {...props}
      className={`w-full border-b border-b-secundary px-2 py-3 text-secundary disabled:border-none disabled:bg-gray-100 ${
        isInValid
          ? 'is-invalid focus:outline-red-700 focus-visible:outline-solid'
          : 'focus:outline-neutral-600 focus-visible:outline-solid'
      }`}
    />
  </div>
);
