import { Users } from 'lucide-react';

export default function JoinTeamCTA() {
  return (
    <div className="w-full max-w-sm mb-6">
      <div className="bg-gradient-to-br from-whatsapp to-whatsapp-dark rounded-2xl shadow-lg p-6 text-white">
        <div className="flex items-center gap-4">
          <div className="bg-white/20 rounded-full p-3 backdrop-blur-sm">
            <Users className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold mb-1">Join our team</h2>
            <p className="text-white/90 text-sm">
              Be part of something amazing
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
