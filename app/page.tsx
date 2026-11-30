import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { TESTIMONIALS, type Testimonial } from "@/lib/testimonial";
import { FeedbackBox } from "@/components/thanks/feedback-box";

export const metadata: Metadata = {
  title: "thanks, everyone",
  description: "6,847 page views at the peak. thank you for using paper.shrit.in.",
};

const EXTRA: Testimonial[] = [
  { quote: "literally idk what i would do ilysm thank u sm", author: "anonymous", badge: "survey" },
  { quote: "Manipal OSF but this is way more convenient ty bro", author: "anonymous", badge: "survey" },
  { quote: "if this didn't exist? I would be doomed", author: "anonymous", badge: "survey" },
];

const ITEMS = [...TESTIMONIALS, ...EXTRA];

function Card({ quote, author, badge, image, imageAlt }: Testimonial) {
  if (image) {
    return (
      <figure className="flex h-[144px] w-[140px] shrink-0 flex-col">
        <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-border/40">
          <Image
            src={image}
            alt={imageAlt ?? `Message from ${author}`}
            width={992}
            height={1024}
            sizes="140px"
            className="size-full object-cover object-top"
          />
        </div>
        <figcaption className="mt-2 text-[12px] text-muted-foreground/55">{author} · whatsapp</figcaption>
      </figure>
    );
  }
  return (
    <figure className="flex h-[144px] w-[280px] shrink-0 flex-col justify-between rounded-xl border border-border/40 bg-card/35 px-4 py-3.5">
      <blockquote className="line-clamp-4 text-[13px] leading-[1.6] text-foreground/82">{quote}</blockquote>
      <figcaption className="mt-3 text-[12px] text-muted-foreground/55">
        {author}
        {badge ? ` · ${badge}` : null}
      </figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-black pb-10">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 pt-5 md:px-8">
        <span className="text-[13px] font-medium tracking-tight text-foreground">paper.shrit.in</span>
        <Link
          prefetch={false}
          href="/papers"
          className="rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-1.5 text-[12px] font-medium text-foreground transition-[background-color,border-color,transform] duration-150 hover:border-white/40 hover:bg-white/[0.1] active:scale-[0.97]"
        >
          browse papers →
        </Link>
      </header>
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center gap-10 px-5 pt-10 sm:pt-14 md:flex-row md:items-center md:gap-14 md:px-8 md:pt-0">
        {/* eslint-disable-next-line @next/next/no-img-element -- animated GIF stays unoptimized */}
        <img
          src="/thanks/shrit.gif"
          alt="Shrit"
          width={320}
          height={320}
          className="thanks-in aspect-square w-full max-w-[300px] shrink-0 rounded-[28px] border border-white/10 object-cover md:max-w-[400px]"
        />

        <div className="w-full max-w-[480px]">
          <div className="thanks-in space-y-5 text-[15px] leading-[1.75] text-muted-foreground [animation-delay:80ms]">
            <h1 className="text-[40px] font-semibold leading-[1] tracking-[-0.04em] text-foreground sm:text-[52px]">
              thank you,
              <br />
              everyone.
            </h1>
            <p>
              at peak we had <span className="text-foreground">6,847 page views</span> on 13th november at
              11:30 pm, throttling our servers at <span className="text-foreground">89%</span>.
            </p>
            <p>
              thanks for all this. i&apos;ll make sure next sem i work on your feedback. if there&apos;s
              anything you wanna say, pls fill it here. if you wanna know more about me,{" "}
              <Link
                prefetch={false}
                href="https://shrit.in"
                target="_blank"
                className="text-foreground underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-white/80"
              >
                click here
              </Link>
              .
            </p>
          </div>

          <div className="thanks-in mt-6 [animation-delay:160ms]">
            <FeedbackBox />
          </div>
        </div>
      </main>

      <section aria-label="What students said" className="thanks-in mt-14 md:mt-10 [animation-delay:240ms]">
        <div className="thanks-fade flex overflow-hidden">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="thanks-marquee flex shrink-0 items-start gap-3 pr-3"
            >
              {ITEMS.map((t, i) => (
                <Card key={i} {...t} />
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
