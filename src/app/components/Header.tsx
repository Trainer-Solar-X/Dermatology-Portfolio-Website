import { Button } from "./ui/button"
import { Phone, Calendar, ChevronDown, Menu } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "./ui/sheet"
import { VisuallyHidden } from "./ui/visually-hidden"
import { useRef, useState } from "react"
import logoImage from 'figma:asset/d5de14086af226ebe043ac0073e67f5647a4092f.png'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const destination = useRef<string | null>(null)

  const navigateFromMenu = (id: string) => {
    destination.current = id
    setIsOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-primary/10 bg-[#fffdf8]/95 backdrop-blur">
      <div className="site-container">
        <div className="flex min-h-16 items-center lg:min-h-20">
          {/* Mobile Layout */}
          <div className="grid w-full grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center gap-2 lg:hidden">
            {/* Hamburger Menu - Left Side */}
            <div>
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="size-11" aria-label="Open navigation">
                    <Menu className="w-5 h-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="left"
                  className="w-[min(22rem,90vw)] overflow-y-auto p-0 [&>button:last-child]:right-2 [&>button:last-child]:top-2 [&>button:last-child]:grid [&>button:last-child]:size-11 [&>button:last-child]:place-items-center"
                  onCloseAutoFocus={(event) => {
                    if (!destination.current) return
                    event.preventDefault()
                    document.getElementById(destination.current)?.focus({ preventScroll: true })
                    destination.current = null
                  }}
                >
                  <VisuallyHidden>
                    <SheetTitle>Navigation Menu</SheetTitle>
                    <SheetDescription>
                      Access navigation links and contact information for Dr. Manlio Dermatology
                    </SheetDescription>
                  </VisuallyHidden>
                  <div className="flex flex-col">
                    <div className="flex items-center justify-between border-b py-5 pl-5 pr-14">
                      <img
                        src={logoImage}
                        alt="Dr. Manlio Dermatology"
                        className="h-auto w-40 object-contain"
                      />
                    </div>
                    <nav aria-label="Main navigation" className="flex flex-col gap-2 p-5">
                      <a
                        href="#services"
                        className="flex min-h-11 items-center rounded-lg px-3 text-lg text-primary hover:bg-secondary"
                        onClick={() => navigateFromMenu("services")}
                      >
                        Services
                      </a>
                      <a
                        href="#about"
                        className="flex min-h-11 items-center rounded-lg px-3 text-lg text-primary hover:bg-secondary"
                        onClick={() => navigateFromMenu("about")}
                      >
                        About
                      </a>
                      <a
                        href="#contact"
                        className="flex min-h-11 items-center rounded-lg px-3 text-lg text-primary hover:bg-secondary"
                        onClick={() => navigateFromMenu("contact")}
                      >
                        Contact
                      </a>

                      {/* Phone Numbers in Mobile Menu */}
                      <div className="mt-4 space-y-4 border-t pt-5">
                        <div className="text-lg font-medium text-primary">Call Us</div>
                        <a href="tel:4079929214" className="flex items-center space-x-3 text-foreground hover:text-primary transition-colors">
                          <Phone className="w-4 h-4" />
                          <div>
                            <div className="font-medium">Lake Nona</div>
                            <div className="text-sm text-muted-foreground">(407) 992-9214</div>
                          </div>
                        </a>
                        <a href="tel:4079104710" className="flex items-center space-x-3 text-foreground hover:text-primary transition-colors">
                          <Phone className="w-4 h-4" />
                          <div>
                            <div className="font-medium">Kissimmee</div>
                            <div className="text-sm text-muted-foreground">(407) 910-4710</div>
                          </div>
                        </a>
                      </div>
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {/* Centered Logo */}
            <img
              src={logoImage}
              alt="Dr. Manlio Dermatology"
              className="mx-auto h-auto w-44 object-contain"
            />
            <Button asChild variant="ghost" size="icon" className="size-11">
              <a href="#contact" aria-label="Schedule an appointment"><Calendar className="size-5" /></a>
            </Button>
          </div>

          {/* Desktop Layout */}
          <div className="hidden w-full items-center justify-between gap-6 lg:flex">
            <div className="flex items-center">
              <img
                src={logoImage}
                alt="Dr. Manlio Dermatology"
                className="h-auto w-44 object-contain"
              />
            </div>

            <nav aria-label="Main navigation" className="flex items-center gap-6 xl:gap-9">
              <a href="#services" className="inline-flex min-h-11 items-center text-foreground hover:underline">Services</a>
              <a href="#about" className="inline-flex min-h-11 items-center text-foreground hover:underline">About</a>
              <a href="#contact" className="inline-flex min-h-11 items-center text-foreground hover:underline">Contact</a>
            </nav>

            <div className="flex items-center space-x-3">
              <DropdownMenu>
                <DropdownMenuTrigger className="flex min-h-11 items-center gap-2 px-2 text-sm font-medium text-primary">
                  <Phone className="w-4 h-4" />
                  <span>Call Us</span>
                  <ChevronDown className="w-3 h-3" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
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
              <Button asChild className="min-h-11 rounded-full px-5 shadow-sm">
                <a href="#contact"><Calendar className="size-4" /> Schedule Appointment</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
