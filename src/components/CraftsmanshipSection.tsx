export function CraftsmanshipSection() {
  const reviews = [
    {
      quote:
        'Ordered the Navy Oxford and Sky Bengal Stripe shirt for office wear in Motijheel. The collar stiffness holds all day even in humid weather, and delivery arrived in 24 hours.',
      author: 'Mahmudul Hasan',
      role: 'Senior Financial Analyst, Gulshan-1, Dhaka',
    },
    {
      quote:
        'Switched from a bigger size using their 3-day exchange policy — courier picked up from Uttara the very next afternoon with zero hassle. Piqué fabric feels substantial.',
      author: 'Farhan Sadik',
      role: 'Architect, Uttara Sector 7, Dhaka',
    },
  ];

  return (
    <section className="border-t border-[#E5E5E2] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-xs font-medium tracking-wider text-[#52524E] uppercase">
              Dhaka Garment Standards
            </p>
            <h2
              className="font-display text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Export-surplus fabrics, tailored for local fit.
            </h2>
            <p className="text-sm leading-relaxed text-[#52524E]">
              Every shirt, polo, and fleece piece is inspected at our Rampura
              fulfillment house in Dhaka before dispatch. No middleman markups,
              no surprise delivery fees, and a straightforward 3-day exchange
              window if sizing feels off.
            </p>
            <div className="grid grid-cols-2 gap-6 border-t border-[#E5E5E2] pt-5 tabular-nums">
              <div>
                <p className="font-display text-2xl font-bold text-[#141413]">
                  64 Districts
                </p>
                <p className="text-xs text-[#52524E]">Cash on Delivery coverage</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#141413]">
                  3 Days
                </p>
                <p className="text-xs text-[#52524E]">Direct size exchange policy</p>
              </div>
            </div>
          </div>

          {/* Attributable Customer Proof Adjacent to Claim */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {reviews.map((rev) => (
              <blockquote
                key={rev.author}
                className="flex flex-col justify-between rounded-xl border border-[#E5E5E2] bg-[#F8F9FA] p-6"
              >
                <p className="text-sm leading-relaxed text-[#141413]">
                  &ldquo;{rev.quote}&rdquo;
                </p>
                <footer className="mt-5 border-t border-[#E5E5E2] pt-3">
                  <p className="text-sm font-semibold text-[#141413]">{rev.author}</p>
                  <p className="text-xs text-[#52524E]">{rev.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
