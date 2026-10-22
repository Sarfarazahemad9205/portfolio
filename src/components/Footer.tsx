import { profile } from '../data/portfolio'

export function Footer() {
  return <footer className="site-footer"><a className="wordmark" href="#home">S<span>.</span></a><p>{profile.name} <span>·</span> Software developer in progress</p><span>© {new Date().getFullYear()}</span></footer>
}
