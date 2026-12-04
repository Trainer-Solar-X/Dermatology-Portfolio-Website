import { Button } from "./ui/button"
import { ArrowUpRight, Calendar, Phone, ChevronDown, MapPin } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu"
import heroImage from 'figma:asset/74eacab66071de8b03a46eab11f6ec8801693b96.png'

export function Hero() {
  return (
    <section className="site-section hero-section">
      <div className="site-container">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10 xl:gap-16">
          <div className="min-w-0 space-y-6 sm:space-y-8">
            <div className="space-y-4">
              <p className="section-label">Medical &amp; cosmetic dermatology</p>
              <h1 className="hero-heading text-primary">
                Expert care for <em>your skin.</em>
              </h1>
              <p className="max-w-[44ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
                Compassionate dermatology care for you and your family in Lake Nona and Kissimmee.
              </p>
            </div>

            <div className="flex flex-col flex-wrap gap-3 min-[420px]:flex-row">
              <Button asChild size="lg" className="min-h-12 rounded-full">
                <a href="#contact"><Calendar className="size-5" /> Schedule Appointment</a>
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="lg" className="min-h-12 rounded-full border-[#738780]">
                    <Phone className="w-5 h-5" />
                    <span>Call Us</span>
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  <DropdownMenuItem asChild>
                    <a href="tel:4079929214" className="flex items-center space-x-2 w-full">
                      <Phone className="w-4 h-4" />
                      <div>
                        <div className="font-medium">Lake Nona</div>
                        <div className="text-sm text-muted-foreground">(407) 992-9214</div>
                      </div>
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <a href="tel:4079104710" className="flex items-center space-x-2 w-full">
                      <Phone className="w-4 h-4" />
                      <div>
                        <div className="font-medium">Kissimmee</div>
                        <div className="text-sm text-muted-foreground">(407) 910-4710</div>
                      </div>
                    </a>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

          </div>

          <div className="hero-photo-frame">
            <img
              src={heroImage}
              alt=""
              className="hero-photo"
              width={7360}
              height={4912}
              fetchPriority="high"
            />
          </div>
        </div>

        <div className="hero-details">
          <div className="hero-stat">
            <strong>15+</strong>
            <span>Years of experience</span>
          </div>
          <div className="hero-stat">
            <strong>5,000+</strong>
            <span>Happy patients</span>
          </div>
          <a className="hero-locations" href="#office-locations">
            <MapPin className="size-5 shrink-0" aria-hidden="true" />
            <span>
              <strong>Find an office</strong>
              <span>Lake Nona &amp; Kissimmee</span>
            </span>
            <ArrowUpRight className="ml-auto size-5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
