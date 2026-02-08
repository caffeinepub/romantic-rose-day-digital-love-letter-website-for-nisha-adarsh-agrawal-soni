import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-rose-950 border-t border-rose-800/50 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center text-rose-200 font-romantic">
          <p className="flex items-center justify-center gap-2 text-sm">
            © 2026. Built with{' '}
            <Heart className="w-4 h-4 text-rose-400 fill-rose-400 inline-block" />{' '}
            using{' '}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-rose-300 hover:text-rose-100 transition-colors underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
