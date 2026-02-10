import Calculator from './features/calculator/Calculator';
import JoinTeamCTA from './components/JoinTeamCTA';
import JoinTeamCTAErrorBoundary from './components/JoinTeamCTAErrorBoundary';

export default function App() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center p-4 pt-8">
      <div className="w-full max-w-2xl flex flex-col items-center gap-6">
        <JoinTeamCTAErrorBoundary>
          <JoinTeamCTA />
        </JoinTeamCTAErrorBoundary>
        <Calculator />
        <footer className="mt-8 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} · Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'calculator-app'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
