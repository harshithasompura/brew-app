import AudioPlayer from "./AudioPlayer";

export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header__icon">☕</div>
      <h1 className="site-header__title">BREW DB</h1>
      <p className="site-header__subtitle">Coffee drinks from around the world</p>
      <AudioPlayer />
      <div className="site-header__divider">░░░░░░░░░░░░░░░░░░░░░░</div>
    </header>
  );
}
