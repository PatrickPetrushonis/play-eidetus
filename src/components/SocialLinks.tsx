const LINKS = [
  { href: 'https://www.facebook.com/eidetus', icon: 'facebook', label: 'Facebook' },
  { href: 'https://www.instagram.com/eidetus/', icon: 'instagram', label: 'Instagram' },
  { href: 'https://twitter.com/eidetus', icon: 'twitter', label: 'Twitter' },
  {
    href: 'https://www.youtube.com/channel/UCfYoz2i0xDxTJ7hoYtRK5Tw',
    icon: 'youtube',
    label: 'YouTube',
  },
  { href: 'https://www.reddit.com/r/Eidetus/', icon: 'reddit', label: 'Reddit' },
];

const SocialLinks = () => (
  <div className="content__links">
    <ul className="social__list">
      {LINKS.map((link) => (
        <li key={link.icon}>
          <a className="social__link" target="_blank" rel="noopener noreferrer" href={link.href}>
            <img src={`/img/icon-social-${link.icon}.png`} alt={link.label} />
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default SocialLinks;
