import { FallingHearts } from '@/components/FallingHearts';
import { Card } from '@/components/ui/card';

const Profile = () => {
  return (
    <main className="min-h-screen bg-gradient-dark relative overflow-hidden">
      {/* Background Music */}
      <audio 
        autoPlay 
        loop 
        controls 
        className="fixed top-4 right-4 z-50 opacity-70 hover:opacity-100 transition-opacity"
        style={{ maxWidth: '200px' }}
      >
        <source src="https://www.soundjay.com/misc/sounds-1215.mp3" type="audio/mpeg" />
        Seu navegador não suporta o elemento de áudio.
      </audio>
      
      <FallingHearts />
      
      {/* Banner Background */}
      <div 
        className="relative w-full h-screen bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/lovable-uploads/da51568f-d86a-454e-803d-f30d9a249f3f.png')`
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20" />
        
        {/* Content Container */}
        <div className="relative z-10 flex items-center justify-center h-full px-4">
          <div className="flex items-center gap-8 animate-fade-in-up">
            
            {/* Main Profile Card */}
            <Card className="glass-effect p-8 border-2 border-pink-glow/30 rounded-3xl backdrop-blur-xl">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-32 h-32 rounded-2xl overflow-hidden border-2 border-pink-glow/50 soft-glow">
                  <img 
                    src="/lovable-uploads/1679c7cc-4385-4889-870b-db1dc21f0cb0.png"
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h2 className="text-xl font-semibold text-accent tracking-wide">
                  nsmacaco
                </h2>
              </div>
            </Card>

            {/* Side Profile Card - Aumentado */}
            <Card className="glass-effect p-8 border-2 border-pink-glow/30 rounded-3xl backdrop-blur-xl">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-accent/50 soft-glow">
                  <img 
                    src="/lovable-uploads/7839fdf9-0cbb-44fa-9eed-f6771a919a71.png"
                    alt="Shynega"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h2 className="text-xl font-semibold text-accent tracking-wide">
                  Shynega
                </h2>
              </div>
            </Card>

          </div>
        </div>
      </div>
    </main>
  );
};

export default Profile;