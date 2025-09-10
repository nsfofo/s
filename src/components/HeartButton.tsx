import { Button } from '@/components/ui/button';

interface HeartButtonProps {
  onClick: () => void;
}

export const HeartButton = ({ onClick }: HeartButtonProps) => {
  return (
    <Button
      onClick={onClick}
      variant="heart"
      size="lg"
      className="text-8xl md:text-9xl lg:text-[12rem] animate-heart-beat p-8"
    >
      ♥
    </Button>
  );
};