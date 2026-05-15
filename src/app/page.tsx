import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
  SheetHeader,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Mail, MapPin, Menu, Phone, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased text-foreground">
      {/* Top Navigation Bar */}

      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-12">
          <div className="font-extrabold text-2xl tracking-tight text-primary">
            SPDD INFRA
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 text-sm font-semibold text-muted-foreground">
            <a href="#home" className="hover:text-primary transition-colors">
              Home
            </a>
            <a
              href="#divisions"
              className="hover:text-primary transition-colors"
            >
              Divisions
            </a>
            <a
              href="#infrastructure"
              className="hover:text-primary transition-colors"
            >
              Infrastructure
            </a>
            <a href="#vision" className="hover:text-primary transition-colors">
              About
            </a>
            <a href="#contact" className="hover:text-primary transition-colors">
              Contact
            </a>
          </nav>

          {/* Mobile Nav (Hamburger Menu) */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger className="inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-accent hover:text-accent-foreground -mr-2 transition-colors">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle className="text-left font-bold text-xl mb-2 text-primary">
                    SPDD INFRA
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-6 text-lg font-medium mt-2 pl-8">
                  <a href="#home" className="hover:text-primary">
                    Home
                  </a>
                  <a href="#divisions" className="hover:text-primary">
                    Divisions
                  </a>
                  <a href="#infrastructure" className="hover:text-primary">
                    Infrastructure
                  </a>
                  <a href="#vision" className="hover:text-primary">
                    About Us
                  </a>
                  <a href="#contact" className="hover:text-primary">
                    Contact Us
                  </a>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* HERO SECTION */}
        <section
          id="home"
          className="py-24 md:py-32 flex flex-col items-center text-center space-y-6"
        >
          <Badge
            variant="outline"
            className="mb-4 border-primary text-primary px-4 py-1 text-sm"
          >
            Established 2016
          </Badge>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight max-w-4xl text-foreground">
            Precision Machine Tools & <br className="hidden md:block" /> Custom
            Manufacturing
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Delivering high-quality Special Purpose Machines, machine tool
            accessories, and precision ground components to the global market.
          </p>
        </section>

        {/* DIVISIONS SECTION */}
        <section id="divisions" className="py-20 scroll-mt-20">
          <div className="mb-12 border-l-4 border-primary pl-6">
            <h2 className="text-3xl font-bold tracking-tight mb-2">
              Our Core Divisions
            </h2>
            <p className="text-muted-foreground max-w-3xl">
              We specialize in machine building, special purpose machines, and
              precision component manufacturing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Division Cards with Hover Animations */}
            {[
              {
                title: "Vertical Milling & Boring Machines",
                desc: "Precision Bed Type Vertical Milling, Boring cum Drilling Machines.",
                img: "/machine1.webp",
                items: [
                  "Fixed Head All Geared",
                  "Swiveling Head All Geared",
                  "Belt Driven Configurations",
                ],
              },
              {
                title: "Special Purpose Machines (SPM)",
                desc: "Custom developed and manufactured machines for specific industrial applications.",
                img: "/machine2.webp",
                items: [
                  "Centering & Facing Machines",
                  "Multi Spindle Drilling",
                  "Double End Boring Machines",
                ],
              },
              {
                title: "Machine Tool Accessories",
                desc: "High-precision accessories for comprehensive machining setups.",
                img: "/part1.webp",
                items: [
                  'Rotary Indexing Tables (3" to 10")',
                  "Precision Ground Angle Plates",
                  "Tool Makers Vices",
                ],
              },
              {
                title: "Precision Machined Components",
                desc: "Supplying precision spares to reputed companies across diverse industries.",
                img: "/part2.webp",
                items: [
                  "Precision Spur & Helical Gears",
                  "Worms and Worm Wheels",
                  "Shafts & Couplings",
                ],
              },
            ].map((div, i) => (
              <Card
                key={i}
                className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="relative h-64 w-full bg-muted overflow-hidden group">
                  <Image
                    src={div.img}
                    alt={div.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <CardTitle>{div.title}</CardTitle>
                  <CardDescription>{div.desc}</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  <ul className="list-disc pl-5 space-y-1">
                    {div.items.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* INFRASTRUCTURE SECTION */}
        <section id="infrastructure" className="py-20 scroll-mt-20 border-t">
          <div className="mb-12 border-l-4 border-primary pl-6">
            <h2 className="text-3xl font-bold tracking-tight mb-2">
              Infrastructure & Quality
            </h2>
            <p className="text-muted-foreground max-w-3xl">
              A sophisticated machine shop equipped with high-end machinery and
              precision measuring instruments.
            </p>
          </div>

          <Tabs defaultValue="machineshop" className="w-full">
            <TabsList className="grid w-full md:w-[600px] grid-cols-2 h-auto gap-4 bg-transparent p-0">
              {/* Highly visible, button-like tabs */}
              <TabsTrigger
                value="machineshop"
                className="py-3 px-4 border-2 border-muted hover:border-primary/50 data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-base shadow-sm transition-all"
              >
                Machine Shop
              </TabsTrigger>
              <TabsTrigger
                value="quality"
                className="py-3 px-4 border-2 border-muted hover:border-primary/50 data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-base shadow-sm transition-all"
              >
                Quality Control
              </TabsTrigger>
            </TabsList>

            <TabsContent
              value="machineshop"
              className="mt-8 border-2 rounded-xl p-6 md:p-8 bg-card shadow-sm"
            >
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 text-sm md:text-base font-medium">
                <li>• Pinacho CNC Turning Center (Dia, 275x 1500mm)</li>
                <li>• Schneider Hydraulic Surface Grinder (1600x 750mm)</li>
                <li>• Lorenz & Fellows Gear Shaping machines</li>
                <li>• Sond Gear Hobbing machine</li>
                <li>• WMW Cylindrical Grinder (Dia 220x 1000mm)</li>
                <li>• Samson Surface Grinder (9"x24")</li>
                <li>• HMT, Wells Index Vertical/Horizontal Milling</li>
                <li>• HMT and Imported Center Lathes</li>
              </ul>
            </TabsContent>

            <TabsContent
              value="quality"
              className="mt-8 border-2 rounded-xl p-6 md:p-8 bg-card shadow-sm"
            >
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 text-sm md:text-base font-medium">
                <li>• Mitutoyo Micrometers (Range: 0~500mm)</li>
                <li>• Dial Bore Gauges (Range: 10~350mm)</li>
                <li>• Vernier Calipers (Range: 0~1000mm)</li>
                <li>• Slip Gauges Set (Tool Room Grade)</li>
                <li>• Precision Granite Surface Plate (1200x900x200mm)</li>
                <li>• Cast Iron Surface Plates and Straight Edges</li>
                <li>• Precision Height Gauges (Up to 600mm)</li>
              </ul>
            </TabsContent>
          </Tabs>
        </section>

        {/* VISION SECTION */}
        <section id="vision" className="py-20 scroll-mt-20 border-t">
          <div className="bg-primary/5 border border-primary/20 rounded-3xl p-8 md:p-16 text-center max-w-4xl mx-auto shadow-inner">
            <h2 className="text-3xl font-bold tracking-tight mb-6">
              Company Vision
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              To grow with our employees and vendors, and carve a niche in the
              Domestic & International Market by supplying Quality Compliant
              Machines and Spares. We strive hard to continuously improve our
              infrastructure—the hallmark of our company since its inception.
            </p>
            <p className="text-lg font-semibold text-foreground">
              We sincerely wish to achieve the highest degree of Customer
              satisfaction by virtue of supplying Precision components and
              through On-time deliveries.
            </p>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-20 scroll-mt-20 border-t mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Left Column: Heading */}
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-4 border-l-4 border-primary pl-4">
                Get in Touch
              </h2>
              <p className="text-muted-foreground text-lg max-w-sm">
                Reach out to us for inquiries, quotes, or to discuss your custom
                manufacturing needs. We are ready to assist you.
              </p>
            </div>

            {/* Right Column: Contact Details (No Card) */}
            <div className="space-y-8">
              <div className="flex items-center gap-5">
                <div className="bg-primary/10 p-3 rounded-full shrink-0">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Contact Person</h3>
                  <p className="text-muted-foreground text-base">S.P. Singh</p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="bg-primary/10 p-3 rounded-full shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Location</h3>
                  <p className="text-muted-foreground text-base">
                    130, Sector 71
                    <br />
                    Mohali, Punjab
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="bg-primary/10 p-3 rounded-full shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Phone</h3>
                  <p className="text-muted-foreground text-base hover:text-primary transition-colors">
                    <a href="tel:09646031286">09646031286</a>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="bg-primary/10 p-3 rounded-full shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Email</h3>
                  <p className="text-muted-foreground text-base hover:text-primary transition-colors">
                    <a href="mailto:surinder@spdindustries.org">
                      surinder@spdindustries.org
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-8 bg-muted/50 text-center text-sm text-muted-foreground">
        <p>
          © {new Date().getFullYear()} SPDD INFRA PVT LTD. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
