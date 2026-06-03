import { packages } from "@/lib/Constants";
import PackageCard from "./PackageCard";

const Pricing = () => {
  return (
    <section id="Pricing" className="mt-20 px-6 md:px-20">
      <h2 className="mb-3 font-playfair text-4xl">
        Catering Packages
      </h2>

      <p className="mb-10 text-lg">
        Flexible packages for family gatherings,
        birthdays, and local events.
      </p>

      <div className="grid gap-8 md:grid-cols-3">
        {packages.map((pkg) => (
          <PackageCard
            key={pkg.name}
            {...pkg}
          />
        ))}
      </div>
    </section>
  );
};

export default Pricing;