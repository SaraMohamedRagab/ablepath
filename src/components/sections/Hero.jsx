import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="grid bg-surface-subtle md:grid-cols-2">
      <img
        src="/images/hero/hero-accessibility.png"
        alt=""
        className="h-62 w-full object-cover object-[70%_center] md:order-last md:h-full md:min-h-150"
      />

      <div className="flex flex-col justify-center gap-5 px-5 pt-6 pb-8 md:px-12 md:py-16 lg:pl-20 xl:pl-29">
        <h1
          id="hero-title"
          className="font-display text-3xl font-bold leading-tight text-content lg:text-4xl xl:text-[2.5rem]"
        >
          Helping you live more independently
        </h1>

        <p className="max-w-lg text-lg text-content-muted">
          Carefully chosen products and honest guidance, so everyday tasks stay yours to do.
        </p>

        <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <a
            href="#shop-by-need"
            className="inline-flex min-h-12 items-center justify-center rounded-lg whitespace-nowrap bg-action px-6 font-semibold text-content-on-action hover:bg-action-hover"
          >
            Browse products
          </a>

          <Link
            to="/find-what-fits-you"
            className="inline-flex min-h-12 items-center justify-center rounded-lg whitespace-nowrap border-[1.5px] border-action bg-surface px-6 font-semibold text-action hover:bg-action-subtle"
          >
            Find what fits you
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Hero
