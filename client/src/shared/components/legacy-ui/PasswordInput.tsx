import { useState, type ComponentPropsWithoutRef } from 'react';
import { EyeSlashIcon } from '../icons/EyeSlashIcon';
import { EyeIcon } from '../icons/EyeIcon';

type InputProps = {
  id: string;
  label: string;
  isRequired?: boolean;
  isInValid?: boolean;
} & ComponentPropsWithoutRef<'input'>;

export const PasswordInput = ({
  id,
  label,
  isRequired = false,
  isInValid = false,
  ...props
}: InputProps) => {
  const [passwordIsVisible, setPasswordIsVisible] = useState(false);

  const handleTogglePassword = () => {
    setPasswordIsVisible((wasVisible) => !wasVisible);
  };

  return (
    <div className="relative py-4">
      <label htmlFor={id} className="block pb-[2px] font-medium">
        {label}
      </label>
      <input
        id={id}
        name={id}
        required={isRequired}
        {...props}
        type={`${passwordIsVisible ? 'text' : 'password'}`}
        className={`w-full border-b border-b-secundary px-2 py-3 text-secundary ${
          isInValid
            ? 'is-invalid focus:outline-red-700 focus-visible:outline-solid'
            : 'focus:outline-neutral-600 focus-visible:outline-solid'
        }`}
      />
      <button
        type="button"
        className="absolute top-1/2 right-4 block border-none text-secundary/80 duration-200 active:text-primary xs:hover:text-primary"
        onClick={handleTogglePassword}
      >
        {passwordIsVisible ? <EyeSlashIcon /> : <EyeIcon />}
      </button>
    </div>
  );
};
