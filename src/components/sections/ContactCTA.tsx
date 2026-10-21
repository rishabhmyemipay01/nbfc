import { ButtonLink } from '@/components/ui/ButtonLink';
import { Container } from '@/components/ui/Container';

export default function ContactCTA() {
  return (
    <section
      id="contact"
      aria-labelledby="cta-title"
      className="bg-surface py-12 sm:py-16 lg:py-20"
    >
      <Container className="max-w-6xl">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#17437c] to-navy text-white sm:rounded-[2.5rem]">
          <div
            aria-hidden="true"
            className="absolute -top-28 -left-24 size-80 rounded-full bg-white/10 sm:size-96"
          />
          <div
            aria-hidden="true"
            className="absolute -top-20 -left-16 size-60 rounded-full bg-brand/60 sm:size-72"
          />
          <div
            aria-hidden="true"
            className="absolute -right-24 -bottom-40 size-96 rounded-full bg-[#2a64a3]/30 sm:size-[28rem]"
          />
          <div
            aria-hidden="true"
            className="absolute -right-10 -bottom-28 size-64 rounded-full bg-[#2a64a3]/60 sm:size-80"
          />
          <div className="relative px-6 py-14 text-center sm:px-12 sm:py-20">
            <h2 id="cta-title" className="mx-auto max-w-2xl text-3xl font-extrabold sm:text-5xl">
              Let&rsquo;s talk about what you&rsquo;re building
            </h2>
            <p className="mx-auto mt-5 max-w-md text-lg text-white/85">
              Our team is happy to answer your questions and explain how we work.
            </p>
            <div className="mt-8">
              <ButtonLink to="/contact-us" variant="light" arrow>
                Contact Us
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
