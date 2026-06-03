import { comparisonFeatures } from "@/lib/Constants";

const ComparisonTable = () => {
  return (
    <section className="mt-20 px-6 md:px-20">
      <h2 className="font-playfair text-4xl">
        Package Overview
      </h2>

      <p className="mt-3 text-lg">
        Compare our catering packages at a glance.
      </p>

      <div className="mt-8 flex items-center justify-center overflow-x-auto">
        <div className="overflow-hidden rounded-2xl border-2  border-neutral-400 bg-white shadow-sm w-full max-w-5xl">
        <table
          className="
            w-full max-w-5xl
            bg-white
          "
        >
          <thead>
            <tr className="border-b bg-neutral-50">
              <th className="px-4 py-5 border-r bg-primary text-center">
                Features
              </th>

              <th className="px-4 py-5 border-r bg-primary text-center">
                Standard
              </th>

              <th className="bg-secondary/80 px-4 py-5 text-center">
                Premium
              </th>

              <th className="px-4 py-5 border-l bg-primary text-center">
                Premium+
              </th>
            </tr>
          </thead>

          <tbody>
            {comparisonFeatures.map((item) => (
              <tr
                key={item.feature}
                className="border-b last:border-b-0"
              >
                <td className="px-4 py-5 border-r font-medium text-center">
                  {item.feature}
                </td>

                <td className="px-4 py-5 border-r text-center">
                  {item.standard ? ( <span className="inline-block scale-150 font-bold text-[var(--primary)]">
                            ✓
                            </span>
                        ) : (
                            <span className="text-xl text-gray-400">
                            —
                            </span>
                        )}
                </td>

                <td className="px-4 py-5 bg-[var(--secondary)]/5 text-center text-[var(--secondary)]">
                  {item.premium ? (<span className="inline-block scale-150 font-bold">
                            ✓
                            </span>
                        ) : (
                            <span className="text-xl">
                            —
                            </span>
                        )}
                </td>

                <td className="px-4 py-5 border-l text-center">
                  {item.celebration ? (<span className="inline-block scale-150 font-bold text-[var(--primary)]">
                            ✓
                            </span>
                        ) : (
                            <span className="text-xl text-gray-400">
                            —
                            </span>
                        )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </section>
  );
};

export default ComparisonTable;