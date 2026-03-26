interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card = ({ children, className = '' }: CardProps) => {
  return (
    <div className={`rounded-lg bg-white p-6 shadow-md border border-gray-200 ${className}`}>
      {children}
    </div>
  );
};

export default Card;
