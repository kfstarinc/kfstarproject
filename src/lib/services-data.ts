import type { ServiceDetail } from "./types";

export const SERVICES_DATA: ServiceDetail[] = [
  {
    slug: "new-construction",
    title: "New Custom Home Construction",
    shortTitle: "New Construction",
    pillar: "Construction",
    badge: "Ground-Up Architecture & Build",
    heroImage:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
    tagline:
      "Turnkey ground-up single-family and multi-family custom homes across Elmont, Nassau, Suffolk & Queens.",
    overview:
      "K&F STAR INC delivers complete ground-up custom home construction—handling site demolition, excavation, poured concrete foundations, architectural plans, municipal DOB/Town permits, structural framing, MEP engineering, luxury interior finishes, and final Certificate of Occupancy.",
    estimatedTimeline: "8 – 12 Months (Lot Prep to CO)",
    startingScope: "2,200 – 5,000+ Sq. Ft. Custom Residences",
    scopeOfWork: [
      {
        title: "Feasibility, Survey & Architectural Engineering",
        description:
          "Lot zoning review, FAR & setback calculations, stamped architectural drawings, structural steel plans, and full permit expediting across Town of Hempstead, North Hempstead, Oyster Bay, and NYC DOB.",
      },
      {
        title: "Sitework, Excavation & Poured Foundations",
        description:
          "Utility disconnects, demolition of existing structures, precision excavation, 9-foot poured reinforced concrete foundation walls, waterproofing membranes, and perimeter French drains.",
      },
      {
        title: "Structural Framing & Building Envelope",
        description:
          "Kiln-dried framing lumber, engineered I-joists, steel ridge & LVL beams, Zip System/Tyvek weather barriers, and architectural roofing systems.",
      },
      {
        title: "MEP Systems & High-Efficiency Insulation",
        description:
          "200A–400A electrical service, recessed LED packages, PEX manifold plumbing, multi-zone high-SEER HVAC, and closed-cell spray foam thermal envelopes.",
      },
      {
        title: "Custom Millwork, Kitchens & Exterior Masonry",
        description:
          "Hardwood flooring, custom trim & wainscoting, stone/stucco/Hardie facades, gourmet quartz kitchens, spa baths, and paved driveways.",
      },
    ],
    materialStandards: [
      "9-ft poured 4,000 PSI concrete foundation walls with egress window wells",
      "James Hardie fiber-cement siding, brick, cultured stone, or acrylic stucco systems",
      "Marvin / Andersen Energy Star architectural series windows",
      "5-inch white oak engineered hardwood & porcelain slab wet-area tiling",
      "2-zone central air conditioning + high-efficiency hydronic/forced-air heating",
      "10-Year Structural Craftsmanship Warranty & complete municipal CO sign-off",
    ],
    permitAndZoningNotes: [
      "Full handling of Town of Hempstead, Nassau/Suffolk Village, and NYC Department of Buildings filings.",
      "Includes variance/BZA hearing coordination if lot coverage or height adjustments are needed.",
      "Seamless utility coordination with PSEG Long Island, National Grid, and local water authorities.",
    ],
    faqs: [
      {
        question: "Can K&F STAR INC help me find a tear-down lot or buildable land first?",
        answer:
          "Yes! Because we are both a licensed Real Estate brokerage/investment team and a custom home builder, we actively source off-market lots and tear-downs in Elmont, Valley Stream, Garden City, Franklin Square, and Queens—evaluating build costs before you make an offer.",
      },
      {
        question: "Do you handle architectural drawings and building permits?",
        answer:
          "Completely. We coordinate licensed New York architects, structural engineers, surveyors, and municipal expediters under one roof so you have a single point of accountability.",
      },
      {
        question: "How are payments structured during a new construction build?",
        answer:
          "Payments follow transparent, milestone-based construction draws tied to verified inspections (Foundation, Framing, Rough MEP, Drywall, Finishes, and Final Certificate of Occupancy).",
      },
    ],
  },
  {
    slug: "extensions-dormers",
    title: "Home Extensions & Second-Story Dormers",
    shortTitle: "Extensions & Dormers",
    pillar: "Construction",
    badge: "Expand Space & Equity",
    heroImage:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80",
    tagline:
      "Convert cramped Capes and Ranches into spacious two-story Colonials or add seamless rear and side extensions.",
    overview:
      "Stay in the Long Island neighborhood and school district you love while doubling your home's square footage. K&F STAR INC specializes in second-story dormers, cape-to-colonial conversions, rear kitchen/family room extensions, and legal in-law suite additions.",
    estimatedTimeline: "3.5 – 6 Months",
    startingScope: "400 – 1,800+ Sq. Ft. Added Living Area",
    scopeOfWork: [
      {
        title: "Structural Load Analysis & Framing",
        description:
          "Inspect existing footings and framing, install sistered floor joists and recessed steel flitch/I-beams to support new second-story loads safely.",
      },
      {
        title: "Full Second-Story Dormers & Roofline Redesign",
        description:
          "Weather-tight roof tear-off, full shed or gable dormers, new architectural trusses/rafters, ridge vents, and matching or upgraded exterior siding.",
      },
      {
        title: "Rear & Side Foundation Extensions",
        description:
          "Sonotube piers or full concrete block/poured extensions tied seamlessly into existing living areas for expanded chef's kitchens and great rooms.",
      },
      {
        title: "Staircase Relocation & HVAC Expansion",
        description:
          "Custom oak staircases, dedicated second-floor HVAC air handlers, and upgraded electrical sub-panels.",
      },
    ],
    materialStandards: [
      "Engineered LVL & structural steel beams for flush, column-free ceilings",
      "Weather-guarded tarping and rapid roof dry-in protocols for occupied homes",
      "GAF Timberline HDZ 30-year architectural shingles & seamless aluminum gutters",
      "Seamless exterior siding/brick matching or full-home facade refresh",
    ],
    permitAndZoningNotes: [
      "Side-yard, rear-yard, and FAR zoning compliance verified prior to design.",
      "Includes plumbing, electrical, and framing municipal inspections through Certificate of Completion.",
    ],
    faqs: [
      {
        question: "Can we stay in our home during a second-story dormer or rear extension?",
        answer:
          "For rear extensions, families frequently remain on-site behind dust-sealed zipper walls. For full second-story dormers, we discuss a brief 4–6 week relocation window during roof removal and weatherproofing for your safety and comfort.",
      },
      {
        question: "How much value does a Cape-to-Colonial dormer add in Long Island?",
        answer:
          "In markets like Elmont, Valley Stream, and Franklin Square, adding a primary suite and 2–3 bedrooms upstairs routinely yields one of the highest equity returns of any residential improvement.",
      },
    ],
  },
  {
    slug: "gut-renovations",
    title: "Full Gut Renovations & Home Remodeling",
    shortTitle: "Gut Renovations",
    pillar: "Construction",
    badge: "Complete Whole-Home Transformation",
    heroImage:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
    tagline:
      "Strip dated interiors down to the studs and rebuild with open-concept flow, modern mechanicals, and luxury finishes.",
    overview:
      "Ideal for homeowners updating older Long Island properties or investors executing high-ROI value-add transformations. We take tired Capes, Split-Levels, Colonials, and NYC multi-family homes down to bare framing and rebuild every system from the inside out.",
    estimatedTimeline: "3 – 6 Months",
    startingScope: "Full Interior + Exterior Curb Appeal Overhaul",
    scopeOfWork: [
      {
        title: "Selective Structural Demolition & Load-Bearing Openings",
        description:
          "Clean interior gutting down to studs, removal of compartmentalized walls, and installation of structural headers for bright open-concept main floors.",
      },
      {
        title: "Complete Plumbing, Electrical & HVAC Modernization",
        description:
          "Replace aging galvanized pipes, knob-and-tube or undersized panels, and legacy radiators with 200A service, PEX plumbing, and central air.",
      },
      {
        title: "Insulation, Drywall & Architectural Trim",
        description:
          "Closed-cell spray foam/rockwool soundproofing, Level-4 smooth drywall, recessed lighting layouts, crown molding, and solid-core interior doors.",
      },
      {
        title: "Exterior Facade, Masonry & Siding Refresh",
        description:
          "New stucco, cultured stone veneers, architectural siding, black-trim windows, front entry porticos, and concrete/paver steps.",
      },
    ],
    materialStandards: [
      "Zero shortcuts behind the walls: new framing leveling, subfloor screwing, and moisture barriers",
      "Solid-core shaker doors with matte black or brushed brass hardware",
      "Custom oak stair treads, iron balusters, and wide-plank hardwood throughout",
      "Low-VOC Sherwin-Williams / Benjamin Moore finishes",
    ],
    permitAndZoningNotes: [
      "Full municipal alteration permits, licensed master plumber & licensed electrician sign-offs included.",
    ],
    faqs: [
      {
        question: "Should I buy a fixer-upper and gut-renovate it with K&F STAR INC?",
        answer:
          "That's our specialty! Our Real Estate team helps you negotiate the acquisition price while our Construction team walks the property before closing to give you a fixed renovation budget and post-renovation ARV estimate.",
      },
      {
        question: "Do you handle exterior masonry, stucco, and driveways as part of a whole-home remodel?",
        answer:
          "Yes—stonework, stucco, brick steps, Cambridge pavers, and landscaping are integrated directly into our whole-home renovation packages.",
      },
    ],
  },
  {
    slug: "kitchen-bath-basement",
    title: "Kitchen, Bathroom & Basement Finishing",
    shortTitle: "Kitchen, Bath & Basement",
    pillar: "Construction",
    badge: "High-ROI Interior Craftsmanship",
    heroImage:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80",
    tagline:
      "Designer chef's kitchens, spa-inspired bathrooms, and legal, dry, beautifully finished basements.",
    overview:
      "Upgrade the spaces you use every single day. Whether you want a custom waterfall quartz kitchen, a curbless heated marble primary bath, or a full-height entertainment basement with egress and guest suite, K&F STAR INC delivers precision finishes on a crisp schedule.",
    estimatedTimeline: "3 – 10 Weeks",
    startingScope: "Single-Room Luxury Remodels to Full Basement Suites",
    scopeOfWork: [
      {
        title: "Custom Kitchen Remodeling",
        description:
          "Layout reconfiguration, island additions, soft-close plywood cabinetry, quartz/granite fabrication, pot fillers, under-cabinet LEDs, and pro appliance installation.",
      },
      {
        title: "Spa Bathroom Renovations",
        description:
          "Schluter Kerdi waterproofed showers, curbless linear drains, freestanding soaking tubs, custom double vanities, radiant floor heating, and frameless glass.",
      },
      {
        title: "Basement Finishing & Waterproofing",
        description:
          "Perimeter drainage/sump readiness, moisture-resistant framing, egress window cutting, wet bars, home theaters, and dedicated laundry/guest baths.",
      },
    ],
    materialStandards: [
      "All-plywood cabinet boxes with dovetail drawers and Blum soft-close hardware",
      "100% Schluter-Systems / RedGard waterproofing in every shower pan and wet wall",
      "Dedicated GFCI circuits, quiet exhaust ventilation, and commercial-grade LVP/porcelain flooring",
    ],
    permitAndZoningNotes: [
      "Plumbing, electrical, and egress window permits handled cleanly in accordance with Nassau, Suffolk & NYC codes.",
    ],
    faqs: [
      {
        question: "How long does a standard kitchen or bathroom remodel take?",
        answer:
          "Most luxury bathrooms finish in 3–4 weeks, and full kitchens (including structural wall openings and cabinetry) complete in 5–8 weeks once materials arrive on site.",
      },
      {
        question: "Can you install an outside basement entrance (OSE) and egress window?",
        answer:
          "Yes, we excavate and pour concrete stairwells, Bilco doors, and code-compliant egress window wells with full municipal permitting.",
      },
    ],
  },
  {
    slug: "buy-sell",
    title: "Real Estate Buying & Selling",
    shortTitle: "Buy & Sell Real Estate",
    pillar: "Real Estate",
    badge: "BUY, SELL & INVEST",
    heroImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    tagline:
      "Strategic Long Island & NYC representation backed by real construction expertise—know the true value and hidden costs before you sign.",
    overview:
      "Buying or selling a home with K&F STAR INC gives you an unfair advantage. Unlike traditional agents who only look at surface paint, our licensed real estate professionals work hand-in-hand with our builders to evaluate structural condition, renovation ROI, zoning expansion potential, and pre-listing upgrades that maximize sale price.",
    estimatedTimeline: "30 – 90 Days Acquisition or Sale Cycle",
    startingScope: "Single-Family, Multi-Family, Mixed-Use & Land",
    scopeOfWork: [
      {
        title: "Buyer Representation + Builder Walkthroughs",
        description:
          "Tour properties across Elmont, Valley Stream, Garden City, Franklin Square, Nassau, Suffolk & Queens with real-time build/repair cost insights.",
      },
      {
        title: "Strategic Listing & Pre-Sale Value Lift",
        description:
          "Sell faster and for top dollar: we provide comparative market analysis, strategic staging, and optional quick pre-market cosmetic refreshes to command premium offers.",
      },
      {
        title: "New Construction & Off-Market Access",
        description:
          "Priority access to K&F STAR INC's own newly built residences, upcoming completions, and off-market buildable lots.",
      },
    ],
    materialStandards: [
      "Comprehensive property condition & renovation feasibility assessment on every deal",
      "High-impact photography, architectural floor plans, and digital marketing for sellers",
      "Direct coordination with local mortgage lenders, real estate attorneys, and title companies",
    ],
    permitAndZoningNotes: [
      "CO/Certificate of Completion verification prior to listing or closing so deals never stall at title.",
      "Pre-purchase zoning check for buyers planning dormers, extensions, or two-family conversions.",
    ],
    faqs: [
      {
        question: "Why buy or sell with a Real Estate & Construction company instead of a standalone broker?",
        answer:
          "When buying, we prevent costly surprises by spotting roof, foundation, boiler, or permit issues immediately—and price out dream renovations on the spot. When selling, we know how to highlight construction quality or perform high-ROI touch-ups that add tens of thousands to your sale price.",
      },
      {
        question: "Which neighborhoods do you cover?",
        answer:
          "Our office is at 1777 Dutch Broadway in Elmont, NY, and we actively represent buyers and sellers across Elmont, Valley Stream, Franklin Square, Garden City, New Hyde Park, Merrick, Rockville Centre, all of Nassau & Suffolk County, and Queens/NYC.",
      },
    ],
  },
  {
    slug: "real-estate-investing",
    title: "Property Development & Investment Opportunities",
    shortTitle: "Real Estate Investing",
    pillar: "Real Estate",
    badge: "Acquire • Develop • Maximize ROI",
    heroImage:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=80",
    tagline:
      "End-to-end acquisition, construction execution, and profitable exit or rental stabilization for Long Island & NYC investors.",
    overview:
      "Real estate wealth is built when acquisition pricing meets disciplined construction costs. K&F STAR INC partners with individual investors, 1031-exchange buyers, and joint-venture landowners to identify undervalued properties, underwrite build budgets, execute fast renovations or ground-up builds, and sell or lease for maximum return.",
    estimatedTimeline: "4 – 10 Months Full Project Cycle",
    startingScope: "Fix-and-Flip, Ground-Up Spec Homes & Multi-Family Holds",
    scopeOfWork: [
      {
        title: "Deal Sourcing & Financial Underwriting",
        description:
          "Identify distressed single-family homes, multi-family properties, and oversized/subdividable lots with verified After-Repair Value (ARV) comps and detailed construction pro-formas.",
      },
      {
        title: "Turnkey Construction & Cost Control",
        description:
          "Eliminate contractor markups and timeline blowouts—K&F STAR INC executes the full build in-house with transparent line-item budgeting and weekly photo progress reports.",
      },
      {
        title: "Disposition, Refinance & Rental Readiness",
        description:
          "List the finished asset through K&F STAR INC Real Estate or stabilize multi-family units with separate utilities and COs for long-term cash flow.",
      },
    ],
    materialStandards: [
      "Value-engineered luxury finishes tailored specifically to buyer expectations in each zip code",
      "Strict schedule discipline to minimize hard-money or construction loan carrying costs",
      "Full municipal permit and Certificate of Occupancy compliance for clean lender appraisals",
    ],
    permitAndZoningNotes: [
      "Subdivision potential, two-family zoning legality, and NYC DOB / Town of Hempstead filing feasibility assessed upfront.",
    ],
    faqs: [
      {
        question: "Do you work with first-time real estate investors as well as seasoned developers?",
        answer:
          "Yes. Whether you are buying your first two-family investment property in Queens/Elmont or scaling a portfolio of Nassau County fix-and-builds, we provide clear budgets, timelines, and market comparables.",
      },
      {
        question: "Can I tour active K&F STAR INC investment projects?",
        answer:
          "Absolutely. Contact us at +1.347.421.9125 or visit our office at 1777 Dutch Broadway, Elmont, NY to schedule a walkthrough of an active job site or finished property.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES_DATA.find((s) => s.slug === slug);
}
