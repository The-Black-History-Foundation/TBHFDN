import Button from "@/components/common/Button";

const GatheringDonateCta = () => {
  return (
    <section className="py-16 md:py-24 bg-[var(--bg-secondary)]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-neue-kabel font-black text-3xl md:text-4xl text-[var(--text-primary)] mb-4">
            Support the mission
          </h2>
          <p className="font-helvetica text-[var(--text-secondary)] text-lg mb-8">
            Can&apos;t join us in Las Vegas? Your gift to The Black History
            Foundation helps preserve and share Black history year-round.
          </p>
          <Button href="/donate" variant="primary" size="lg">
            Donate to TBHF
          </Button>
        </div>
      </div>
    </section>
  );
};

export default GatheringDonateCta;