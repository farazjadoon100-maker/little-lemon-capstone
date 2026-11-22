import { testimonials } from '../data/testimonials'

const MAX_RATING = 5

function Testimonials() {
  return (
    <section className="section testimonials" aria-labelledby="testimonials-heading">
      <div className="container">
        <h2 id="testimonials-heading" className="section-title">
          What our customers say
        </h2>
        <ul className="grid" style={{ '--grid-min': '220px' }}>
          {testimonials.map((item) => (
            <li key={item.id}>
              <article className="testimonial">
                <p className="rating">
                  {/* Stars are decorative; screen readers hear the text instead */}
                  <span aria-hidden="true">
                    {'★'.repeat(item.rating)}
                    {'☆'.repeat(MAX_RATING - item.rating)}
                  </span>
                  <span className="visually-hidden">
                    Rated {item.rating} out of {MAX_RATING}
                  </span>
                </p>
                <div className="testimonial-person">
                  <span className="avatar" aria-hidden="true">
                    {item.name.charAt(0)}
                  </span>
                  <h3 className="card-title">{item.name}</h3>
                </div>
                <blockquote>
                  <p>{item.quote}</p>
                </blockquote>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Testimonials
