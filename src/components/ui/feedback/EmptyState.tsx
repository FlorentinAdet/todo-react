interface EmptyStateProps {
  icon?: string;
  title: string;
  description: string;
}

const EmptyState = ({ icon = '📝', title, description }: EmptyStateProps) => {
  return (
    <div className="py-16 text-center">
      <div className="mb-4 text-6xl">{icon}</div>
      <h3 className="mb-2 text-2xl font-semibold text-gray-700">{title}</h3>
      <p className="text-gray-500">{description}</p>
    </div>
  );
};

export default EmptyState;
