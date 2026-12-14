export const Message = ({ message }: { message: string }) => (
  <p className="message absolute left-1/2 top-0 -translate-x-1/2 border border-primary bg-white p-3 text-center text-lg font-semibold text-primary">
    {message}
  </p>
);
