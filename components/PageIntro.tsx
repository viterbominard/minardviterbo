// Big title + intro, same type scale as the Home hero.
export default function PageIntro({ title, text }: { title: string; text: string }) {
  return (
    <section className="pt-10 pb-10 sm:pt-16">
      <h2 className="text-[clamp(2.2rem,6vw,4rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
        {title}
      </h2>
      <p className="mt-4 max-w-xl text-[clamp(1.05rem,2vw,1.3rem)] leading-snug tracking-[-0.01em] text-muted">
        {text}
      </p>
    </section>
  );
}
