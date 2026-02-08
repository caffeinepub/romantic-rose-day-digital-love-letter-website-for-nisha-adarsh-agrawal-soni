import { Heart } from 'lucide-react';

const PromiseFooter = () => {
  return (
    <footer className="relative bg-promise-ivory border-t border-promise-gold/30 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4">
          <p className="font-cursive text-2xl text-promise-text-dark">
            With truth, trust, and all my love — Adarsh
          </p>
          
          <div className="text-promise-text font-romantic">
            <p className="flex items-center justify-center gap-2 text-sm">
              © 2026. Built with{' '}
              <Heart className="w-4 h-4 text-promise-gold fill-promise-gold inline-block" />{' '}
              using{' '}
              <a
                href="https://caffeine.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-promise-text-dark hover:text-promise-gold transition-colors underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default PromiseFooter;
