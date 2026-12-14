export const Message = ({ message }: { message: string }) => (
  <p className="message absolute top-0 left-1/2 -translate-x-1/2 border border-primary bg-white p-3 text-center text-lg font-semibold text-primary">
    {message}
  </p>
);
