import { HeartButton } from '@/components/HeartButton';
import { useNavigate } from 'react-router-dom';

const Index = () => {
  const navigate = useNavigate();

  const handleHeartClick = () => {
    navigate('/profile');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background relative">
      <div className="text-center">
        <HeartButton onClick={handleHeartClick} />
      </div>
    </div>
  );
};

export default Index;
