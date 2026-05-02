import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import FacilityZone from "@/components/FacilityZone";
import type { ZoneData } from "@/components/FacilityZone";

export const metadata: Metadata = {
  title: "Our Facility — Precision Machining & Injection Moulding Shop",
  description:
    "Tour MS Falcon Tooling's Scarborough facility — 5 production zones with EDM machines, CNC machining centres, and 11 injection moulding presses ranging from 60 to 400 tons.",
};

const zones: ZoneData[] = [
  {
    id: "zone-a",
    title: "ZONE A — Warehouse & Materials",
    zoneImagePath: "/images/facility/Zone A.webp",
    intro:
      "The warehouse is where incoming raw materials, finished order skids, packaging materials, and inventory are managed and staged for production or outbound shipment.",
    sections: [],
  },
  {
    id: "zone-b",
    title: "ZONE B — Tooling Area",
    zoneImagePath: "/images/facility/Zone B.webp",
    intro:
      "Zone B is our precision tooling area, where moulds are designed, fabricated, repaired, and maintained. This zone houses our full complement of EDM, CNC, and manual machining equipment.",
    sections: [
      {
        title: "EDM — Electrical Discharge Machining",
        items: [
          {
            name: "Megatron Joemars AZ50",
            imagePath: "/images/facility/EDM 1.webp",
            description:
              "Sinker/Ram EDM machine that uses controlled electrical sparks to erode hardened metal with extreme precision. Used for creating complex mould cavities and intricate die geometries that cannot be achieved by conventional cutting.",
          },
          {
            name: "Pinnacle AX45",
            imagePath: "/images/facility/EDM 2.webp",
            description:
              "Sinker EDM with a modern enclosed design, used for high-precision cavity work in injection moulds and dies. The enclosed design helps maintain thermal stability for tighter tolerances.",
          },
          {
            name: "Charmilles Technologies Roboform 31",
            imagePath: "/images/facility/EDM 3.webp",
            description:
              "A Swiss-engineered Ram EDM known for its exceptionally fine surface finish and tight dimensional tolerances. Ideal for high-end mould cavity applications where surface quality is critical.",
          },
          {
            name: "Megatron Joemars AZ75",
            imagePath: "/images/facility/EDM 4.webp",
            description:
              "A larger-format sinker EDM with a bigger work tank for handling larger mould bases and deeper cavity work — extending our capacity for complex, full-scale tooling projects.",
          },
        ],
      },
      {
        title: "CNC Machining Centres",
        items: [
          {
            name: "Kitamura CNC Vertical Machining Centre",
            imagePath: "/images/facility/CNC 1.webp",
            description:
              "A 3-axis CNC vertical mill that automates machining operations via pre-programmed tool paths. Used for drilling, milling, and contouring mould components to precise specifications.",
          },
          {
            name: "Takumi CNC Vertical Machining Centre",
            imagePath: "/images/facility/CNC 2.webp",
            description:
              "A high-precision CNC vertical mill with automatic tool changer. Used for milling complex mould components and intricate parts that require consistent, repeatable accuracy.",
          },
        ],
      },
      {
        title: "Manual Mills",
        items: [
          {
            name: "First Brand Vertical Turret Mill (×2)",
            imagePath: "/images/facility/Manual Mill 1.webp",
            description:
              "Bridgeport-style manual knee mills equipped with digital read-out (DRO). Used for manual milling, drilling, and boring — ideal for one-off parts, quick setups, and skilled hand-fit work.",
          },
          {
            name: "Large Radial Arm Drill Press / Jig Borer",
            imagePath: "/images/facility/Manual Mill 2.webp",
            description:
              "Used for precise hole drilling and boring on large workpieces and mould bases. The radial arm provides access to a wide range of positions without repositioning the workpiece.",
          },
        ],
      },
      {
        title: "Surface Grinders",
        items: [
          {
            name: "FSG-618 (G3)",
            imagePath: "/images/facility/Surface Grinder 1.webp",
            description:
              "Manual surface grinder used to achieve flat, precise surfaces on hardened steel parts. Maintains tight dimensional tolerances critical to mould fit and function.",
          },
          {
            name: "FSG-618M (×2)",
            imagePath: "/images/facility/Surface Grinder 2.webp",
            description:
              "Upgraded versions of the FSG-618 with enhanced capabilities. Multiple units allow parallel grinding operations for higher throughput.",
          },
        ],
      },
      {
        title: "Measurement & Inspection",
        items: [
          {
            name: "Granite Surface Plate with Height Gauges",
            imagePath: "/images/facility/Surface plate gauges.webp",
            description:
              "A precision flat-reference granite surface plate used in conjunction with height gauges for dimensional inspection of machined parts. The granite datum ensures measurement results are unaffected by wear or thermal expansion.",
          },
        ],
      },
      {
        title: "Engine Lathe",
        items: [
          {
            name: "Forward Engine Lathe",
            imagePath: "/images/facility/Forward Engine Lathe.webp",
            description:
              "Manual metal lathe used for turning, facing, boring, and threading cylindrical parts. Essential for fabricating mould components, shafts, and fittings.",
          },
        ],
      },
      {
        title: "Band Saw",
        items: [
          {
            name: "Amada H-250SA Horizontal Band Saw",
            imagePath: "/images/facility/Band Saw 1.webp",
            description:
              "Semi-automatic horizontal band saw used to cut metal stock — bars, blocks, and billets — to rough length before machining. Precise cuts reduce material waste and setup time.",
          },
        ],
      },
    ],
  },
  {
    id: "zone-c",
    title: "ZONE C — Shipping & Utilities",
    zoneImagePath: "/images/facility/Zone C.webp",
    intro:
      "Zone C is the loading dock and shipping area where completed orders are staged, packaged, and dispatched to customers. This zone also houses critical support equipment for the entire facility.",
    sections: [
      {
        title: "Support Equipment",
        items: [
          {
            name: "Nelmor Granulator (Mould Re-Grinder)",
            imagePath: "/images/facility/Mold ReGrinder 1.webp",
            description:
              "Regrinding machine for processing plastic runners and sprues back into reusable material, reducing waste throughout the facility.",
          },
          {
            name: "Polymer Systems Granulator — Beside-the-Press Grinder",
            imagePath: "/images/facility/Mold ReGrinder 2.webp",
            description:
              "A beside-the-press plastic granulator. Continuously grinds runners and rejected parts right next to the injection moulding machine for immediate regrind recycling.",
          },
          {
            name: "Central Cooling System",
            imagePath: "/images/facility/Cooler.webp",
            description:
              "A large industrial chiller that circulates coolant to all injection moulding and tooling machines throughout the facility, maintaining optimal operating temperatures.",
          },
        ],
      },
    ],
  },
  {
    id: "zone-d",
    title: "ZONE D — Injection Moulding (Part 1)",
    zoneImagePath: "/images/facility/Zone D.webp",
    intro:
      "Zone D houses our primary injection moulding machines, ranging from compact tonnage units for small components to high-tonnage machines for larger structural parts.",
    sections: [
      {
        title: "Injection Moulding Machines",
        items: [
          {
            name: "Engel 60TL — 60 Tons",
            imagePath: "/images/facility/Machine 1.webp",
            description:
              "Standard injection moulding press. A reliable workhorse for small-to-medium components requiring consistent cycle performance.",
          },
          {
            name: "Engel 60TL — 60 Tons (Duplicate Unit)",
            imagePath: "/images/facility/Machine 2.webp",
            description:
              "Identical second unit enabling parallel production runs on the same mould design — increasing throughput for time-sensitive orders.",
          },
          {
            name: "NEX360III Nissei — 400 Tons",
            imagePath: "/images/facility/Machine 3.webp",
            description:
              "High-tonnage, high-precision Nissei press for large structural parts requiring significant clamping force and tight dimensional control.",
          },
          {
            name: "FN5000 Nissei P — 240 Tons",
            imagePath: "/images/facility/Machine 4.webp",
            description:
              "Mid-range Nissei press for medium-volume production. Reliable output with consistent part quality across extended production runs.",
          },
          {
            name: "Milacron-Fanuc Roboshot-S150iA — 150 Tons",
            imagePath: "/images/facility/Machine 5.webp",
            description:
              "All-electric precision press with Fanuc servo control. Delivers exceptional repeatability and energy efficiency — ideal for high-precision, tight-tolerance parts.",
          },
          {
            name: "Kawaguchi 90 Ton",
            imagePath: "/images/facility/Machine 6.webp",
            description:
              "Reliable mid-size press for a broad range of moulding applications across consumer products and industrial components.",
          },
          {
            name: "Krauss Maffei AX 180-750 — 200 Tons",
            imagePath: "/images/facility/Machine 7.webp",
            description:
              "European-engineered high-performance press. Designed for demanding applications requiring tight tolerances and consistent cycle times.",
          },
        ],
      },
      {
        title: "Support Equipment",
        items: [
          {
            name: "Cumberland Granulator — Plastic Grinder",
            imagePath: "/images/facility/Mold ReGrinder 3.webp",
            description:
              "Heavy-duty plastic granulator. Shreds and grinds rejected parts, sprues, and runners back into small reusable regrind granules — reducing material waste.",
          },
          {
            name: "Advantage Engineering 'Sentra' VE Series Mould Temperature Controller",
            imagePath: "/images/facility/Mold Control.webp",
            description:
              "Water-based mould temperature controller. Circulates heated water through the mould's cooling/heating channels to precisely maintain mould temperature during injection moulding.",
          },
        ],
      },
    ],
  },
  {
    id: "zone-e",
    title: "ZONE E — Injection Moulding (Part 2)",
    zoneImagePath: "/images/facility/Zone E.webp",
    intro:
      "Zone E extends our moulding capacity with additional machines covering a range of tonnages to accommodate diverse client requirements.",
    sections: [
      {
        title: "Injection Moulding Machines",
        items: [
          {
            name: "Engel 250TL — 250 Tons",
            imagePath: "/images/facility/Machine 8.webp",
            description:
              "Large-format Engel press for high-tonnage applications and large-surface-area plastic parts.",
          },
          {
            name: "Engel 100TL — 100 Tons",
            imagePath: "/images/facility/Machine 9.webp",
            description:
              "Mid-size Engel press suitable for a wide range of mid-volume moulding applications with reliable cycle consistency.",
          },
          {
            name: "TiA110S Shibaura Machine — 110 Tons",
            imagePath: "/images/facility/Machine 10.webp",
            description:
              "Japanese-engineered all-electric press offering high precision and consistent cycle performance across diverse plastic materials.",
          },
          {
            name: "FN4000 Nissei P — 240 Tons",
            imagePath: "/images/facility/Machine 11.webp",
            description:
              "High-precision Nissei press for demanding production requirements. Delivers tight tolerances and repeatable quality across high-volume runs.",
          },
        ],
      },
      {
        title: "Support Equipment",
        items: [
          {
            name: "MPI Hot Runner Temperature Controller",
            imagePath: "/images/facility/MPI Runner.webp",
            description:
              "Multi-zone hot runner controller. Manages the temperature of individual heating zones inside an injection mould's hot runner system — keeping plastic molten in the runner channels so there's no waste sprue.",
          },
          {
            name: "Acetronic 'Thermo-Cline' Mould Temperature Controller",
            imagePath: "/images/facility/Thermo control.webp",
            description:
              "Water-based mould temperature controller. Circulates heated or cooled water through the mould to precisely regulate mould surface temperature during injection moulding — critical for part quality, cycle time, and preventing warping.",
          },
          {
            name: "Dri-Air Industries Plastic Resin Dryer",
            imagePath: "/images/facility/Dryer.webp",
            description:
              "Desiccant hopper dryer. Removes moisture from plastic pellets and resin before they are fed into the injection moulding machine. Wet resin causes defects like splay, bubbles, and weak parts.",
          },
        ],
      },
    ],
  },
];

export default function FacilityPage() {
  return (
    <>
      {/* ─── Page hero ─── */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/facility/Zone D.webp"
            alt="MS Falcon Tooling injection moulding facility"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-msf-black/92 via-msf-black/70 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-msf-red font-semibold text-sm uppercase tracking-[0.2em] mb-3">
            Our Production Floor
          </p>
          <h1 className="font-display text-5xl sm:text-6xl text-msf-white leading-none tracking-wide mb-6">
            OUR FACILITY
          </h1>
          <p className="text-msf-light text-lg max-w-xl leading-relaxed">
            Our Scarborough facility spans two main production areas — Tooling
            and Moulding — each equipped with modern, well-maintained machinery
            operated by experienced technicians. The shop is organised into
            clearly defined zones to ensure efficient workflow and quality
            control at every stage.
          </p>
        </div>
      </section>

      {/* ─── Zone overview stats ─── */}
      <section className="py-12 bg-msf-red">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { stat: "5",    label: "Production Zones"              },
              { stat: "4",    label: "EDM Machines"                  },
              { stat: "2",    label: "CNC Machining Centres"         },
              { stat: "11",   label: "Injection Moulding Machines"   },
            ].map(({ stat, label }) => (
              <div key={label}>
                <div className="font-display text-5xl text-white">{stat}</div>
                <div className="text-white/80 text-sm mt-1 leading-tight">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Zone accordions ─── */}
      <section className="py-20 lg:py-28 bg-msf-dark">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="text-msf-red font-semibold text-sm uppercase tracking-[0.2em] mb-3">
                Shop Floor Tour
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-msf-white tracking-wide red-rule-center">
                PRODUCTION ZONES
              </h2>
              <p className="text-msf-grey mt-5 max-w-xl mx-auto text-sm leading-relaxed">
                Click any zone to expand and explore the equipment, machinery
                descriptions, and photos.
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-4">
            {zones.map((zone, i) => (
              <ScrollReveal key={zone.id} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <FacilityZone zone={zone} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Shipment / operations photo strip ─── */}
      <section className="py-16 bg-msf-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-display text-3xl text-msf-white tracking-wide mb-8 red-rule">
              OPERATIONS
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ScrollReveal delay={1}>
              <div className="relative rounded-xl overflow-hidden" style={{ height: 300 }}>
                <Image
                  src="/images/facility/Shipment.webp"
                  alt="Completed order shipping area"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-msf-black/80 to-transparent p-4">
                  <p className="text-white text-sm font-medium">Order Staging & Dispatch</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={2}>
              <div className="relative rounded-xl overflow-hidden" style={{ height: 300 }}>
                <Image
                  src="/images/facility/Production.webp"
                  alt="Production schedule board"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-msf-black/80 to-transparent p-4">
                  <p className="text-white text-sm font-medium">Active Production Schedule</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-16 bg-msf-red">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl text-white tracking-wide mb-4">
            INTERESTED IN A FACILITY TOUR?
          </h2>
          <p className="text-white/80 mb-8 leading-relaxed">
            We welcome prospective clients to visit our facility and speak
            directly with our team about your project requirements.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-msf-red font-semibold rounded hover:bg-msf-light transition-colors"
          >
            Book a Visit
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
          </Link>
        </div>
      </section>
    </>
  );
}
