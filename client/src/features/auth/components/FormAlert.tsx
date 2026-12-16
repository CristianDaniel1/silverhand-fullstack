interface FormAlertProps {
  message?: string;
}

/** Error of the whole form (such as wrong credentials), announced when it appears. */
export const FormAlert = ({ message }: FormAlertProps) =>
  message ? (
    <p
      role="alert"
      className="rounded-control border border-danger/30 bg-danger/5 px-4 py-3 font-medium text-danger"
    >
      {message}
    </p>
  ) : null;
