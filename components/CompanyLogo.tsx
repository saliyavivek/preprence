import Image from "next/image";

type CompanyLogoProps = {
  domain: string;
  name: string;
  width?: number;
  height?: number;
  className?: string;
};

export function CompanyLogo({ domain, name, width = 120, height = 120, className = "" }: CompanyLogoProps) {
  const token = process.env.NEXT_PUBLIC_LOGO_DEV_TOKEN;

  if (!token) return <div>{name[0]}</div>;

  return (
    <Image
      className={className}
      src={`https://img.logo.dev/${domain}?token=${token}&size=128&retina=true&format=png`}
      alt={`${name} logo`}
      width={width}
      height={height}
      unoptimized
    />
  );
}
