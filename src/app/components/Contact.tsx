import { Card, CardContent, CardHeader } from "./ui/card"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"
import { Label } from "./ui/label"
import { MapPin, Phone, Clock, Mail } from "lucide-react"

const officeHours = [
  {
    location: "Lake Nona",
    hours: [
      ["Monday – Thursday", "9:00 AM – 5:00 PM"],
      ["Friday", "8:00 AM – 3:00 PM"],
      ["Saturday – Sunday", "Closed"],
    ],
  },
  {
    location: "Kissimmee",
    hours: [
      ["Monday – Friday", "9:00 AM – 5:00 PM"],
      ["Saturday – Sunday", "Closed"],
    ],
  },
]

export function Contact() {
  return (
    <section id="contact" tabIndex={-1} className="site-section bg-[#fffcf6]">
      <div className="site-container">
        <div className="section-intro">
          <h2 className="section-heading text-primary mb-4">
            Plan your visit
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to schedule your appointment or have questions about our services?
            We're here to help and would love to hear from you.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-8">
          <div className="min-w-0">
            <Card className="h-full min-w-0 rounded-2xl border-primary/10 shadow-sm">
              <CardHeader>
                <h3 className="text-lg font-semibold text-primary">Send us a Message</h3>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input className="min-h-11 border-[#738780]" id="firstName" autoComplete="given-name" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input className="min-h-11 border-[#738780]" id="lastName" autoComplete="family-name" placeholder="Doe" />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input className="min-h-11 border-[#738780]" id="email" type="email" autoComplete="email" placeholder="john@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input className="min-h-11 border-[#738780]" id="phone" type="tel" autoComplete="tel" placeholder="(555) 123-4567" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="service">Service Interested In</Label>
                  <Input className="min-h-11 border-[#738780]" id="service" placeholder="e.g., Dermatology consultation" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us how we can help you..."
                    className="min-h-[120px] border-[#738780]"
                  />
                </div>

                <Button size="lg" className="mt-auto min-h-12 w-full rounded-full">
                  Send Message
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-[1fr_auto]">
            <Card id="office-locations" className="min-w-0 scroll-mt-24 rounded-2xl border-primary/10 bg-[#e7f0e9]">
              <CardHeader>
                <h3 className="flex items-center gap-2 text-lg font-semibold text-primary">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                  <span>Visit Us</span>
                </h3>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="text-primary mb-2">Lake Nona Location</h4>
                  <p className="text-muted-foreground mb-2">
                    10920 Moss Park Rd #200<br />
                    Orlando, FL 32832
                  </p>
                  <a href="tel:4079929214" className="text-sm text-primary hover:underline">
                    (407) 992-9214
                  </a>
                </div>
                <div>
                  <h4 className="text-primary mb-2">Kissimmee Location</h4>
                  <p className="text-muted-foreground mb-2">
                    903 N Central Ave<br />
                    Kissimmee, FL 34741
                  </p>
                  <a href="tel:4079104710" className="text-sm text-primary hover:underline">
                    (407) 910-4710
                  </a>
                </div>

              </CardContent>
            </Card>

            <Card className="min-w-0 rounded-2xl border-primary/10 shadow-sm">
              <CardHeader>
                <h3 className="flex items-center gap-2 text-lg font-semibold text-primary">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  <span>Contact Info</span>
                </h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="size-4 shrink-0 text-muted-foreground" />
                  <div>
                    <div className="text-sm">
                      <a href="tel:4079929214" className="hover:underline">Lake Nona: (407) 992-9214</a>
                    </div>
                    <div className="text-sm">
                      <a href="tel:4079104710" className="hover:underline">Kissimmee: (407) 910-4710</a>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Mail className="size-4 shrink-0 text-muted-foreground" />
                  <a href="mailto:info@drmanliodermatology.com" className="min-w-0 text-sm wrap-anywhere hover:underline">info@drmanliodermatology.com</a>
                </div>


              </CardContent>
            </Card>

          </div>

          <section
            aria-labelledby="office-hours-heading"
            className="min-w-0 rounded-2xl bg-primary p-4 text-primary-foreground sm:p-6 lg:col-span-2 lg:p-8"
          >
            <h3 id="office-hours-heading" className="mb-4 flex items-center gap-2 text-xl font-semibold sm:mb-5">
              <Clock className="size-5" aria-hidden="true" />
              Office Hours
            </h3>
            <div className="grid items-stretch gap-3 sm:grid-cols-2 sm:gap-5">
              {officeHours.map(({ location, hours }) => (
                <div key={location} className="min-w-0 rounded-xl bg-[#fffcf6] p-3 text-primary sm:p-5">
                  <h4 className="mb-1 text-lg font-semibold">{location}</h4>
                  <dl className="divide-y divide-primary/10 text-sm">
                    {hours.map(([days, time]) => (
                      <div key={days} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-2 py-2.5">
                        <dt>{days}</dt>
                        <dd className="text-right tabular-nums text-muted-foreground">{time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}
