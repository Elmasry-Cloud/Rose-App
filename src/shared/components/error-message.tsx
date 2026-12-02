export default function ErrorMessage({ message }: { message: string }) {
  return (
    <div role="alert" className="text-ds-text-danger mb-2.5">
      {message}
    </div>
  );
}
