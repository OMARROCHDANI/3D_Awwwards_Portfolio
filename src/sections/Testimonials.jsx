import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { testimonials } from "../constants";

// Hidden until real quotes are added to `testimonials` in constants.
const Testimonials = () => {
  if (testimonials.length === 0) return null;

  const text = `Real businesses, real results.
In their own words.`;

  return (
    <section id="testimonials">
      <AnimatedHeaderSection
        subTitle={"Trusted by business owners"}
        title={"Clients"}
        text={text}
        textColor={"text-black"}
        withScrollTrigger={true}
      />
      <div className="grid gap-6 px-10 pb-20 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((item) => (
          <figure
            key={item.name}
            className="flex flex-col justify-between gap-8 p-8 border-2 border-black rounded-3xl"
          >
            <blockquote className="text-2xl font-light leading-relaxed">
              “{item.quote}”
            </blockquote>
            <figcaption className="flex items-center gap-4">
              {item.image && (
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="object-cover rounded-full size-14"
                />
              )}
              <div className="flex flex-col">
                <span className="text-lg">{item.name}</span>
                <span className="text-sm tracking-widest uppercase text-black/60">
                  {item.business}
                </span>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
