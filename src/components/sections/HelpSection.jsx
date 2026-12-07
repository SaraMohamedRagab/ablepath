import { Link } from 'react-router-dom'
import assistant from '../../assets/illustrations/assistant.png'

function HelpSection() {
  return (
    <section
      aria-labelledby="help-heading"
      className="focus-inverse bg-action px-5 py-10 md:px-20 xl:px-[max(5rem,calc(50%-37.5rem))] md:py-20"
    >
      <div className="mx-auto flex max-w-300 flex-col items-center gap-6 md:flex-row md:gap-24">
        <img src={assistant} alt="" className="size-45 shrink-0 rounded-full md:size-75" />

        <div className="flex w-full flex-col items-center gap-4 text-center md:items-start md:text-left">
          <h2 id="help-heading" className="font-display text-2xl font-bold text-content-on-action">
            Not sure what will help?
          </h2>

          <p className="max-w-xl text-content-on-action">
            Describe the task you want to make easier and we will narrow it down to a few products
            worth considering.
          </p>

          <Link
            to="/find-what-fits-you"
            className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-surface px-6 font-semibold text-action hover:bg-action-subtle md:w-auto"
          >
            Find what fits you
          </Link>
        </div>
      </div>
    </section>
  )
}

export default HelpSection
