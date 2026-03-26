interface LoadingStateProps {
  message?: string;
}

const LoadingState = ({ message = 'Chargement...' }: LoadingStateProps) => {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-blue-500" />
      <span className="ml-3 text-gray-600">{message}</span>
    </div>
  );
};

export default LoadingState;
