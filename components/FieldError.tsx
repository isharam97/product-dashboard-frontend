type FieldErrorProps = {
  messages?: string[];
};

export function FieldError({ messages }: FieldErrorProps) {
  if (!messages?.length) {
    return null;
  }

  return <p className="mt-1 text-sm text-red-700">{messages[0]}</p>;
}
