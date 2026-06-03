type PackageCardProps = {
  name: string;
  price: string;
  features: string[];
  featured?: boolean;
};

const PackageCard = ({
  name,
  price,
  features,
  featured = false,
}: PackageCardProps) => {
  return (
    <div
      className={`
        relative
        flex
        flex-col
        rounded-2xl
        border
        p-8
        shadow-md
        transition-all
        duration-300
        hover:-translate-y-1
        ${
          featured
            ? "border-[var(--secondary)] bg-white"
            : "border-neutral-300 bg-white"
        }
      `}
    >
      {featured && (
        <div
          className="
            absolute
            -top-3
            left-1/2
            -translate-x-1/2
            rounded-full
            bg-[var(--secondary)]
            px-4
            py-1
            text-sm
            font-medium
            text-white
          "
        >
          Most Popular
        </div>
      )}

      <h3 className="font-playfair text-3xl">
        {name}
      </h3>

      <div className="mt-4">
        <span className="text-4xl font-bold">
          {price}
        </span>
        <span className="ml-1 text-neutral-500">
          / box
        </span>
      </div>

      <ul className="mt-8 flex-1 space-y-3">
        {features.map((feature) => (
          <li
            key={feature}
            className="flex items-center gap-3"
          >
            <span className="text-[var(--primary)]">
              ✓
            </span>

            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <a href="#ContactUs"
        className=" text-center
          mt-8
          rounded-xl
          bg-[var(--primary)]
          px-6
          py-3
          font-medium
          text-white
          transition-colors
          hover:bg-[var(--secondary)]
        "
      >
        Order Now
      </a>
    </div>
  );
};

export default PackageCard;