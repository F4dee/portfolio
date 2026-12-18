import { profile } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-2 px-6 text-xs text-faint sm:flex-row sm:items-center">
        <span>
          © {new Date().getFullYear()} {profile.fullName}
        </span>
        <span>{profile.location}</span>
      </div>
    </footer>
  );
}
