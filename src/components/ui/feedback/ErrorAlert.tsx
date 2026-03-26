interface ErrorAlertProps {
  title?: string;
  message: string;
}

const ErrorAlert = ({ title = 'Erreur', message }: ErrorAlertProps) => {
  return (
    <div className="rounded-lg border border-red-200 bg-red-50 px-6 py-4 text-red-700" role="alert">
      <p className="font-semibold">{title}</p>
      <p>{message}</p>
    </div>
  );
};

export default ErrorAlert;
