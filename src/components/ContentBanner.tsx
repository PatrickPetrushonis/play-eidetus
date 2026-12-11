// One class per art image, so every class name is a complete string.
const IMAGE_CLASSES = {
  byoh: 'banner__content--byoh',
  deck: 'banner__content--deck',
  resource: 'banner__content--resource',
  team: 'banner__content--team',
  twitch: 'banner__content--twitch',
} as const;

type ContentBannerProps = {
  name: string;
  description: string;
  image: keyof typeof IMAGE_CLASSES;
  flip?: boolean;
  subname?: string;
};

// Banner with a heading, a description and a background image.
const ContentBanner = ({ name, description, image, flip, subname }: ContentBannerProps) => (
  <div
    className={
      flip
        ? `banner__content ${IMAGE_CLASSES[image]} banner__content--flip`
        : `banner__content ${IMAGE_CLASSES[image]}`
    }
  >
    <div className="banner__text">
      <h3 className={subname ? 'text-upper marg-bottom-0' : 'text-upper'}>
        <strong>{name}</strong>
      </h3>
      {subname ? <small className="banner__subname">{subname}</small> : null}
      <p>{description}</p>
    </div>
    <div className="banner__art"></div>
  </div>
);

export default ContentBanner;
