import type { LucideIcon } from "lucide-react";

type PageBannerProps = {
  icon?: LucideIcon;
  imageSrc?: string;
  withWaves?: boolean;
  title: string;
  description: string;
};

export default function PageBanner({ icon: Icon, imageSrc, withWaves = false, title, description }: PageBannerProps) {
  return (
    <section className={`student-banner${withWaves ? " has-waves" : ""}`}>
      {imageSrc ? (
        <img className="student-banner-img" src={imageSrc} alt="" />
      ) : (
        Icon && <Icon size={64} />
      )}
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
