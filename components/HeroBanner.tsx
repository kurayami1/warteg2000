import Image from "next/image";

export default function HeroBanner() {
  return (
    <section className="w-full">
      <Image src="/images/header.png" alt="Hero Banner" width={1920} height={1080} className="w-full h-auto object-cover" priority/>
    </section>
  );
}