import { MdCheckCircle } from 'react-icons/md'

function UserStoryCard({ testimonial }) {
  return (
    <figure className="flex h-full overflow-hidden rounded-2xl border border-line bg-surface">
      <img src={testimonial.photo} alt="" className="hidden w-50 shrink-0 object-cover lg:block" />

      <div className="flex flex-1 flex-col p-5 lg:p-8">
        <span
          aria-hidden="true"
          className="font-display text-5xl font-bold leading-none text-action"
        >
          “
        </span>

        <blockquote className="mt-4 flex-1">
          <p className="text-lg text-content">{testimonial.quote}</p>
        </blockquote>

        <figcaption className="mt-4 flex items-center gap-3 border-t border-line pt-4">
          <img
            src={testimonial.photo}
            alt=""
            className="size-14 shrink-0 rounded-full object-cover lg:hidden"
          />

          <div className="flex flex-col gap-1 text-sm text-content-muted">
            <p className="text-base font-semibold text-content">{testimonial.name}</p>

            {testimonial.verified && (
              <p className="flex items-center gap-1.5">
                <MdCheckCircle className="hidden size-4 text-action lg:block" aria-hidden="true" />
                Verified customer
              </p>
            )}

            <p>{testimonial.purchase}</p>
          </div>
        </figcaption>
      </div>
    </figure>
  )
}

export default UserStoryCard
