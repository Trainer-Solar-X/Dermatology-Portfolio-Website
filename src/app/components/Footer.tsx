import { MapPin, Mail, ChevronDown } from "lucide-react"
import type { SVGProps } from "react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible"
import { useState } from "react"
import logoImage from 'figma:asset/d5de14086af226ebe043ac0073e67f5647a4092f.png'

function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 21v-8h2.75l.41-3H13.5V8.08c0-.87.24-1.46 1.58-1.46h1.69V3.94a22.7 22.7 0 0 0-2.46-.13c-2.43 0-4.1 1.49-4.1 4.22V10H7.46v3h2.75v8h3.29Z" />
    </svg>
  )
}

export function Footer() {
  const [servicesOpen, setServicesOpen] = useState(false)
  const [linksOpen, setLinksOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="site-container py-9 sm:py-12">
        {/* Mobile Layout with Collapsible Sections */}
        <div className="block sm:hidden">
          {/* Logo Section - Always Visible */}
          <div className="space-y-4 mb-8">
            <div className="flex items-center">
              <img
                src={logoImage}
                alt="Dr. Manlio Dermatology Logo"
                className="h-auto w-44 object-contain brightness-0 invert"
              />
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Providing comprehensive dermatology services with expert care
              for over 15 years. Your skin health is our priority.
            </p>
          </div>

          {/* Services Collapsible */}
          <Collapsible open={servicesOpen} onOpenChange={setServicesOpen}>
            <div className="border-b border-primary-foreground/20">
              <CollapsibleTrigger className="group flex min-h-12 w-full items-center justify-between gap-4">
                <span className="text-left font-semibold">Services</span>
                <div className="text-[#afe3de] transition-transform duration-200 group-data-[state=open]:rotate-180">
                  <ChevronDown className="size-5" />
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent className="pb-4">
                <ul className="space-y-3 text-sm">
                  <li><a href="#services" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Cosmotology</a></li>
                  <li><a href="#services" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Dysport</a></li>
                  <li><a href="#services" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Restylane</a></li>
                  <li><a href="#services" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Body Contouring</a></li>
                  <li><a href="#services" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Dermatology Consultation</a></li>
                </ul>
              </CollapsibleContent>
            </div>
          </Collapsible>

          {/* Quick Links Collapsible */}
          <Collapsible open={linksOpen} onOpenChange={setLinksOpen}>
            <div className="border-b border-primary-foreground/20">
              <CollapsibleTrigger className="group flex min-h-12 w-full items-center justify-between gap-4">
                <span className="text-left font-semibold">Quick Links</span>
                <div className="text-[#afe3de] transition-transform duration-200 group-data-[state=open]:rotate-180">
                  <ChevronDown className="size-5" />
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent className="pb-4">
                <ul className="space-y-3 text-sm">
                  <li><a href="#about" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">About Us</a></li>
                  <li><a href="#contact" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Contact</a></li>
                </ul>
              </CollapsibleContent>
            </div>
          </Collapsible>

          {/* Contact Info Collapsible */}
          <Collapsible open={contactOpen} onOpenChange={setContactOpen}>
            <div>
              <CollapsibleTrigger className="group flex min-h-12 w-full items-center justify-between gap-4">
                <span className="text-left font-semibold">Contact Info</span>
                <div className="text-[#afe3de] transition-transform duration-200 group-data-[state=open]:rotate-180">
                  <ChevronDown className="size-5" />
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent className="pb-4">
                <div className="space-y-4 text-sm">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <MapPin className="size-4 shrink-0 text-primary-foreground/60" />
                      <span className="text-primary-foreground font-medium">Lake Nona Office</span>
                    </div>
                    <div className="ml-6 text-primary-foreground/80 mb-2">
                      <a href="tel:4079929214" className="hover:text-primary-foreground transition-colors">
                        (407) 992-9214
                      </a>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <MapPin className="size-4 shrink-0 text-primary-foreground/60" />
                      <span className="text-primary-foreground font-medium">Kissimmee Office</span>
                    </div>
                    <div className="ml-6 text-primary-foreground/80 mb-2">
                      <a href="tel:4079104710" className="hover:text-primary-foreground transition-colors">
                        (407) 910-4710
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Mail className="size-4 shrink-0 text-primary-foreground/60" />
                    <a href="mailto:info@drmanliodermatology.com" className="min-w-0 wrap-anywhere text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                      info@drmanliodermatology.com
                    </a>
                  </div>

                  <div className="flex items-center space-x-2">
                    <FacebookIcon className="size-4 shrink-0 text-primary-foreground/60" />
                    <a href="https://www.facebook.com/ManlioDermatology/" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                      Follow us on Facebook
                    </a>
                  </div>
                </div>
              </CollapsibleContent>
            </div>
          </Collapsible>
        </div>

        {/* Desktop Layout - Original Grid */}
        <div className="hidden gap-8 sm:grid sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_.75fr_1.25fr]">
          <div className="space-y-4">
            <div className="flex items-center">
              <img
                src={logoImage}
                alt="Dr. Manlio Dermatology Logo"
                className="h-auto w-44 object-contain brightness-0 invert"
              />
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Providing comprehensive dermatology services with expert care
              for over 15 years. Your skin health is our priority.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-base font-semibold">Services</h2>
            <ul className="space-y-2 text-sm">
              <li><a href="#services" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Cosmotology</a></li>
              <li><a href="#services" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Dysport</a></li>
              <li><a href="#services" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Restylane</a></li>
              <li><a href="#services" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Body Contouring</a></li>
              <li><a href="#services" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Dermatology Consultation</a></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-base font-semibold">Quick Links</h2>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">About Us</a></li>
              <li><a href="#contact" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-base font-semibold">Contact Info</h2>
            <div className="space-y-4 text-sm">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <MapPin className="size-4 shrink-0 text-primary-foreground/60" />
                  <span className="text-primary-foreground font-medium">Lake Nona Office</span>
                </div>
                <div className="ml-6 text-primary-foreground/80 mb-2">
                  <a href="tel:4079929214" className="hover:text-primary-foreground transition-colors">
                    (407) 992-9214
                  </a>
                </div>
              </div>

              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <MapPin className="size-4 shrink-0 text-primary-foreground/60" />
                  <span className="text-primary-foreground font-medium">Kissimmee Office</span>
                </div>
                <div className="ml-6 text-primary-foreground/80 mb-2">
                  <a href="tel:4079104710" className="hover:text-primary-foreground transition-colors">
                    (407) 910-4710
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Mail className="size-4 shrink-0 text-primary-foreground/60" />
                <a href="mailto:info@drmanliodermatology.com" className="min-w-0 wrap-anywhere text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  info@drmanliodermatology.com
                </a>
              </div>

              <div className="flex items-center space-x-2">
                <FacebookIcon className="size-4 shrink-0 text-primary-foreground/60" />
                <a href="https://www.facebook.com/ManlioDermatology/" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Follow us on Facebook
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-7 border-t border-primary-foreground/20 pt-6 text-center sm:mt-10">
          <p className="text-sm text-primary-foreground/60">
            © 2025 Dr. Manlio Dermatology. All rights reserved. Licensed Medical Practice.
          </p>
        </div>
      </div>
    </footer>
  )
}
