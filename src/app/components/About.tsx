import { Card, CardContent } from "./ui/card"
import drManlioImage from 'figma:asset/4d8d59e14938b9e361302b12956f52b3dc2ef367.png'
import namitaImage from 'figma:asset/90a46cb972b47465b1fcd29e4a3f6a343cae4a32.png'
import { Quote } from "lucide-react"

const testimonials = [
  {
    name: "Malcolm W.",
    role: "Patient",
    content: "Dr Manlio looked at my body and made recommendations as to treatment of certain areas I was seen on time and teated with curiosity by the office staff",
    rating: 5
  },
  {
    name: "Jody B.",
    role: "Patient",
    content: "Very professional, clean, thorough when asking about problem and ways to help. Needed help with irritation that came back after 30 years. Needed prescription and got the help I was hoping for.",
    rating: 5
  },
  {
    name: "Edwin B.",
    role: "Patient",
    content: "The the entrance to the office to personnel to his assistance all were very courteous and professional. Dr Manlio displayed ample knowledge of his craft and made effective on the spot recommendations. 5 stars all the way. I would recommend him to my friends and family.",
    rating: 5
  }
]

export function About() {
  return (
    <section id="about" tabIndex={-1} className="site-section bg-[#f4eee5]">
      <div className="site-container">
        <div className="mb-12 sm:mb-16">
          <h2 className="section-heading mb-7 text-center text-primary sm:mb-10">
            Meet your dermatology team
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
            <article className="flex min-w-0 flex-col items-center rounded-3xl border border-primary/10 bg-[#fffcf6] p-4 sm:p-6">
              <img
                src={drManlioImage}
                alt=""
                className="mb-4 aspect-4/5 w-full max-w-52 provider-portrait object-cover object-top sm:max-w-60"
                loading="lazy"
              />
              <h3 className="mb-5 text-center text-lg font-semibold text-primary">F. Christopher Manlio DO FAOCD</h3>

              <Card className="w-full flex-1 border-primary/10">
                <CardContent className="space-y-4 p-4 sm:p-6">
                  <div>
                    <h4 className="text-primary mb-2">Experience:</h4>
                    <p className="text-sm text-muted-foreground">
                      Dr. Manlio graduated from the University of Florida in Gainesville with a B.S. in Accounting and then went on to Nova Southeastern University in Fort Lauderdale to earn a D.O. degree.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-primary mb-2">Postgraduate Studies:</h4>
                    <p className="text-sm text-muted-foreground">
                      After graduating from medical school, Dr. Manlio completed a Family Practice Residency and a Dermatology Residency at the North Broward Hospital District. Dr. Manlio has been board certified in Dermatology since 2005.
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Dr. Manlio is currently an Associate editor for the Journal of the American Osteopathic College of Dermatology
                    </p>
                  </div>

                  <div>
                    <h4 className="text-primary mb-2">Society Memberships:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Fellow of the American Osteopathic College of Dermatology</li>
                      <li>• Fellow American Society of Mohs Surgery</li>
                      <li>• Member of American Society of Dermatological Surgery</li>
                      <li>• Florida Osteopathic Medical Association</li>
                      <li>• American Osteopathic Association</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </article>

            <article className="flex min-w-0 flex-col items-center rounded-3xl border border-primary/10 bg-[#fffcf6] p-4 sm:p-6">
              <img
                src={namitaImage}
                alt=""
                className="mb-4 aspect-4/5 w-full max-w-52 provider-portrait object-cover object-top sm:max-w-60"
                loading="lazy"
              />
              <h3 className="mb-5 text-center text-lg font-semibold text-primary">Namita Hunjen PA-C</h3>

              <Card className="w-full flex-1 border-primary/10">
                <CardContent className="p-4 sm:p-6">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Namita Hunjen is a board-certified Physician Assistant who specializes in dermatology. She earned her undergraduate degree in Health Sciences with a minor in Biomedical Science at University of Central Florida and her Master of Science in Physician Assistant studies at Nova Southeastern University.
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                    Namita is certified by the National Commission of Certification of Physician Assistants. She is also an SDPA diplomate fellow which is awarded after acquiring advanced knowledge and training in dermatological conditions. Aside from being a dermatology physician assistant, Namita enjoys traveling to new countries and exploring new restaurants.
                  </p>
                </CardContent>
              </Card>
            </article>
          </div>
        </div>

        <div className="testimonial-panel">
          <div className="section-intro">
            <h3 className="section-heading mb-3 text-primary">
              What Our Patients Say
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-primary/10 bg-[#fffcf6]">
                <CardContent className="flex h-full flex-col p-5 sm:p-6">
                  <Quote className="w-8 h-8 text-[#42796f] mb-4" aria-hidden="true" />
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    "{testimonial.content}"
                  </p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-primary">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                    <div className="flex gap-0.5" role="img" aria-label={`${testimonial.rating} out of 5 stars`}>
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <div key={i} className="text-amber-700" aria-hidden="true">★</div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
