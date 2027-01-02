// Service Area Data Lake — Curated Seed
//
// In the production architecture (see overall_seo_strategy_guide.md), this
// file is replaced by a JSON payload emitted by the municipal/zoning crawlers
// + Headless CMS. For this initial Tier-1 launch we ship a hand-curated set
// covering 3 city hubs + 1 spoke each.
//
// NOTE on uniqueness: each city deliberately enables a *different* subset of
// the conditional component flags so the rendered DOM is structurally unique
// across pages, satisfying the Anti-Doorway Framework.

import type { City, Neighborhood, PlannedServiceArea } from "./types";

export const CITIES: City[] = [
  {
    slug: "lake-tapps",
    name: "Lake Tapps",
    state: "Washington",
    stateCode: "WA",
    county: "Pierce County",
    taxonomy: "suburban",
    population: 12_159,
    zipCodes: ["98391", "98092"],
    geo: { lat: 47.2349, lng: -122.1685 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67d84788b3b88386e8c24f01_sell%20your%20home%20in%20east%20pierce%20county.jpg",
    heroEyebrow: "Service Area · Home Base",
    heroIntro:
      "Lake Tapps is our home base. From the island communities to the open-water waterfront, we price reservoir frontage, dock condition, and HOA standing off the most local comp set in our portfolio — because we live on it.",
    activeProjects: 12,
    neighborhoodDirectory: [
      "Tapps Island",
      "Driftwood Point",
      "Tacoma Point",
      "Snag Island",
      "Inlet Island",
      "Church Lake Waterfront",
    ],
    permittingOffice: {
      name: "Pierce County Planning & Public Works",
      url: "https://www.piercecountywa.gov/91/Planning-Public-Works",
      context:
        "Lake Tapps is unincorporated Pierce County — building permits, shoreline review, and site development run through the county, not a city hall.",
    },
    utilities: [
      {
        name: "Cascade Water Alliance",
        url: "https://cascadewater.org/",
        context:
          "Owns and operates the Lake Tapps reservoir, including the annual fall drawdown and spring refill schedule.",
      },
      {
        name: "Puget Sound Energy",
        url: "https://www.pse.com/",
        context: "Electric and natural-gas service across the plateau.",
      },
    ],
    schoolDistricts: [
      {
        name: "Dieringer School District",
        url: "https://www.dieringer.wednet.edu/",
        context: "Headquartered in Lake Tapps; serves Lake Tapps Elementary and North Tapps Middle School.",
      },
      {
        name: "Sumner-Bonney Lake School District",
        url: "https://www.sumnersd.org/",
        context: "Covers the southern Lake Tapps shoreline, feeding into Bonney Lake High School.",
      },
    ],
    localResources: [
      {
        name: "Pierce County Library System",
        url: "https://mypcls.org/",
        context: "Bonney Lake and Sumner branches are the closest full-service locations.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, assessed value, and property-tax records for every Lake Tapps address.",
      },
    ],
    regulations: [
      {
        title: "Shoreline & Dock Permitting",
        description:
          "Bulkhead repair, dock replacement, and boat-lift work on Lake Tapps run through county shoreline review. We sequence permits before list date so waterfront buyers aren't underwriting an open question.",
      },
      {
        title: "Reservoir Drawdown Calendar",
        description:
          "Cascade Water Alliance draws the lake down each fall. Waterfront photography, dock inspections, and bulkhead work are scheduled around the refill calendar — a full-pool listing photo is worth real money here.",
      },
      {
        title: "Island HOAs & CC&Rs",
        description:
          "Tapps Island and Snag Island carry active HOAs with architectural review, bridge/access rules, and transfer fees. We pull the resale certificate during the disclosure window, not after mutual acceptance.",
      },
    ],
    utilityNotes: [
      {
        name: "Cascade Water Alliance",
        description:
          "Lake-level timing drives our waterfront marketing calendar — twilight and drone shoots are booked against the refill schedule.",
      },
      {
        name: "Tacoma–Pierce County Health Department",
        description:
          "Most Lake Tapps homes operate on septic. Current Operation & Maintenance reports are sourced and pre-cleared before inspection contingencies open.",
      },
    ],
    caseStudies: [],
    features: {
      suburbanRegulations: true,
      microClimate: true,
    },
    microClimate: {
      annualRainfallInches: 41,
      avgWinterLowF: 33,
      avgSummerHighF: 79,
      serviceImpact:
        "The fall drawdown and wet season arrive together — we front-load exterior prep, dock work, and waterfront photography into late summer so listings carry full-pool imagery through the winter market.",
    },
    suburban: {
      typicalLotSize: "0.25 – 1+ acres; waterfront and island parcels vary widely by frontage.",
      septicNotes:
        "The majority of Lake Tapps properties are on septic with O&M cycles every 1–3 years depending on system type.",
      hoaNotes:
        "Tapps Island and Snag Island HOAs include architectural review and access rules we verify before going active.",
    },
  },
  {
    slug: "puyallup",
    name: "Puyallup",
    state: "Washington",
    stateCode: "WA",
    county: "Pierce County",
    taxonomy: "suburban",
    population: 42_973,
    zipCodes: ["98371", "98372", "98373", "98374", "98375"],
    geo: { lat: 47.1854, lng: -122.2929 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/67e6a96b499447cc30f637df_1.jpg",
    heroEyebrow: "Service Area · Pierce County",
    heroIntro:
      "From the historic downtown core to the South Hill bench, our team operates as a dedicated Puyallup real-estate desk — pricing strategy, prep, and negotiation calibrated to this exact submarket.",
    activeProjects: 14,
    neighborhoodDirectory: [
      "South Hill",
      "Downtown Puyallup",
      "Clark's Creek",
      "Rodesco",
      "Shawnee Ridge",
      "Gem Heights",
      "Sunrise",
      "Summit",
      "North Puyallup",
      "Alderton",
    ],
    permittingOffice: {
      name: "City of Puyallup Development & Permitting Services",
      url: "https://www.puyallupwa.gov/2438/Development-Permitting-Services",
      context:
        "Single-family permits, ADU review, and SEPA threshold determinations are issued here.",
    },
    utilities: [
      {
        name: "Puget Sound Energy",
        url: "https://www.pse.com/",
        context: "Electric and natural-gas service across Puyallup.",
      },
      {
        name: "Puyallup Public Works — Water & Sewer",
        url: "https://www.puyallupwa.gov/149/Public-Works",
        context: "Municipal water, side-sewer connections, and stormwater.",
      },
    ],
    chamberOfCommerce: {
      name: "Puyallup Sumner Chamber of Commerce",
      url: "https://www.puyallupsumnerchamber.com/",
    },
    schoolDistricts: [
      {
        name: "Puyallup School District",
        url: "https://www.puyallupsd.org/",
        context: "Washington's 6th-largest district — Rogers HS, Emerald Ridge HS, and Puyallup HS attendance areas.",
      },
    ],
    localResources: [
      {
        name: "Pierce County Library System — Puyallup Branch",
        url: "https://mypcls.org/",
        context: "Public library branches serving downtown and South Hill.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, assessed value, and property-tax records.",
      },
    ],
    regulations: [
      {
        title: "Historic District Overlay (Downtown)",
        description:
          "Properties inside the downtown overlay are subject to design-review for exterior alterations and signage. We coordinate with Puyallup's Development & Permitting Services so listings disclose overlay status upfront.",
      },
      {
        title: "Critical Areas — Clarks Creek & Aquifer Recharge",
        description:
          "Lots within the Clarks Creek riparian buffer or designated aquifer-recharge zones trigger additional review. Our pre-list checklist flags these on the title commitment before photos are scheduled.",
      },
      {
        title: "Accessory Dwelling Units",
        description:
          "Puyallup permits both attached and detached ADUs on most R-1/R-2 parcels. We routinely position ADU-eligible lots in marketing to widen the qualified-buyer pool.",
      },
    ],
    utilityNotes: [
      {
        name: "Puget Sound Energy",
        description:
          "We coordinate directly with PSE for natural-gas locates and meter relocations before any pre-list grading or staging is scheduled.",
      },
      {
        name: "Puyallup Public Works",
        description:
          "Side-sewer side-card pulls and water-meter sizing are confirmed before list price is set on properties with additions or ADUs.",
      },
    ],
    caseStudies: [
      {
        title: "Single-Story Home in Gem Heights, Puyallup",
        image:
          "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/67e6a96b499447cc30f637df_1.jpg",
        href: "/sold-homes/single-story-home-in-gem-heights-puyallup",
        badge: "Sold · Puyallup",
      },
      {
        title: "Charming Downtown Puyallup Home",
        image:
          "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/67e6a5a683921a019c3e4f3b_1.jpg",
        href: "/featured-homes/charming-downtown-puyallup-home",
        badge: "Featured · Puyallup",
      },
    ],
    features: {
      suburbanRegulations: true,
      microClimate: true,
    },
    microClimate: {
      annualRainfallInches: 42,
      avgWinterLowF: 34,
      avgSummerHighF: 81,
      serviceImpact:
        "The Puyallup Valley's fall rainfall pattern compresses the exterior-prep window — we schedule paint, pressure-wash, and roof inspections in late August so listings hit the market dry and photo-ready.",
    },
    suburban: {
      typicalLotSize: "0.18 – 0.35 acres in established neighborhoods; up to 1 acre on the bench.",
      hoaNotes:
        "Newer developments on South Hill carry HOAs with paint, fence, and rental restrictions we vet before listing.",
    },
  },
  {
    slug: "bonney-lake",
    name: "Bonney Lake",
    state: "Washington",
    stateCode: "WA",
    county: "Pierce County",
    taxonomy: "suburban",
    population: 23_133,
    zipCodes: ["98391"],
    geo: { lat: 47.1762, lng: -122.1865 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67e16372192203004a84a865_We%20Help%20You%20Sell%20Your%20Home%20-%20Pierce%20County.jpg",
    heroEyebrow: "Service Area · Plateau",
    heroIntro:
      "We've made the Bonney Lake plateau our home base. From lakefront craftsman properties on Lake Tapps to the master-planned communities along SR-410, our pricing models are built on the local comp set — not a county-wide average.",
    activeProjects: 9,
    neighborhoodDirectory: [
      "Tehaleh",
      "Sky Island",
      "Quiet Water",
      "Panorama West",
      "Panorama Heights",
      "Prairie Ridge",
      "Downtown Bonney Lake",
      "Lake Tapps Center",
    ],
    permittingOffice: {
      name: "City of Bonney Lake — Community Development",
      url: "https://www.bonneylake.gov/260/Permit-Center",
      context: "Building permits, short-plat review, and shoreline determinations.",
    },
    utilities: [
      {
        name: "Puget Sound Energy",
        url: "https://www.pse.com/",
        context: "Electric and natural-gas service.",
      },
      {
        name: "Bonney Lake Public Works",
        url: "https://www.bonneylake.gov/258/Public-Works",
        context: "Municipal water; many plateau properties remain on septic systems.",
      },
    ],
    schoolDistricts: [
      {
        name: "Sumner-Bonney Lake School District",
        url: "https://www.sumnersd.org/",
        context: "Bonney Lake HS, Mountain View Middle School, and eight plateau elementary schools.",
      },
    ],
    localResources: [
      {
        name: "Pierce County Library System — Bonney Lake Branch",
        url: "https://mypcls.org/",
        context: "Public library branch on the plateau.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, assessed value, and property-tax records.",
      },
    ],
    regulations: [
      {
        title: "Shoreline Master Program (Lake Tapps)",
        description:
          "Lake Tapps frontage is regulated under the Shoreline Management Act. Bulkhead repair, dock work, and within-buffer landscaping all require permits we sequence ahead of listing date.",
      },
      {
        title: "Septic & Drain-Field Verification",
        description:
          "A meaningful share of plateau homes are on Tacoma–Pierce County Health Department septic permits. We require a current Operation & Maintenance inspection on file before going active.",
      },
      {
        title: "Tehaleh Master Plan / Plateau Communities",
        description:
          "Homes inside Tehaleh, Falling Water, and similar master-planned communities have CC&Rs governing exterior color, fencing, and rental status. We pull the resale certificate during the disclosure window.",
      },
    ],
    utilityNotes: [
      {
        name: "Puget Sound Energy",
        description:
          "We coordinate with PSE on transformer load checks before any heated-pool or EV-charger upgrade is photographed for the listing.",
      },
      {
        name: "Tacoma–Pierce County Health Department",
        description:
          "Septic Operation & Maintenance reports and drain-field tags are sourced and pre-cleared before inspection contingencies open.",
      },
    ],
    caseStudies: [
      {
        title: "Entertainer's Dream Home with Pickleball Court on 1.2 Acres",
        image:
          "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67d84788b3b88386e8c24f01_sell%20your%20home%20in%20east%20pierce%20county.jpg",
        href: "/featured-homes/entertainers-dream-home-with-pickleball-court-on-1-2-acre",
        badge: "Featured · Bonney Lake",
      },
    ],
    features: {
      suburbanRegulations: true,
    },
    suburban: {
      typicalLotSize: "0.25 – 1.5 acres; lakefront and acreage parcels are common.",
      septicNotes:
        "Most plateau properties outside the city core operate on septic, with O&M cycles every 1–3 years depending on system type.",
      hoaNotes:
        "Tehaleh, Falling Water, and Eastown communities carry active HOAs with transfer fees and design-review boards.",
    },
  },
  {
    slug: "sumner",
    name: "Sumner",
    state: "Washington",
    stateCode: "WA",
    county: "Pierce County",
    taxonomy: "suburban",
    population: 10_621,
    zipCodes: ["98390"],
    geo: { lat: 47.2032, lng: -122.2407 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/67e5f1f692b6e8f42f5bf2a0_1.jpg",
    heroEyebrow: "Service Area · Sumner Valley",
    heroIntro:
      "Sumner is a small town with downtown DNA — historic homes, Main Street character, and farmland on the edge. Our positioning here leans into Sumner's walkable identity and Sounder commuter access, two attributes the broader Pierce comp set tends to undervalue.",
    activeProjects: 6,
    neighborhoodDirectory: [
      "Bridge Hill",
      "Downtown Sumner",
      "North Sumner",
      "Valley Corridor",
      "East Valley Edge",
    ],
    permittingOffice: {
      name: "City of Sumner — Community Development",
      url: "https://sumnerwa.gov/",
      context: "Building permits, historic-design review, and SEPA review.",
    },
    utilities: [
      {
        name: "Puget Sound Energy",
        url: "https://www.pse.com/",
        context: "Electric and natural-gas service.",
      },
      {
        name: "City of Sumner Water & Sewer",
        url: "https://sumnerwa.gov/",
        context: "Municipal water and side-sewer connections.",
      },
    ],
    schoolDistricts: [
      {
        name: "Sumner-Bonney Lake School District",
        url: "https://www.sumnersd.org/",
        context: "Sumner HS and Sumner Middle School serve most in-city addresses.",
      },
    ],
    localResources: [
      {
        name: "Pierce County Library System — Sumner Branch",
        url: "https://mypcls.org/",
        context: "Public library branch in downtown Sumner.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, assessed value, and property-tax records.",
      },
    ],
    regulations: [
      {
        title: "Downtown Historic District",
        description:
          "Main Street and several blocks of cross-streets fall inside Sumner's historic district. Exterior changes — window replacement, paint color, porch modifications — go through design review before list-ready photos are produced.",
      },
      {
        title: "Floodplain Awareness (White & Stuck Rivers)",
        description:
          "Portions of Sumner sit inside FEMA-mapped flood zones. We pull the elevation certificate (or flag its absence) before pricing — buyers' lenders will require it and we'd rather solve it on day one.",
      },
    ],
    utilityNotes: [
      {
        name: "Puget Sound Energy",
        description:
          "Historic-district properties frequently need PSE coordination for service-drop upgrades before modern kitchen or HVAC scopes are signed off.",
      },
      {
        name: "Sound Transit / Sounder",
        description:
          "Proximity to the Sumner Sounder station is a real pricing input. We model commute-to-Seattle on the listing comp set rather than treating it as a soft selling point.",
      },
    ],
    caseStudies: [
      {
        title: "Modern Home in Thriving Sumner Valley",
        image:
          "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/67e5f1f692b6e8f42f5bf2a0_1.jpg",
        href: "/sold-homes/modern-home-in-thriving-sumner-valley",
        badge: "Sold · Sumner",
      },
      {
        title: "Modern Home in Sumner Valley",
        image:
          "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/67e6a5a683921a019c3e4f3b_1.jpg",
        href: "/sold-homes/modern-home-in-sumner-valley",
        badge: "Sold · Sumner",
      },
    ],
    features: {
      urbanLogistics: true,
    },
    urban: {
      parking:
        "Main Street parking is metered and constrained; we stage open houses with a documented parking plan and overflow lot.",
      permitOverlay:
        "Historic Design Review is required for any exterior modification visible from the right-of-way.",
      noiseOrdinance:
        "Construction and contractor noise inside the downtown core is restricted to 7:00 a.m. – 7:00 p.m. on weekdays — we sequence prep accordingly.",
    },
  },
  {
    slug: "edgewood",
    name: "Edgewood",
    state: "Washington",
    stateCode: "WA",
    county: "Pierce County",
    taxonomy: "suburban",
    population: 12_327,
    zipCodes: ["98372", "98371"],
    geo: { lat: 47.2495, lng: -122.2937 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67e16372192203004a84a865_We%20Help%20You%20Sell%20Your%20Home%20-%20Pierce%20County.jpg",
    heroEyebrow: "Service Area · Edgewood Plateau",
    heroIntro:
      "Edgewood is large-lot living minutes from the valley floor — acreage parcels, equestrian properties, and newer plats sharing the same hilltop. Comp selection here is about lot utility as much as the house itself.",
    activeProjects: 5,
    neighborhoodDirectory: ["Jovita", "Edgewood Town Center"],
    permittingOffice: {
      name: "City of Edgewood — Community Development",
      url: "https://www.cityofedgewood.org/",
      context: "Building permits, short-plat review, and critical-areas determinations.",
    },
    utilities: [
      {
        name: "Puget Sound Energy",
        url: "https://www.pse.com/",
        context: "Electric and natural-gas service.",
      },
      {
        name: "City of Edgewood Public Works",
        url: "https://www.cityofedgewood.org/",
        context: "Stormwater; water and sewer service vary by parcel and provider.",
      },
    ],
    schoolDistricts: [
      {
        name: "Puyallup School District",
        url: "https://www.puyallupsd.org/",
        context: "Primary district for most Edgewood addresses.",
      },
      {
        name: "Fife Public Schools",
        url: "https://www.fifeschools.com/",
        context: "Serves a portion of Edgewood — Hedden Elementary sits inside city limits.",
      },
    ],
    localResources: [
      {
        name: "Pierce County Library System",
        url: "https://mypcls.org/",
        context: "Nearest branches are in Puyallup and Milton.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, assessed value, and property-tax records.",
      },
    ],
    regulations: [
      {
        title: "Septic-to-Sewer Transitions",
        description:
          "Sewer availability varies street by street as Edgewood builds out its system. We confirm connection status and any latecomer or assessment obligations before pricing — buyers' lenders will ask.",
      },
      {
        title: "Critical Areas & Wetland Buffers",
        description:
          "Wetland and stream buffers cross many of Edgewood's larger parcels. We flag buffer status on the title commitment so usable-acreage claims in marketing hold up at inspection.",
      },
    ],
    utilityNotes: [
      {
        name: "Parcel-by-Parcel Utility Verification",
        description:
          "Water purveyor, sewer vs. septic, and gas availability genuinely differ across Edgewood — we document all three before the listing goes active.",
      },
    ],
    caseStudies: [],
    features: {
      suburbanRegulations: true,
    },
    suburban: {
      typicalLotSize: "0.5 – 2.5 acres on established parcels; smaller lots in newer plats.",
      septicNotes:
        "Many established properties remain on septic while sewer expands — connection status materially affects value.",
      hoaNotes: "Newer subdivisions carry HOAs; acreage parcels typically do not.",
    },
  },
  {
    slug: "milton",
    name: "Milton",
    state: "Washington",
    stateCode: "WA",
    county: "Pierce County",
    taxonomy: "suburban",
    population: 8_697,
    zipCodes: ["98354"],
    geo: { lat: 47.2481, lng: -122.3129 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/67e6a5a683921a019c3e4f3b_1.jpg",
    heroEyebrow: "Service Area · Milton",
    heroIntro:
      "Milton straddles the Pierce–King county line with quick I-5 access and a tight, established housing stock. Listings here cross-shop against Fife, Edgewood, and Federal Way — we position against all three comp pools at once.",
    activeProjects: 4,
    neighborhoodDirectory: [],
    permittingOffice: {
      name: "City of Milton — Community Development",
      url: "https://www.cityofmilton.net/",
      context: "Building permits, planning, and code review.",
    },
    utilities: [
      {
        name: "City of Milton Public Works",
        url: "https://www.cityofmilton.net/",
        context: "Municipal water and sewer service.",
      },
      {
        name: "Puget Sound Energy",
        url: "https://www.pse.com/",
        context: "Electric and natural-gas service.",
      },
    ],
    schoolDistricts: [
      {
        name: "Fife Public Schools",
        url: "https://www.fifeschools.com/",
        context: "District office is in Milton; serves Discovery Primary and Surprise Lake Middle School.",
      },
    ],
    localResources: [
      {
        name: "Pierce County Library System",
        url: "https://mypcls.org/",
        context: "Nearest branches are in Edgewood and Fife.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, assessed value, and property-tax records for the Pierce County portion of Milton.",
      },
    ],
    regulations: [
      {
        title: "County-Line Considerations",
        description:
          "Milton parcels sit in both Pierce and King counties — tax rates, school assignments, and recording all follow the parcel's county. We verify county standing on day one so disclosures and buyer underwriting are clean.",
      },
      {
        title: "Critical Areas Near Hylebos Creek",
        description:
          "Properties near the Hylebos corridor can carry stream-buffer and drainage considerations we surface in the pre-list audit rather than at inspection.",
      },
    ],
    utilityNotes: [
      {
        name: "City of Milton Utilities",
        description:
          "Side-sewer documentation and water-meter records are pulled early — small-city records requests can take longer than buyers' timelines allow.",
      },
    ],
    caseStudies: [],
    features: {
      suburbanRegulations: true,
    },
    suburban: {
      typicalLotSize: "0.15 – 0.35 acres across most of the city.",
      hoaNotes: "Most of Milton's housing stock predates HOAs; newer infill plats are the exception.",
    },
  },
  {
    slug: "auburn",
    name: "Auburn",
    state: "Washington",
    stateCode: "WA",
    county: "King County",
    taxonomy: "suburban",
    population: 87_256,
    zipCodes: ["98001", "98002", "98092"],
    geo: { lat: 47.3073, lng: -122.2285 },
    heroImage:
      "/blog/modern-home-driveway-at-sunset.webp",
    heroEyebrow: "Service Area · Auburn Valley to Lea Hill",
    heroIntro:
      "Auburn prices in distinct bands — valley-floor neighborhoods near the Sounder station, established West Hill pockets, and the newer Lea Hill bench above Green River College. We underwrite each band against its own comp pool.",
    activeProjects: 8,
    neighborhoodDirectory: ["Downtown Auburn", "West Hill", "Lea Hill", "Lakeland Hills"],
    permittingOffice: {
      name: "City of Auburn — Community Development",
      url: "https://www.auburnwa.gov/",
      context: "Permit center, planning review, and rental housing policy.",
    },
    utilities: [
      {
        name: "City of Auburn Utilities",
        url: "https://www.auburnwa.gov/",
        context: "Municipal water, sewer, and storm drainage.",
      },
      {
        name: "Puget Sound Energy",
        url: "https://www.pse.com/",
        context: "Electric and natural-gas service.",
      },
    ],
    schoolDistricts: [
      {
        name: "Auburn School District",
        url: "https://www.auburn.wednet.edu/",
        context: "Serves Auburn, Lea Hill, and the Lake Tapps corner of King County.",
      },
    ],
    localResources: [
      {
        name: "King County Library System — Auburn Branch",
        url: "https://kcls.org/",
        context: "Public library branches in downtown Auburn and Lea Hill.",
      },
      {
        name: "King County Assessor",
        url: "https://kingcounty.gov/en/dept/assessor",
        context: "Parcel data, assessed value, and property-tax records.",
      },
    ],
    regulations: [
      {
        title: "Floodplain Mapping (Green & White Rivers)",
        description:
          "Valley-floor parcels can fall inside FEMA-mapped zones. We pull flood determinations before pricing so lender requirements never surprise the transaction.",
      },
      {
        title: "Rental Housing & Occupancy Rules",
        description:
          "Auburn's rental-housing policies matter in investor-heavy pockets — we review compliance standing pre-list on tenant-occupied properties.",
      },
      {
        title: "Lea Hill Annexation Pockets",
        description:
          "Parts of Lea Hill carry county-era infrastructure and easements from pre-annexation plats. Title review happens before photos, not during escrow.",
      },
    ],
    utilityNotes: [
      {
        name: "City of Auburn Utilities",
        description:
          "Side-sewer cards and latecomer-agreement checks are completed before list date on older valley parcels.",
      },
    ],
    caseStudies: [],
    features: {
      urbanLogistics: true,
    },
    urban: {
      parking:
        "Sounder-station and downtown-core parking shapes both showing logistics and the commuter-buyer story — we market transit access with numbers, not adjectives.",
      permitOverlay:
        "Downtown urban-center design standards apply to selected corridors; most residential neighborhoods sit outside the overlay.",
      noiseOrdinance:
        "Standard construction-hour limits apply citywide; we schedule prep crews inside them.",
    },
  },
  {
    slug: "buckley",
    name: "Buckley",
    state: "Washington",
    stateCode: "WA",
    county: "Pierce County",
    taxonomy: "rural",
    population: 5_114,
    zipCodes: ["98321"],
    geo: { lat: 47.1632, lng: -122.0268 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/680fe409428a57e5320586a0_1.jpg",
    heroEyebrow: "Service Area · Foothills",
    heroIntro:
      "Buckley is the gateway to the foothills — small-town blocks near downtown, newer plats like Elk Run and Elk Heights, and acreage at the edges. Buyers come for the pace and the Rainier views; we price both honestly.",
    activeProjects: 3,
    neighborhoodDirectory: ["Elk Run", "Elk Heights"],
    permittingOffice: {
      name: "City of Buckley — Planning & Building",
      url: "https://www.cityofbuckley.com/",
      context: "Building permits, planning review, and public-works coordination.",
    },
    utilities: [
      {
        name: "City of Buckley Public Works",
        url: "https://www.cityofbuckley.com/",
        context: "Municipal water and sewer inside city limits.",
      },
      {
        name: "Puget Sound Energy",
        url: "https://www.pse.com/",
        context: "Electric and natural-gas service.",
      },
    ],
    schoolDistricts: [
      {
        name: "White River School District",
        url: "https://www.whiteriver.wednet.edu/",
        context: "District office is in downtown Buckley; serves the foothills communities.",
      },
    ],
    localResources: [
      {
        name: "Pierce County Library System — Buckley Branch",
        url: "https://mypcls.org/",
        context: "Public library branch in downtown Buckley.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, assessed value, and property-tax records.",
      },
    ],
    regulations: [
      {
        title: "White River Corridor & Slope Setbacks",
        description:
          "Parcels along the White River bench carry slope and erosion-hazard considerations. We document setback status upfront so acreage marketing claims survive inspection.",
      },
      {
        title: "Septic & Well Verification (Edge Parcels)",
        description:
          "Properties outside the municipal service area run on septic and private wells — current O&M reports and well-flow tests are sourced before going active.",
      },
    ],
    utilityNotes: [
      {
        name: "City of Buckley Public Works",
        description:
          "In-city water/sewer records are confirmed pre-list; edge parcels get health-department septic and well documentation instead.",
      },
    ],
    caseStudies: [],
    features: {
      suburbanRegulations: true,
    },
    suburban: {
      typicalLotSize: "0.15 – 0.30 acres in town and newer plats; 1 – 5 acres at the edges.",
      septicNotes:
        "Septic and private wells are standard outside city utility boundaries, with O&M cycles every 1–3 years.",
      hoaNotes: "Elk Run and Elk Heights carry HOAs with design review; older in-town blocks do not.",
    },
  },
  {
    slug: "graham",
    name: "Graham",
    state: "Washington",
    stateCode: "WA",
    county: "Pierce County",
    taxonomy: "rural",
    population: 32_981,
    zipCodes: ["98338"],
    geo: { lat: 47.0529, lng: -122.294 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/680fe8304415e6b356d95497_1.jpg",
    heroEyebrow: "Service Area · Graham & The Foothills",
    heroIntro:
      "Graham is acreage country — unincorporated Pierce County where lot size, outbuildings, and well/septic standing drive value as much as finished square footage. Our comp models here are parcel-first, not house-first.",
    activeProjects: 6,
    neighborhoodDirectory: ["The Country", "Kapowsin", "Frederickson", "Elk Plain"],
    permittingOffice: {
      name: "Pierce County Planning & Public Works",
      url: "https://www.piercecountywa.gov/91/Planning-Public-Works",
      context:
        "Graham is unincorporated — permits, site development, and zoning all run through Pierce County.",
    },
    utilities: [
      {
        name: "Puget Sound Energy",
        url: "https://www.pse.com/",
        context: "Electric service; natural-gas availability varies by road.",
      },
      {
        name: "Tacoma–Pierce County Health Department",
        url: "https://www.tpchd.org/",
        context: "Septic permitting and private-well programs for unincorporated parcels.",
      },
    ],
    schoolDistricts: [
      {
        name: "Bethel School District",
        url: "https://bethelsd.org/",
        context: "Serves Graham, Kapowsin, and Spanaway — Graham Elementary and Graham-Kapowsin HS sit in-area.",
      },
    ],
    localResources: [
      {
        name: "Pierce County Library System",
        url: "https://mypcls.org/",
        context: "Nearest branch is in South Hill / Puyallup.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, assessed value, and property-tax records.",
      },
    ],
    regulations: [
      {
        title: "Well & Septic Documentation",
        description:
          "Most Graham parcels run on private wells and septic. We source well logs, flow tests, and septic O&M reports before list date — the single biggest escrow-delay risk in this submarket.",
      },
      {
        title: "Agricultural & Rural Zoning",
        description:
          "Rural-zoned parcels carry use allowances (and limits) that materially affect buyer pools — horse setups, shops, and ADU potential are verified against county zoning before we market them.",
      },
    ],
    utilityNotes: [
      {
        name: "Pierce County Records",
        description:
          "Parcel research — easements, access agreements, and outbuilding permits — happens during the pre-list audit, not during the inspection contingency.",
      },
    ],
    caseStudies: [],
    features: {
      suburbanRegulations: true,
      microClimate: true,
    },
    microClimate: {
      annualRainfallInches: 48,
      avgWinterLowF: 32,
      avgSummerHighF: 78,
      serviceImpact:
        "Graham sits higher and wetter than the valley floor — gravel drives, pasture, and roof moss all read differently in photos by November, so exterior prep and photography are front-loaded into late summer.",
    },
    suburban: {
      typicalLotSize: "1 – 5+ acres on most parcels; HOA platted communities like The Country run mostly 1+ acre.",
      septicNotes:
        "Private wells and septic systems are the norm; documentation drives both pricing confidence and escrow speed.",
      hoaNotes: "The Country and similar platted communities carry HOAs; open acreage typically does not.",
    },
  },
  {
    slug: "tacoma",
    name: "Tacoma",
    state: "Washington",
    stateCode: "WA",
    county: "Pierce County",
    taxonomy: "urban",
    population: 223_536,
    zipCodes: ["98402", "98403", "98405", "98406", "98407", "98409", "98422", "98444", "98465", "98466"],
    geo: { lat: 47.2529, lng: -122.4443 },
    heroImage:
      "/blog/modern-home-driveway-at-sunset.webp",
    heroEyebrow: "Service Area · Tacoma Core",
    heroIntro:
      "Tacoma is a block-by-block market with unique pricing behavior between the North End, Northeast Tacoma, Proctor, Stadium, and West Slope corridors. We underwrite by micro-location, not city average.",
    activeProjects: 11,
    neighborhoodDirectory: [
      "North End",
      "Northeast Tacoma",
      "Proctor District",
      "Stadium District",
      "West Slope",
      "South Tacoma",
      "Hilltop",
      "Lincoln District",
      "Fern Hill",
      "McKinley",
      "Downtown Tacoma",
      "Eastside",
    ],
    permittingOffice: {
      name: "City of Tacoma Planning & Development Services",
      url: "https://www.cityoftacoma.org/government/city_departments/planning_and_development_services",
      context: "Permits, design review, and code compliance.",
    },
    utilities: [
      {
        name: "Tacoma Public Utilities",
        url: "https://www.mytpu.org/",
        context: "Power, water, and rail service.",
      },
      {
        name: "Puget Sound Energy",
        url: "https://www.pse.com/",
        context: "Natural-gas service in many Tacoma neighborhoods.",
      },
    ],
    chamberOfCommerce: {
      name: "Tacoma-Pierce County Chamber",
      url: "https://www.tacomachamber.org/",
    },
    schoolDistricts: [
      {
        name: "Tacoma Public Schools",
        url: "https://www.tacomaschools.org/",
        context: "Washington's third-largest district, covering all Tacoma neighborhoods.",
      },
    ],
    localResources: [
      {
        name: "Tacoma Public Library",
        url: "https://www.tacomalibrary.org/",
        context: "City library system with branches in the North End, Proctor, South Tacoma, Fern Hill, and Northeast Tacoma.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, assessed value, and property-tax records.",
      },
    ],
    regulations: [
      {
        title: "Historic Conservation Districts",
        description:
          "Neighborhood conservation overlays and historic controls affect exterior modifications in selected Tacoma districts.",
      },
      {
        title: "Infill / ADU Code",
        description:
          "Tacoma infill standards and ADU allowances influence lot utility and highest-and-best-use pricing.",
      },
    ],
    utilityNotes: [
      {
        name: "Tacoma Public Utilities",
        description:
          "Service upgrades and meter notes are checked before exterior-prep scopes are finalized.",
      },
    ],
    caseStudies: [],
    features: {
      urbanLogistics: true,
    },
    urban: {
      parking: "Street parking restrictions vary materially by district and event calendar.",
      permitOverlay: "Historic and mixed-use corridors may require additional design review.",
      noiseOrdinance: "Urban contractor windows and neighborhood notice rules are reviewed before prep.",
    },
  },
  {
    slug: "federal-way",
    name: "Federal Way",
    state: "Washington",
    stateCode: "WA",
    county: "King County",
    taxonomy: "suburban",
    population: 99_037,
    zipCodes: ["98003", "98023"],
    geo: { lat: 47.3223, lng: -122.3126 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67e5857f0b4e310919f9eda8_contact.webp",
    heroEyebrow: "Service Area · South King",
    heroIntro:
      "Federal Way buyers and sellers move between Twin Lakes, West Campus, and Lakota with sharply different price bands and buyer profiles. We model each cluster independently.",
    activeProjects: 7,
    neighborhoodDirectory: [
      "Twin Lakes",
      "West Campus",
      "Lakota",
      "Dash Point",
      "Redondo",
    ],
    permittingOffice: {
      name: "City of Federal Way Community Development",
      url: "https://www.cityoffederalway.com/page/community-development",
      context: "Permits, inspections, and planning review.",
    },
    utilities: [
      {
        name: "Lakehaven Water & Sewer District",
        url: "https://www.lakehaven.org/",
        context: "Primary water and sewer utility in Federal Way.",
      },
      {
        name: "Puget Sound Energy",
        url: "https://www.pse.com/",
        context: "Regional electric/natural-gas service.",
      },
    ],
    schoolDistricts: [
      {
        name: "Federal Way Public Schools",
        url: "https://www.fwps.org/",
        context: "Covers Twin Lakes, West Campus, Lakota, and the Dash Point/Redondo waterfront.",
      },
    ],
    localResources: [
      {
        name: "King County Library System — Federal Way Branch",
        url: "https://kcls.org/",
        context: "Public library branches across Federal Way.",
      },
      {
        name: "King County Assessor",
        url: "https://kingcounty.gov/en/dept/assessor",
        context: "Parcel data, assessed value, and property-tax records.",
      },
    ],
    regulations: [
      {
        title: "Critical Areas / Wetlands",
        description:
          "Select properties near marine bluffs and wetland buffers require additional due diligence in disclosures.",
      },
      {
        title: "Short-Term Rental & Rental Compliance",
        description:
          "Rental-use and occupancy rules are reviewed pre-list in investor-heavy pockets.",
      },
    ],
    utilityNotes: [
      {
        name: "Lakehaven Utility Coordination",
        description:
          "Utility-side notes and side-sewer documentation are pulled early to avoid escrow delays.",
      },
    ],
    caseStudies: [],
    features: {
      suburbanRegulations: true,
    },
    suburban: {
      typicalLotSize: "0.14 – 0.30 acres across most single-family neighborhoods.",
      hoaNotes: "HOA resale packages are common in planned communities and must be timed carefully.",
    },
  },
  {
    slug: "kent",
    name: "Kent",
    state: "Washington",
    stateCode: "WA",
    county: "King County",
    taxonomy: "suburban",
    population: 139_700,
    zipCodes: ["98030", "98031", "98032", "98042"],
    geo: { lat: 47.3809, lng: -122.2348 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67d84788b3b88386e8c24f01_sell%20your%20home%20in%20east%20pierce%20county.jpg",
    heroEyebrow: "Service Area · Kent Valley to East Hill",
    heroIntro:
      "Kent demand splits between East Hill residential neighborhoods, Panther Lake corridors, and valley access pockets. We position listings against the exact competing submarket.",
    activeProjects: 8,
    neighborhoodDirectory: [
      "East Hill",
      "Downtown Kent",
      "Panther Lake",
      "West Hill",
      "Lake Meridian",
    ],
    permittingOffice: {
      name: "City of Kent Planning & Development",
      url: "https://www.kentwa.gov/",
      context: "Permit intake, code, and zoning review.",
    },
    utilities: [
      {
        name: "City of Kent Utilities",
        url: "https://www.kentwa.gov/",
        context: "Water, sewer, and stormwater services.",
      },
      {
        name: "Puget Sound Energy",
        url: "https://www.pse.com/",
        context: "Regional utility service.",
      },
    ],
    schoolDistricts: [
      {
        name: "Kent School District",
        url: "https://www.kent.k12.wa.us/",
        context: "One of Washington's largest districts, covering East Hill, West Hill, and the valley core.",
      },
    ],
    localResources: [
      {
        name: "King County Library System — Kent Branch",
        url: "https://kcls.org/",
        context: "Public library branches in downtown Kent and on East Hill.",
      },
      {
        name: "King County Assessor",
        url: "https://kingcounty.gov/en/dept/assessor",
        context: "Parcel data, assessed value, and property-tax records.",
      },
    ],
    regulations: [
      {
        title: "Floodplain Overlay (Valley areas)",
        description:
          "Portions of Kent Valley are flood-sensitive; flood-zone diligence and lender requirements are handled upfront.",
      },
      {
        title: "Accessory Housing Rules",
        description:
          "ADU feasibility and lot-coverage limits can materially impact buyer demand in East Hill submarkets.",
      },
    ],
    utilityNotes: [
      {
        name: "Permit + Utility Synchronization",
        description:
          "We align repair scopes with city permit expectations to avoid post-inspection surprises.",
      },
    ],
    caseStudies: [],
    features: {
      suburbanRegulations: true,
    },
    suburban: {
      typicalLotSize: "0.12 – 0.25 acres with larger lots in select hillside pockets.",
    },
  },
  {
    slug: "spanaway",
    name: "Spanaway",
    state: "Washington",
    stateCode: "WA",
    county: "Pierce County",
    taxonomy: "suburban",
    // 2020 census count for the Spanaway CDP (Pierce County community profile).
    population: 35_476,
    zipCodes: ["98387"],
    // Geo anchor: Spanaway CDP centroid (GNIS / Wikipedia). Not a boundary.
    geo: { lat: 47.1036, lng: -122.4353 },
    heroImage: "/blog/aerial-pierce-county-suburb-mount-rainier.webp",
    heroEyebrow: "Service Area · Spanaway & Spanaway Lake",
    heroIntro:
      "Unincorporated Pierce County beside Spanaway Lake and Joint Base Lewis-McChord — county permits, water-purveyor and sewer-or-septic checks, and Bethel School District pathways come before pricing.",
    // Hidden in CityHero when 0 — no invented project counts for new hubs.
    activeProjects: 0,
    neighborhoodDirectory: ["Spanaway Lake", "Mountain Highway Towne Center", "Sprinker Towne Center"],
    permittingOffice: {
      name: "Pierce County Development Center",
      url: "https://www.piercecountywa.gov/applyforapermit",
      context:
        "Spanaway has no city government — building, land-use, and site-development permits run through Pierce County Planning & Public Works.",
    },
    utilities: [
      {
        name: "Spanaway Water Company",
        url: "https://spanaway-water.org/",
        context:
          "Non-profit mutual water company based at 18413 B Street East in Spanaway — confirm the water purveyor by address.",
      },
      {
        name: "Pierce County Sewer",
        url: "https://www.piercecountywa.gov/1678/About-the-Sewer-Division",
        context: "County sewer utility — confirm whether a parcel is connected to sewer or on septic.",
      },
      {
        name: "Tacoma–Pierce County Health Department",
        url: "https://www.tpchd.org/",
        context: "Septic records and private-well programs for parcels that are not on sewer or a water system.",
      },
    ],
    schoolDistricts: [
      {
        name: "Bethel School District",
        url: "https://bethelsd.org/",
        context:
          "Headquartered at 516 176th Street East in Spanaway — confirm school assignment by address with the district's boundary maps.",
      },
    ],
    localResources: [
      {
        name: "Pierce County — Parkland-Spanaway-Midland Communities Plan",
        url: "https://www.piercecountywa.gov/944/Parkland-Spanaway-Midland",
        context:
          "County community plan first adopted June 11, 2002, covering Spanaway Lake, Tule Lake, and the Clover Creek and Spanaway Creek watersheds.",
      },
      {
        name: "Pierce County Parks — Spanaway Park",
        url: "https://www.piercecountywa.gov/1336/Spanaway-Park",
        context: "135-acre lakefront county park with two swim beaches, a boat launch, and the Fantasy Lights holiday drive-through.",
      },
      {
        name: "Pierce County Library System — Parkland/Spanaway",
        url: "https://mypcls.org/visit-the-library/locations-hours/",
        context: "Branch library at 13718 Pacific Avenue South.",
      },
      {
        name: "Bethel School District — Boundary Maps",
        url: "https://www.bethelsd.org/about-our-district/maps",
        context: "District and school boundary maps for checking an address's assigned schools.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, assessed value, and property-tax records.",
      },
    ],
    regulations: [
      {
        title: "Unincorporated County Permitting",
        description:
          "Spanaway is a census-designated place, not a city, so zoning, building permits, and site development run through Pierce County, with the Parkland-Spanaway-Midland Communities Plan adding local land-use and design policies. We check the parcel's zone before marketing ADU, shop, or lot-split potential.",
      },
      {
        title: "Lake, Creek & Floodplain Checks",
        description:
          "Parcels near Spanaway Lake, Spanaway Creek, or Clover Creek can carry shoreline, critical-area, or flood-zone rules. We pull FEMA flood-map status and county critical-area mapping before list date instead of during inspection.",
      },
    ],
    utilityNotes: [
      {
        name: "Water Purveyor & Sewer Status",
        description:
          "Spanaway has no single city utility. The water purveyor, sewer connection, or septic and well records are confirmed parcel by parcel in the pre-list audit.",
      },
    ],
    caseStudies: [],
    features: {
      suburbanRegulations: true,
    },
    suburban: {
      typicalLotSize:
        "Varies widely, from platted subdivision lots to larger parcels — confirm lot size with the Pierce County Assessor-Treasurer.",
      septicNotes:
        "Some parcels connect to Pierce County sewer and a water purveyor; others rely on septic and private wells. Confirm by address before pricing.",
      hoaNotes: "Some platted subdivisions carry HOAs and CC&Rs; older and larger parcels often do not. Confirm per plat.",
    },
  },
  {
    slug: "orting",
    name: "Orting",
    state: "Washington",
    stateCode: "WA",
    county: "Pierce County",
    taxonomy: "suburban",
    // 2020 census count (U.S. Census QuickFacts / Pierce County community profile).
    population: 9_041,
    zipCodes: ["98360"],
    // Geo anchor: City of Orting (GNIS / Wikipedia). Not a boundary.
    geo: { lat: 47.0983, lng: -122.2042 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/67e5f1f692b6e8f42f5bf2a0_1.jpg",
    heroEyebrow: "Service Area · Orting Valley",
    heroIntro:
      "The valley city between the Puyallup and Carbon rivers — the Foothills Trail, Orting schools, city water and sewer, and Mount Rainier lahar planning to understand before an offer.",
    // Hidden in CityHero when 0 — no invented project counts for new hubs.
    activeProjects: 0,
    neighborhoodDirectory: ["Downtown Orting"],
    permittingOffice: {
      name: "City of Orting",
      url: "https://www.cityoforting.org/",
      context: "City hall at 104 Bridge Street South — permits and planning for parcels inside city limits.",
    },
    utilities: [
      {
        name: "City of Orting Water Department",
        url: "https://www.cityoforting.org/government/public-works/water-department",
        context: "Municipal water inside city limits.",
      },
      {
        name: "City of Orting Wastewater Department",
        url: "https://www.cityoforting.org/government/public-works/wastewater-department",
        context: "Municipal sewer, including STEP tank systems on some properties.",
      },
    ],
    schoolDistricts: [
      {
        name: "Orting School District",
        url: "https://www.ortingschools.org/district/about-our-district",
        context:
          "Two elementary schools, one middle school, and one high school across more than 45 square miles of Orting and parts of Graham, Puyallup, and Bonney Lake.",
      },
    ],
    localResources: [
      {
        name: "Pierce County — Mount Rainier Active Volcano",
        url: "https://www.piercecountywa.gov/3730/Mount-Rainier-Active-Volcano",
        context: "County emergency-management guidance on lahars, hazard maps, alerts, and evacuation planning.",
      },
      {
        name: "Pierce County Parks — Foothills Trail (McMillin to Orting)",
        url: "https://www.piercecountywa.gov/2340/McMillin-to-Orting",
        context: "Paved regional trail section that runs beside SR-162 into Orting City Park.",
      },
      {
        name: "Washington Soldiers Home — Orting",
        url: "https://dva.wa.gov/veterans-service-members-and-their-families/veterans-homes/washington-soldiers-home-orting",
        context: "State veterans home in Orting, dedicated in 1891 and now run by the Washington Department of Veterans Affairs.",
      },
      {
        name: "Pierce County Library System — Orting",
        url: "https://mypcls.org/visit-the-library/locations-hours/",
        context: "Branch library at 202 Washington Avenue South.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, assessed value, and property-tax records.",
      },
    ],
    regulations: [
      {
        title: "Lahar Hazard & Evacuation Planning",
        description:
          "Orting sits on the valley floor below Mount Rainier, and Pierce County Emergency Management names lahars (volcanic mudflows) as the area's biggest volcanic hazard. We point buyers to the county's hazard maps, alerts, and evacuation routes early, so the risk is understood before an offer rather than discovered in escrow.",
      },
      {
        title: "River & Floodplain Diligence",
        description:
          "The Puyallup and Carbon rivers frame the city. For parcels near either river we pull FEMA flood-map status and any elevation certificate before list date, because flood-insurance requirements change a buyer's monthly payment.",
      },
    ],
    utilityNotes: [
      {
        name: "City of Orting Public Works",
        description:
          "In-city water and sewer accounts — including any STEP tank on the property — are confirmed before list. Valley parcels outside city limits may use wells and septic instead.",
      },
    ],
    caseStudies: [],
    features: {},
  },
  {
    slug: "roy",
    name: "Roy",
    state: "Washington",
    stateCode: "WA",
    county: "Pierce County",
    taxonomy: "rural",
    // 2020 census count (City of Roy comprehensive plan / Pierce County community profile).
    population: 816,
    zipCodes: ["98580"],
    // Geo anchor: City of Roy (GNIS / Wikipedia). Not a boundary.
    geo: { lat: 46.9903, lng: -122.5461 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/680fe409428a57e5320586a0_1.jpg",
    heroEyebrow: "Service Area · South Pierce Prairie",
    heroIntro:
      "A small south Pierce County city beside Joint Base Lewis-McChord, incorporated in 1908 — city water, on-site septic, SR-507 traffic, and Bethel School District pathways shape every sale.",
    // Hidden in CityHero when 0 — no invented project counts for new hubs.
    activeProjects: 0,
    neighborhoodDirectory: ["Roy Town Center"],
    permittingOffice: {
      name: "City of Roy",
      url: "https://cityofroywa.us/",
      context: "City hall handles permits and planning inside city limits; parcels outside the city run through Pierce County.",
    },
    utilities: [
      {
        name: "City of Roy Water Utility",
        url: "https://cityofroywa.us/",
        context: "The city owns and operates the water utility within its limits.",
      },
      {
        name: "Tacoma–Pierce County Health Department",
        url: "https://www.tpchd.org/",
        context: "Roy has no sanitary sewer — septic permits and records run through the health department.",
      },
    ],
    schoolDistricts: [
      {
        name: "Bethel School District",
        url: "https://bethelsd.org/",
        context: "Serves the entire City of Roy; Roy Elementary is at 340 Peterson Street.",
      },
    ],
    localResources: [
      {
        name: "Roy Pioneer Rodeo",
        url: "https://www.roypioneerrodeo.com/",
        context: "The Roy Pioneer Rodeo Association's 15.5-acre rodeo grounds at 8710 Higgins Greig Road, just outside city limits.",
      },
      {
        name: "South Pierce Fire & Rescue",
        url: "https://www.southpiercefire.org/",
        context: "Fire District 17 serves Roy from its station at 302 McNaught Street.",
      },
      {
        name: "Bethel School District — Boundary Maps",
        url: "https://www.bethelsd.org/about-our-district/maps",
        context: "District and school boundary maps for checking an address's assigned schools.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, assessed value, and property-tax records.",
      },
    ],
    regulations: [
      {
        title: "Septic on Every Parcel",
        description:
          "The City of Roy's comprehensive plan states that Roy, its urban growth area, and the surrounding area rely on on-site septic systems, and the city does not provide sanitary sewer. Septic records and inspection are a core pre-list item, not an escrow afterthought.",
      },
      {
        title: "SR-507 & JBLM Access",
        description:
          "SR-507 runs through Roy, and the city's plan describes heavy traffic during Joint Base Lewis-McChord commute times and no signalized intersections in town. JBLM's Roy Gate, reopened in 2014, connects the base to the northwest corner of Roy via Warren Street. We plan showings around both.",
      },
    ],
    utilityNotes: [
      {
        name: "City Water vs. Private Wells",
        description:
          "Homes inside city limits are typically on the city water system; parcels outside the city may be on private wells. We confirm the water source and septic records for every listing.",
      },
    ],
    caseStudies: [],
    features: {
      suburbanRegulations: true,
    },
    suburban: {
      typicalLotSize: "Varies by parcel — confirm lot size with the Pierce County Assessor-Treasurer.",
      septicNotes:
        "On-site septic systems are standard in Roy and its growth area; pull septic records from the health department before list date.",
      hoaNotes:
        "The city's plan notes private open-space tracts in the Oakview Heights and McKenna Meadows subdivisions, managed by their homeowners' associations. Older in-town lots generally have no HOA.",
    },
  },
  {
    slug: "seattle",
    name: "Seattle",
    state: "Washington",
    stateCode: "WA",
    county: "King County",
    taxonomy: "urban",
    population: 755_078,
    zipCodes: ["98101", "98103", "98105", "98107", "98109", "98115", "98117", "98125"],
    geo: { lat: 47.6062, lng: -122.3321 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67e16372192203004a84a865_We%20Help%20You%20Sell%20Your%20Home%20-%20Pierce%20County.jpg",
    heroEyebrow: "Service Area · Seattle Corridor",
    heroIntro:
      "Seattle neighborhoods price on hyper-local fundamentals: school catchments, transit walkability, lot characteristics, and renovation quality. Our strategy is neighborhood-comp first, city-average never.",
    activeProjects: 10,
    neighborhoodDirectory: [
      "Ballard",
      "Green Lake",
      "West Seattle",
      "Capitol Hill",
      "Queen Anne",
    ],
    permittingOffice: {
      name: "Seattle Department of Construction & Inspections",
      url: "https://www.seattle.gov/sdci",
      context: "Permits, inspections, and zoning interpretation.",
    },
    utilities: [
      {
        name: "Seattle City Light",
        url: "https://www.seattle.gov/city-light",
        context: "Municipal electric utility.",
      },
      {
        name: "Seattle Public Utilities",
        url: "https://www.seattle.gov/utilities",
        context: "Water, drainage, and solid waste.",
      },
    ],
    schoolDistricts: [
      {
        name: "Seattle Public Schools",
        url: "https://www.seattleschools.org/",
        context: "Washington's largest district — attendance areas vary block by block in Ballard, Green Lake, and Queen Anne.",
      },
    ],
    localResources: [
      {
        name: "Seattle Public Library",
        url: "https://www.spl.org/",
        context: "Branches in every neighborhood we cover, from Ballard to Green Lake.",
      },
      {
        name: "King County Assessor",
        url: "https://kingcounty.gov/en/dept/assessor",
        context: "Parcel data, assessed value, and property-tax records.",
      },
    ],
    regulations: [
      {
        title: "Tree Protection / Lot Coverage Rules",
        description:
          "Tree and lot-coverage overlays affect project scope, valuation assumptions, and buyer underwriting confidence.",
      },
      {
        title: "Historic District / Design Review Considerations",
        description:
          "Selected neighborhoods include historic/design constraints that impact exterior work and timelines.",
      },
    ],
    utilityNotes: [
      {
        name: "Urban Permit Sequencing",
        description:
          "We validate permit close-outs and utility notes before list date to reduce contract-risk in inspection periods.",
      },
    ],
    caseStudies: [],
    features: {
      urbanLogistics: true,
    },
    urban: {
      parking: "Permit zones and limited street parking alter showing logistics and buyer perception.",
      permitOverlay: "Many neighborhoods carry specialized zoning or design overlays.",
      noiseOrdinance: "Urban prep vendors are scheduled around neighborhood noise windows and access rules.",
    },
  },
];

export const NEIGHBORHOODS: Neighborhood[] = [
{
    slug: "mckinley",
    citySlug: "tacoma",
    name: "McKinley",
    // No ZIP-wide neighborhood boundary is asserted; existing listings fallback shows Tacoma inventory.
    zipCodes: [],
    // McKinley Park location anchor, not a neighborhood boundary (USGS/TopoZone).
    // https://www.topozone.com/washington/pierce-wa/park/mckinley-park/
    geo: {
      lat: 47.2350993,
      lng: -122.4198454
    },
    heroImage: "/blog/craftsman-home-in-evergreen-trees.webp",
    heroEyebrow: "Tacoma · McKinley",
    introCopy: "Explore McKinley with wooded paths at McKinley Park as a starting point. Compare individual streets, property condition, drainage, and permit history before buying or selling. Home imagery is illustrative, not a documented McKinley property.",
    characteristics: {
      medianHomeYear: "Verify the individual home in county records",
      architecturalStyles: [
        "Confirm the style and alterations during a property visit"
      ],
      typicalLotSize: "Confirm recorded lot dimensions with the Pierce County Assessor-Treasurer",
      notes: "A nearby park does not establish buildability. Confirm parcel-specific drainage, critical-area constraints, title, and permit history before budgeting changes."
    },
    communityOrgs: [
      {
        name: "Parks Tacoma — McKinley Park",
        url: "https://www.parkstacoma.gov/place/mckinley-park/",
        context: "Wooded pathways and playground equipment at 907 Upper Park Drive; leashed dogs only."
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Recorded lot dimensions, assessed values, and property taxes."
      },
      {
        name: "Tacoma Public Schools",
        url: "https://www.tacomaschools.org/",
        context: "Verify current school assignment using the property address."
      }
    ],
    thoroughfares: [
      "Upper Park Drive"
    ],
    landmarks: [
      "McKinley Park"
    ],
    dispatchCopy: "Plan a property-specific visit with OnSite. Check the actual route, street access, and parking at the times you expect to use them; do not assume a fixed commute from a neighborhood name.",
    adjacent: [
      {
        name: "Lincoln District",
        citySlug: "tacoma",
        neighborhoodSlug: "lincoln-district",
        blurb: "Compare this Tacoma neighborhood separately; its homes are not interchangeable pricing comparables."
      },
      {
        name: "Fern Hill",
        citySlug: "tacoma",
        neighborhoodSlug: "fern-hill",
        blurb: "Explore another Tacoma option while keeping street-level pricing and property condition separate."
      },
      {
        name: "Tacoma (City)",
        citySlug: "tacoma",
        blurb: "Return to the city guide to compare Tacoma neighborhoods."
      }
    ],
    reviews: []
  },
{
    slug: "south-hill",
    citySlug: "puyallup",
    name: "South Hill",
    zipCodes: ["98373", "98374", "98375"],
    geo: { lat: 47.1432, lng: -122.2929 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/67e6a96b499447cc30f637df_1.jpg",
    heroEyebrow: "Puyallup · South Hill",
    introCopy:
      "South Hill is Puyallup's growth engine — the bench above the valley where 1990s–2010s subdivisions sit next to early-1980s ramblers on a half acre. The pricing band is wide, which means comp selection is everything.",
    characteristics: {
      medianHomeYear: "1988 – 2008",
      architecturalStyles: ["Single-story rambler", "Two-story Craftsman", "PNW Contemporary"],
      typicalLotSize: "0.18 – 0.45 acres",
      notes:
        "Most neighborhoods are platted with sidewalks and city water; older pockets near 128th Street still operate on private wells.",
    },
    communityOrgs: [
      {
        name: "Puyallup-Sumner Chamber of Commerce",
        url: "https://www.puyallupsumnerchamber.com/",
        context: "Active business community covering the South Hill corridor.",
      },
      {
        name: "Puyallup School District",
        url: "https://www.puyallupsd.org/",
        context: "South Hill draws on Rogers HS, Emerald Ridge HS, and Edgemont/Glacier View Junior Highs.",
      },
    ],
    thoroughfares: ["Meridian Ave E (SR-161)", "112th Street E", "94th Avenue E"],
    landmarks: ["South Hill Mall", "Bradley Lake Park", "Pioneer Park"],
    dispatchCopy:
      "Our crews dispatch from Lake Tapps and routinely cross the plateau via SR-410 → SR-161, putting most South Hill listings inside a 15-minute response window for showings and inspection follow-up.",
    adjacent: [
      {
        name: "Downtown Puyallup",
        citySlug: "puyallup",
        neighborhoodSlug: "downtown-puyallup",
        blurb: "Historic downtown core — smaller lots, Craftsman & bungalow inventory.",
      },
      {
        name: "Gem Heights",
        citySlug: "puyallup",
        neighborhoodSlug: "gem-heights",
        blurb: "South Hill pocket near 176th — HOA amenities and Emerald Ridge attendance.",
      },
      {
        name: "Sunrise",
        citySlug: "puyallup",
        neighborhoodSlug: "sunrise",
        blurb: "Pierce County master-planned community east of Meridian, between 152nd and 198th.",
      },
      {
        name: "Clark's Creek",
        citySlug: "puyallup",
        neighborhoodSlug: "clarks-creek",
        blurb: "West-side creek corridor — parks, buffers, and established lots.",
      },
    ],
    reviews: [
      {
        author: "Marissa K.",
        zip: "98374",
        rating: 5,
        quote:
          "We were nervous about pricing a 1990s rambler that hadn't been updated in years. The team showed us exactly which prep dollars would return and which wouldn't. Sold above list in nine days.",
      },
      {
        author: "James & Theresa B.",
        zip: "98373",
        rating: 5,
        quote:
          "The South Hill comp set is dense and we'd been burned before with agents who priced off the wider Puyallup MLS pull. These folks priced our home on the right four streets — exactly the call.",
      },
    ],
  },
{
    slug: "downtown-puyallup",
    citySlug: "puyallup",
    name: "Downtown Puyallup",
    zipCodes: ["98371"],
    geo: { lat: 47.1925, lng: -122.2937 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/67e6a5a683921a019c3e4f3b_1.jpg",
    heroEyebrow: "Puyallup · Downtown",
    introCopy:
      "Downtown Puyallup is the historic valley-floor core — Craftsman and bungalow streets, Pioneer Park, Sounder access, and a design-review overlay that changes how you prep, price, and disclose a listing.",
    characteristics: {
      medianHomeYear: "1910 – 1955",
      architecturalStyles: ["Craftsman bungalow", "Victorian / early 20th-century", "Small-lot infill"],
      typicalLotSize: "0.08 – 0.20 acres",
      notes:
        "Parcels inside the downtown historic overlay need design review for exterior changes and signage — confirm overlay status before listing photos and contractor work.",
    },
    communityOrgs: [
      {
        name: "Puyallup Sumner Chamber of Commerce",
        url: "https://www.puyallupsumnerchamber.com/",
        context: "Downtown business district and event calendar that shape showing logistics.",
      },
      {
        name: "Puyallup School District",
        url: "https://www.puyallupsd.org/",
        context: "Downtown addresses typically feed Puyallup High School attendance areas — verify by parcel.",
      },
    ],
    thoroughfares: ["Meridian Ave (SR-161)", "Main Ave", "3rd Street SW"],
    landmarks: ["Pioneer Park", "Puyallup Sounder Station", "Washington State Fair Events Center"],
    dispatchCopy:
      "Downtown sits on the valley floor a short hop from our Lake Tapps base via SR-410 → Meridian. Fair-week traffic and Sounder parking change showing windows — we schedule around both.",
    adjacent: [
      {
        name: "South Hill",
        citySlug: "puyallup",
        neighborhoodSlug: "south-hill",
        blurb: "The bench above the valley — newer plats, wider lots, Meridian retail.",
      },
      {
        name: "Clark's Creek",
        citySlug: "puyallup",
        neighborhoodSlug: "clarks-creek",
        blurb: "West of the core — parks, creek buffers, and established lots.",
      },
      {
        name: "Sumner",
        citySlug: "sumner",
        blurb: "Next valley town east — Sounder twin and Main Street comparison set.",
      },
      {
        name: "North Puyallup",
        citySlug: "puyallup",
        neighborhoodSlug: "north-puyallup",
        blurb: "Across the river on the north bank — city and unincorporated parcels side by side.",
      },
    ],
    reviews: [
      {
        author: "Elena P.",
        zip: "98371",
        rating: 5,
        quote:
          "The historic overlay was the whole listing. They pulled permit history, flagged what buyers would ask, and priced the bungalow against downtown streets — not South Hill averages.",
      },
      {
        author: "Marcus T.",
        zip: "98371",
        rating: 5,
        quote:
          "Sounder access was sold with actual commute numbers, not adjectives. We had serious Seattle-commuter traffic from the first weekend.",
      },
    ],
  },
{
    slug: "clarks-creek",
    citySlug: "puyallup",
    name: "Clark's Creek",
    zipCodes: ["98371"],
    geo: { lat: 47.1762, lng: -122.3184 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/67e6a96b499447cc30f637df_1.jpg",
    heroEyebrow: "Puyallup · Clark's Creek",
    introCopy:
      "Clark's Creek is the west-side corridor where parks, riparian buffers, and established lots sit between downtown and Summit. Pricing here is about creek proximity and critical-area diligence, not a citywide median.",
    characteristics: {
      medianHomeYear: "1965 – 1995",
      architecturalStyles: ["Rambler", "Split-level", "Northwest Contemporary"],
      typicalLotSize: "0.20 – 0.50 acres",
      notes:
        "Lots in the Clarks Creek riparian buffer or aquifer-recharge zones can trigger extra review — flag that on title before photos and inspections are booked.",
    },
    communityOrgs: [
      {
        name: "City of Puyallup Parks — Clarks Creek Park",
        url: "https://www.cityofpuyallup.org/Facilities/Facility/Details/Clarks-Creek-Park-21",
        context: "Primary neighborhood park and trail access along the creek corridor.",
      },
      {
        name: "Puyallup School District",
        url: "https://www.puyallupsd.org/",
        context: "Clark's Creek Elementary and related attendance areas — confirm by address.",
      },
    ],
    thoroughfares: ["Pioneer Ave W", "7th Avenue SW", "39th Avenue SW"],
    landmarks: ["Clarks Creek Park", "Clarks Creek Elementary", "Pioneer Park (downtown)"],
    dispatchCopy:
      "From Lake Tapps we reach Clark's Creek via SR-410 into west Puyallup. Park events and school pickup on Pioneer change curb availability — we pad showing times accordingly.",
    adjacent: [
      {
        name: "Downtown Puyallup",
        citySlug: "puyallup",
        neighborhoodSlug: "downtown-puyallup",
        blurb: "Walkable historic core and Sounder access a few minutes east.",
      },
      {
        name: "Summit",
        citySlug: "puyallup",
        neighborhoodSlug: "summit",
        blurb: "West/south bench — mixed city and unincorporated Pierce County streets.",
      },
      {
        name: "South Hill",
        citySlug: "puyallup",
        neighborhoodSlug: "south-hill",
        blurb: "Plateau inventory and Meridian retail above the valley floor.",
      },
    ],
    reviews: [
      {
        author: "Dana & Chris L.",
        zip: "98371",
        rating: 5,
        quote:
          "They caught the critical-area note on our creek-side lot before we listed. That one checklist item saved us a delayed closing.",
      },
      {
        author: "Priya S.",
        zip: "98371",
        rating: 5,
        quote:
          "Buyers kept comparing us to South Hill. The team priced Clark's Creek as Clark's Creek — park access, lot size, and all.",
      },
    ],
  },
{
    slug: "rodesco",
    citySlug: "puyallup",
    name: "Rodesco",
    zipCodes: ["98374"],
    geo: { lat: 47.1694, lng: -122.2436 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67d84788b3b88386e8c24f01_sell%20your%20home%20in%20east%20pierce%20county.jpg",
    heroEyebrow: "Puyallup · Rodesco",
    introCopy:
      "Rodesco is an east-Puyallup pocket of large, tree-covered lots off Shaw Road — late-1970s plats where setbacks, privacy, and acreage logic beat a South Hill subdivision average.",
    characteristics: {
      medianHomeYear: "1978 – 1995",
      architecturalStyles: ["Northwest rambler", "Two-story traditional", "Custom acreage"],
      typicalLotSize: "0.50 – 1.0+ acres",
      notes:
        "Larger lots and mature vegetation are the product. Comp against other Shaw Road acreage, not 0.18-acre South Hill plats.",
    },
    communityOrgs: [
      {
        name: "Puyallup School District",
        url: "https://www.puyallupsd.org/",
        context: "Rodesco streets typically sit in Puyallup SD — verify the exact elementary/high school map.",
      },
      {
        name: "Puyallup Sumner Chamber of Commerce",
        url: "https://www.puyallupsumnerchamber.com/",
        context: "East-side business corridor along Shaw Road and downtown Puyallup.",
      },
    ],
    thoroughfares: ["Shaw Road E", "27th Avenue SE", "39th Avenue SE"],
    landmarks: ["Shaw Road corridor", "Wildwood Park", "Downtown Puyallup"],
    dispatchCopy:
      "Rodesco sits east of downtown via Shaw Road. From Lake Tapps we come in on SR-410 → Shaw, typically inside a 15-minute window for inspections and twilight photography.",
    adjacent: [
      {
        name: "Shawnee Ridge",
        citySlug: "puyallup",
        neighborhoodSlug: "shawnee-ridge",
        blurb: "View lots above the Orting Valley along Shawnee Road E.",
      },
      {
        name: "South Hill",
        citySlug: "puyallup",
        neighborhoodSlug: "south-hill",
        blurb: "Denser plats and retail along Meridian — the comparison set buyers often start with.",
      },
      {
        name: "Downtown Puyallup",
        citySlug: "puyallup",
        neighborhoodSlug: "downtown-puyallup",
        blurb: "Valley-floor core west of Shaw Road.",
      },
    ],
    reviews: [
      {
        author: "Greg H.",
        zip: "98374",
        rating: 5,
        quote:
          "Every other agent wanted to price us like a South Hill tract home. They used Shaw Road acreage comps. We sold without sitting.",
      },
      {
        author: "Nina W.",
        zip: "98374",
        rating: 5,
        quote:
          "The lot and the trees were the story. They photographed it that way and the offers followed.",
      },
    ],
  },
{
    slug: "shawnee-ridge",
    citySlug: "puyallup",
    name: "Shawnee Ridge",
    zipCodes: ["98374"],
    geo: { lat: 47.1458, lng: -122.2412 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/67e6a96b499447cc30f637df_1.jpg",
    heroEyebrow: "Puyallup · Shawnee Ridge",
    introCopy:
      "Shawnee Ridge sits on Shawnee Road E above the Orting Valley — custom homes, Rainier views, and larger lots where HOA timing and view orientation drive value more than bedroom count.",
    characteristics: {
      medianHomeYear: "1995 – 2015",
      architecturalStyles: ["Custom Northwest", "View rambler", "Daylight basement"],
      typicalLotSize: "0.35 – 1.2 acres",
      notes:
        "View corridors and unfinished daylight/ADU space show up in this pocket. Pull HOA resale docs early when a homeowners association applies.",
    },
    communityOrgs: [
      {
        name: "Puyallup School District",
        url: "https://www.puyallupsd.org/",
        context: "Shawnee-area addresses sit in Puyallup SD — confirm elementary and high-school lines.",
      },
      {
        name: "Puyallup Sumner Chamber of Commerce",
        url: "https://www.puyallupsumnerchamber.com/",
        context: "East Pierce business community covering Shawnee Road and downtown.",
      },
    ],
    thoroughfares: ["Shawnee Road E", "Shaw Road E", "128th Street E"],
    landmarks: ["Shawnee Road view corridor", "Orting Valley overlook", "South Hill retail"],
    dispatchCopy:
      "Shawnee Ridge is a short run from Lake Tapps via SR-410 and Shawnee Road E. We time twilight shoots for the Rainier view window and pad for the hill climb on showing days.",
    adjacent: [
      {
        name: "Rodesco",
        citySlug: "puyallup",
        neighborhoodSlug: "rodesco",
        blurb: "Large-lot east Puyallup pocket off Shaw Road.",
      },
      {
        name: "South Hill",
        citySlug: "puyallup",
        neighborhoodSlug: "south-hill",
        blurb: "Broader bench inventory and Meridian amenities.",
      },
      {
        name: "Sumner",
        citySlug: "sumner",
        blurb: "Valley floor and Sounder access north of the ridge.",
      },
      {
        name: "Alderton",
        citySlug: "puyallup",
        neighborhoodSlug: "alderton",
        blurb: "Rural farm valley on SR-162 below the ridge — acreage, wells and septic, and county permitting.",
      },
      {
        name: "Orting",
        citySlug: "orting",
        blurb: "Valley city to the south — Foothills Trail, Orting schools, and lahar planning.",
      },
    ],
    reviews: [
      {
        author: "Lauren & Ben C.",
        zip: "98374",
        rating: 5,
        quote:
          "The view was the asset. They priced orientation and lot, not just square footage, and the right buyers showed up.",
      },
      {
        author: "Alicia M.",
        zip: "98374",
        rating: 5,
        quote:
          "HOA paperwork was in the file before the first showing. Closing did not stall on a resale certificate.",
      },
    ],
  },
{
    slug: "gem-heights",
    citySlug: "puyallup",
    name: "Gem Heights",
    zipCodes: ["98375"],
    geo: { lat: 47.1254, lng: -122.2896 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/67e6a96b499447cc30f637df_1.jpg",
    heroEyebrow: "Puyallup · Gem Heights",
    introCopy:
      "Gem Heights is a South Hill pocket near 176th and Sunrise — 1980s–1990s plats with HOA amenities, Gem Heights Elementary nearby, and a pricing band that should not be blended with downtown 98371.",
    characteristics: {
      medianHomeYear: "1985 – 2000",
      architecturalStyles: ["Two-story traditional", "Rambler", "PNW Craftsman update"],
      typicalLotSize: "0.15 – 0.28 acres",
      notes:
        "Community club amenities (pool/courts where the HOA still operates them) belong in the listing story. Pull the resale packet before going live.",
    },
    communityOrgs: [
      {
        name: "Puyallup School District",
        url: "https://www.puyallupsd.org/",
        context: "Gem Heights Elementary and Emerald Ridge High School corridors — verify by address.",
      },
      {
        name: "City of Puyallup",
        url: "https://www.puyallupwa.gov/",
        context: "Permits and utilities for city-limit parcels on the south bench.",
      },
    ],
    thoroughfares: ["176th Street E", "Sunrise Boulevard", "Gem Heights Drive E"],
    landmarks: ["Gem Heights Elementary", "Emerald Ridge High School", "South Hill retail"],
    dispatchCopy:
      "Gem Heights is the south end of the South Hill bench. From Lake Tapps we run SR-410 → SR-161 / 176th, typically a 20-minute window for inspections and twilight shoots.",
    adjacent: [
      {
        name: "South Hill",
        citySlug: "puyallup",
        neighborhoodSlug: "south-hill",
        blurb: "Parent bench — mall, Meridian, and the wider 98373–98374 comp set.",
      },
      {
        name: "Sunrise",
        citySlug: "puyallup",
        neighborhoodSlug: "sunrise",
        blurb: "Master-planned community along Sunrise Boulevard and 122nd, east of Meridian.",
      },
      {
        name: "Summit",
        citySlug: "puyallup",
        neighborhoodSlug: "summit",
        blurb: "West-side CDP streets with mixed school-district lines.",
      },
      {
        name: "Shawnee Ridge",
        citySlug: "puyallup",
        neighborhoodSlug: "shawnee-ridge",
        blurb: "Larger view lots to the northeast along Shawnee Road E.",
      },
    ],
    reviews: [
      {
        author: "K. Nguyen",
        zip: "98375",
        rating: 5,
        quote:
          "They treated Gem Heights as its own market — HOA, elementary, and 176th access — instead of dumping us into a generic South Hill CMA.",
      },
      {
        author: "Stephanie R.",
        zip: "98375",
        rating: 5,
        quote:
          "Single-story buyers found us because the listing was honest about layout and the HOA amenities. We were under contract in the first stretch.",
      },
    ],
  },
{
    slug: "sunrise",
    citySlug: "puyallup",
    name: "Sunrise",
    zipCodes: ["98374"],
    geo: { lat: 47.0944, lng: -122.2767 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/67e6a96b499447cc30f637df_1.jpg",
    heroEyebrow: "Puyallup · Sunrise",
    introCopy:
      "Sunrise is Pierce County's master-planned community on Puyallup's South Hill — plats between 152nd and 198th, east of Meridian, where school assignment and master-plan rules matter more than a citywide median.",
    characteristics: {
      medianHomeYear: "1990s – 2020s",
      architecturalStyles: ["Single-family", "Townhome", "Multi-family"],
      typicalLotSize: "Varies by plat — confirm dimensions on the parcel",
      notes:
        "Pierce County's Sunrise master plan covers the tract between 152nd and 198th east of Meridian. Single-family courts, boulevard frontage, and multi-family parcels are related but not identical comps. Pull the county development agreement, critical-area notes, and any association resale packet for the specific division.",
    },
    communityOrgs: [
      {
        name: "Pierce County — Sunrise Master Planned Community",
        url: "https://www.piercecountywa.gov/5716/Sunrise",
        context:
          "Development agreement, critical-area and sewer maps, and phase status for the South Hill master plan.",
      },
      {
        name: "Puyallup School District",
        url: "https://www.puyallupsd.org/",
        context:
          "Emerald Ridge and Glacier View sit on the district's Sunrise campus — verify elementary and secondary assignment by address. Some edge plats are in Orting schools.",
      },
    ],
    thoroughfares: [
      "Sunrise Boulevard / Sunrise Parkway E",
      "122nd Avenue E",
      "152nd Street E",
      "184th Street E",
      "Meridian Ave E (SR-161)",
    ],
    landmarks: [
      "Emerald Ridge High School",
      "Glacier View Junior High",
      "Sunrise Boulevard parks",
      "122nd Avenue E corridor",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Sunrise via SR-410 into Meridian (SR-161), then Sunrise Boulevard and 122nd Avenue East. School pickup on 184th and arterial work on 122nd can change curb space — we pad showing times accordingly.",
    adjacent: [
      {
        name: "South Hill",
        citySlug: "puyallup",
        neighborhoodSlug: "south-hill",
        blurb: "Parent bench — Meridian retail, Bradley Lake, and the wider 98373–98375 comp set.",
      },
      {
        name: "Gem Heights",
        citySlug: "puyallup",
        neighborhoodSlug: "gem-heights",
        blurb: "Established South Hill pocket near 176th and Sunrise Boulevard.",
      },
      {
        name: "Shawnee Ridge",
        citySlug: "puyallup",
        neighborhoodSlug: "shawnee-ridge",
        blurb: "View lots above the Orting Valley along Shawnee Road E.",
      },
      {
        name: "Puyallup (City)",
        citySlug: "puyallup",
        blurb: "Parent hub — downtown, South Hill, and the rest of the Puyallup desk.",
      },
    ],
    reviews: [],
  },
{
    slug: "summit",
    citySlug: "puyallup",
    name: "Summit",
    zipCodes: ["98373", "98371"],
    geo: { lat: 47.1694, lng: -122.3756 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/67e5f1f692b6e8f42f5bf2a0_1.jpg",
    heroEyebrow: "Puyallup · Summit",
    introCopy:
      "Summit is the west-side CDP between Puyallup and Tacoma — mixed city and unincorporated streets where school district (Puyallup vs Franklin Pierce) and sewer vs septic can change a sale more than paint color.",
    characteristics: {
      medianHomeYear: "1960 – 1990",
      architecturalStyles: ["Rambler", "Split-level", "Updated mid-century"],
      typicalLotSize: "0.20 – 0.50 acres",
      notes:
        "Confirm city vs unincorporated Pierce County, then school district and septic/sewer, before setting list price. Those three facts are the Summit underwriting.",
    },
    communityOrgs: [
      {
        name: "Puyallup School District",
        url: "https://www.puyallupsd.org/",
        context: "Part of Summit sits in Puyallup SD — never assume from the postal city.",
      },
      {
        name: "Franklin Pierce Schools",
        url: "https://www.fpschools.org/",
        context: "Much of the Summit CDP feeds Franklin Pierce — verify elementary and high school by parcel.",
      },
    ],
    thoroughfares: ["Canyon Road E", "112th Street E", "66th Avenue E"],
    landmarks: ["Summit-Waller corridor", "Clarks Creek Park (east)", "South Hill / Meridian retail"],
    dispatchCopy:
      "Summit sits west of the South Hill bench toward Tacoma. We dispatch via SR-410 / Canyon Road; unincorporated addresses can mean different permit desks, so we confirm jurisdiction on the first walkthrough.",
    adjacent: [
      {
        name: "Clark's Creek",
        citySlug: "puyallup",
        neighborhoodSlug: "clarks-creek",
        blurb: "Parks and established Puyallup city lots just east.",
      },
      {
        name: "South Hill",
        citySlug: "puyallup",
        neighborhoodSlug: "south-hill",
        blurb: "Plateau retail and denser plats east of Canyon Road.",
      },
      {
        name: "Tacoma",
        citySlug: "tacoma",
        blurb: "Western neighbor — different permit desk and buyer pool.",
      },
      {
        name: "North End",
        citySlug: "tacoma",
        neighborhoodSlug: "north-end",
        blurb: "Tacoma's Point Defiance / Proctor corridor — denser urban stock and park-oriented living.",
      },
    ],
    reviews: [
      {
        author: "Heather J.",
        zip: "98373",
        rating: 5,
        quote:
          "They mapped school district and septic before we priced. That is the whole Summit conversation, and they had it on day one.",
      },
      {
        author: "Omar F.",
        zip: "98371",
        rating: 5,
        quote:
          "We sit on the Puyallup–Tacoma line. They marketed the commute and the jurisdiction accurately. No surprises in escrow.",
      },
    ],
  },
{
    slug: "north-puyallup",
    citySlug: "puyallup",
    name: "North Puyallup",
    // No ZIP filter: the North Puyallup CDP uses Puyallup mail, but its ZIP
    // (98372) also covers other parts of Puyallup, so a ZIP filter would label
    // non-North-Puyallup homes as local. The listings block shows Puyallup-wide
    // inventory with the existing scope note.
    zipCodes: [],
    // Geo anchor: North Puyallup CDP (GNIS / Wikipedia). Not a boundary.
    geo: { lat: 47.2014, lng: -122.2742 },
    heroImage: "/blog/craftsman-home-in-evergreen-trees.webp",
    heroEyebrow: "Puyallup · North Puyallup",
    introCopy:
      "North Puyallup is the north bank of the Puyallup River across the SR-167 / North Meridian bridges from downtown — a census-designated place of about two square miles where city and unincorporated parcels sit close together, so jurisdiction, flood-map status, and school assignment get checked parcel by parcel.",
    characteristics: {
      medianHomeYear: "Varies by street — confirm with the Pierce County Assessor-Treasurer",
      architecturalStyles: ["Single-family homes of mixed eras (confirm era and style by parcel)"],
      typicalLotSize: "Varies by parcel — confirm with the Pierce County Assessor-Treasurer",
      notes:
        "The North Puyallup census-designated place counted 1,837 residents in 2020 and is unincorporated, but nearby north-of-river streets can sit inside Puyallup city limits — confirm whether permits run through the City of Puyallup or Pierce County before marketing ADU or lot potential. Parcels near the river should get a FEMA flood-map check early. Confirm school assignment by address with the Puyallup School District.",
    },
    communityOrgs: [
      {
        name: "City of Puyallup Development & Permitting Services",
        url: "https://www.puyallupwa.gov/2438/Development-Permitting-Services",
        context: "Permits and zoning for parcels inside Puyallup city limits.",
      },
      {
        name: "Pierce County Development Center",
        url: "https://www.piercecountywa.gov/applyforapermit",
        context: "Permits and zoning for unincorporated parcels, including the North Puyallup CDP.",
      },
      {
        name: "Puyallup School District",
        url: "https://www.puyallupsd.org/",
        context: "Confirm school assignment by address with the district.",
      },
      {
        name: "FEMA Flood Map Service Center",
        url: "https://msc.fema.gov/portal/home",
        context: "Official flood-zone maps for parcels near the Puyallup River.",
      },
      {
        name: "HistoryLink — Meridian Street Bridge (Puyallup)",
        url: "https://www.historylink.org/File/20414",
        context: "History of the 1925 Puyallup River bridge on Meridian, replaced by a new SR-167 northbound span in 2015.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, assessed value, and property-tax records.",
      },
    ],
    thoroughfares: [
      "N Meridian / SR-167 (Puyallup River bridges)",
      "Meridian Ave E (SR-161) north toward Edgewood",
    ],
    landmarks: [
      "Puyallup River",
      "SR-167 Puyallup River bridges at Meridian",
      "Puyallup Riverwalk Trail (across the river)",
      "Downtown Puyallup",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach North Puyallup via SR-410 and SR-167, crossing into the valley at Meridian. River-crossing traffic at Meridian builds at peak hours, so we plan showing windows and photo shoots around it.",
    adjacent: [
      {
        name: "Downtown Puyallup",
        citySlug: "puyallup",
        neighborhoodSlug: "downtown-puyallup",
        blurb: "Historic valley-floor core across the river — Craftsman streets, Pioneer Park, and Sounder access.",
      },
      {
        name: "Puyallup (City)",
        citySlug: "puyallup",
        blurb: "Parent hub — downtown, South Hill, Alderton, and the rest of the Puyallup desk.",
      },
      {
        name: "Edgewood",
        citySlug: "edgewood",
        blurb: "Plateau city to the north up Meridian — larger lots and its own city permitting.",
      },
      {
        name: "Jovita",
        citySlug: "edgewood",
        neighborhoodSlug: "jovita",
        blurb: "Edgewood streets along Jovita Boulevard E and the Interurban Trail — a plateau pocket with city permits and trail access north of the valley.",
      },
      {
        name: "Sumner",
        citySlug: "sumner",
        blurb: "Next valley town to the east — Main Street, Sounder, and floodplain diligence of its own.",
      },
    ],
    reviews: [],
  },
{
    slug: "alderton",
    citySlug: "puyallup",
    name: "Alderton",
    // No ZIP filter: Alderton addresses use Puyallup 98374 mail, but 98374
    // also covers much of east Puyallup, so a ZIP filter would label
    // non-Alderton homes as local. The listings block shows Puyallup-wide
    // inventory with the existing scope note.
    zipCodes: [],
    // Geo anchor: Alderton CDP (GNIS / Wikipedia). Not a boundary.
    geo: { lat: 47.1789, lng: -122.2367 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/67e6a96b499447cc30f637df_1.jpg",
    heroEyebrow: "Puyallup · Alderton",
    introCopy:
      "Alderton is the Puyallup River Valley farm community on SR-162 between Puyallup, Sumner, and Orting. Pierce County's Alderton-McMillin Community Plan keeps it rural — farmland, larger parcels, floodplain and volcanic-hazard limits — around a crossroads at 96th Street East that dates to the early 1900s.",
    characteristics: {
      medianHomeYear: "Varies by parcel — confirm with the Pierce County Assessor-Treasurer",
      architecturalStyles: [
        "Farmhouses and rural homes on acreage",
        "Manufactured homes, including in established mobile home parks",
      ],
      typicalLotSize:
        "Mostly larger rural parcels — when the community plan was adopted, nearly 80% of the plan area was in parcels of five acres or more. Confirm by parcel.",
      notes:
        "Alderton is unincorporated, so zoning and permits run through Pierce County, and the Alderton-McMillin Community Plan caps residential density in its Agricultural Resource Land and Rural Farm zones at one home per 10 acres (with a clustering option on 20+ acre properties). Flooding, high water tables, wetlands, and volcanic hazards limit development on the valley floor — pull FEMA flood maps and county critical-area data early. Wells and septic are common; confirm both. The plan area is split among the Puyallup, Sumner-Bonney Lake, and Orting school districts, so confirm assignment by address.",
    },
    communityOrgs: [
      {
        name: "Pierce County — Alderton-McMillin Community Plan",
        url: "https://www.piercecountywa.gov/929/Alderton-McMillin",
        context: "County community plan first adopted December 11, 2007, focused on keeping the valley rural and farmable.",
      },
      {
        name: "Pierce County Development Center",
        url: "https://www.piercecountywa.gov/applyforapermit",
        context: "Permits, zoning, and site development for unincorporated Alderton parcels.",
      },
      {
        name: "Pierce County Parks — Foothills Trail (East Puyallup to McMillin)",
        url: "https://www.piercecountywa.gov/2339/East-Puyallup-to-McMillin",
        context: "Rail-with-trail section starting at the East Puyallup Trailhead, 13810 80th Street East.",
      },
      {
        name: "Puyallup School District",
        url: "https://www.puyallupsd.org/",
        context: "One of three districts serving the plan area — confirm assignment by address.",
      },
      {
        name: "Sumner-Bonney Lake School District",
        url: "https://www.sumnersd.org/",
        context: "One of three districts serving the plan area — confirm assignment by address.",
      },
      {
        name: "Orting School District",
        url: "https://www.ortingschools.org/district/about-our-district",
        context: "One of three districts serving the plan area — confirm assignment by address.",
      },
      {
        name: "Pierce County — Mount Rainier Active Volcano",
        url: "https://www.piercecountywa.gov/3730/Mount-Rainier-Active-Volcano",
        context: "Lahar hazard maps, alerts, and evacuation guidance for the Puyallup River Valley.",
      },
    ],
    thoroughfares: [
      "SR-162 (Pioneer Way E / Orting Hwy E)",
      "96th St E",
      "80th St E",
      "Riverside Rd E",
      "Military Rd E",
      "128th St E",
    ],
    landmarks: [
      "Alderton School (1915, National Register of Historic Places)",
      "Alderton Store",
      "Foothills Trail — East Puyallup Trailhead",
      "Riverside Park",
      "Puyallup River",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Alderton down through Sumner and onto SR-162 toward Orting. The county plan notes daily SR-162 congestion and farm machinery on valley roads, so we time showings and photography around peak traffic and plan for gravel drives and limited parking on rural parcels.",
    adjacent: [
      {
        name: "Puyallup (City)",
        citySlug: "puyallup",
        blurb: "Parent hub — downtown, South Hill, North Puyallup, and city-utility neighborhoods up the valley.",
      },
      {
        name: "Orting",
        citySlug: "orting",
        blurb: "Valley city to the south on SR-162 — city water and sewer, the Foothills Trail, and Orting schools.",
      },
      {
        name: "Sumner",
        citySlug: "sumner",
        blurb: "Valley city to the north — Main Street, Sounder, and in-city utilities.",
      },
      {
        name: "Shawnee Ridge",
        citySlug: "puyallup",
        neighborhoodSlug: "shawnee-ridge",
        blurb: "Custom homes and Rainier-view lots on the ridge above the valley floor.",
      },
    ],
    reviews: [],
  },
{
    slug: "tehaleh",
    citySlug: "bonney-lake",
    name: "Tehaleh",
    zipCodes: ["98391"],
    geo: { lat: 47.1242, lng: -122.1175 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67e16372192203004a84a865_We%20Help%20You%20Sell%20Your%20Home%20-%20Pierce%20County.jpg",
    heroEyebrow: "Bonney Lake · Tehaleh",
    introCopy:
      "Tehaleh is a planned community of more than 4,000 acres above Bonney Lake — newer construction, mature trail systems, and an active HOA. Selling here is as much about resale-certificate timing as it is about listing photos.",
    characteristics: {
      medianHomeYear: "2014 – 2022",
      architecturalStyles: ["Modern Farmhouse", "Northwest Craftsman", "Two-story Traditional"],
      typicalLotSize: "0.10 – 0.25 acres (most lots); 0.5+ on premium sections",
      notes:
        "Builder warranties from the original Newland-era construction may still be active on homes under 10 years old — we verify and disclose during the pre-list audit.",
    },
    communityOrgs: [
      {
        name: "Tehaleh",
        url: "https://www.tehaleh.com/",
        context: "Master-plan developer and primary community resource for residents.",
      },
      {
        name: "Sumner-Bonney Lake School District",
        url: "https://www.sumnersd.org/",
        context: "Tehaleh-area students attend Donald Eismann Elementary and feed into Bonney Lake HS.",
      },
    ],
    thoroughfares: ["214th Avenue E", "SR-410", "South Prairie Road E"],
    landmarks: ["The Post (Tehaleh community center)", "Discovery Park", "Tehaleh Trails System"],
    dispatchCopy:
      "From our Lake Tapps base our crews reach Tehaleh in under 12 minutes via 214th Avenue E. We schedule photo and twilight shoots around the community's traffic-calming patterns and HOA quiet hours.",
    adjacent: [
      {
        name: "Bonney Lake (City)",
        citySlug: "bonney-lake",
        blurb: "Parent city — lakefront and commercial corridor on SR-410.",
      },
      {
        name: "Sky Island",
        citySlug: "bonney-lake",
        neighborhoodSlug: "sky-island",
        blurb: "Established plateau view pocket — HOA design review when Tehaleh trail living is not the fit.",
      },
      {
        name: "Panorama West",
        citySlug: "bonney-lake",
        neighborhoodSlug: "panorama-west",
        blurb: "View-centric HOA pocket off Sky Island Drive — Orting Valley outlooks when Tehaleh trail living is not the fit.",
      },
      {
        name: "Sumner",
        citySlug: "sumner",
        blurb: "Sumner Valley to the northwest — Sounder commuter access.",
      },
      {
        name: "Lake Tapps",
        citySlug: "lake-tapps",
        blurb: "Reservoir waterfront sibling — dock lifestyle when master-planned plateau living is not the product.",
      },
      {
        name: "Prairie Ridge",
        citySlug: "bonney-lake",
        neighborhoodSlug: "prairie-ridge",
        blurb: "Unincorporated plateau community just north of Tehaleh — established association streets and county permits rather than a master-planned plat.",
      },
    ],
    reviews: [
      {
        author: "Anika R.",
        zip: "98391",
        rating: 5,
        quote:
          "Tehaleh has its own pricing logic — builder spec vs. resale, HOA timing, school cutoff dates. They knew all of it. We listed Thursday, had multiple offers Sunday, signed Monday.",
      },
      {
        author: "Jordan M.",
        zip: "98391",
        rating: 5,
        quote:
          "They walked the resale certificate request through with the HOA office for us. Closing happened on schedule because of that single piece of legwork.",
      },
    ],
  },
{
    slug: "sky-island",
    citySlug: "bonney-lake",
    name: "Sky Island",
    zipCodes: ["98391"],
    geo: { lat: 47.1775, lng: -122.1665 },
    heroImage:
      "/blog/modern-home-driveway-at-sunset.webp",
    heroEyebrow: "Bonney Lake · Sky Island",
    introCopy:
      "Bonney Lake's Sky Island is the established plateau view pocket in ZIP 98391 — Rainier and valley outlooks, HOA design review, and micro-neighborhood comps that a citywide Bonney Lake average misses.",
    characteristics: {
      medianHomeYear: "1997 – 2008",
      architecturalStyles: ["Two-story Traditional", "Northwest Craftsman", "Contemporary update", "Split-level"],
      typicalLotSize: "0.15 – 0.30 acres",
      notes:
        "Sky Island carries an active HOA with architectural control, common-area amenities (clubhouse, playground, nature trails), and view-sensitive landscaping expectations. Pull CC&Rs, ACC guidelines, dues, and any special assessments early — treat resale-document timing like a closing path, not an afterthought. View lots and interior streets are related but not identical micro-comp sets.",
    },
    communityOrgs: [
      {
        name: "Sky Island HOA",
        url: "https://skyislandhoa.frontsteps.net/about/",
        context: "Governing association for design review, common areas, and community standards.",
      },
      {
        name: "Sumner-Bonney Lake School District",
        url: "https://www.sumnersd.org/",
        context: "Sky Island attendance pathways — verify elementary and secondary assignment by parcel.",
      },
    ],
    thoroughfares: ["176th Avenue E", "104th Street E", "SR-410", "214th Avenue E"],
    landmarks: [
      "Sky Island overlook / Rainier view corridors",
      "Sky Island HOA clubhouse & trails",
      "Allan Yorke Park (lake access)",
      "Bonney Lake Pierce County Library",
      "SR-410 retail corridor",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Bonney Lake's Sky Island via SR-410 into the 176th Avenue E / 104th Street E grid, typically inside a 10–20 minute window for inspections and twilight photography. School pickup and weekend lake traffic toward Allan Yorke can change showing curb availability — we pad schedules accordingly.",
    adjacent: [
      {
        name: "Bonney Lake (City)",
        citySlug: "bonney-lake",
        blurb: "Parent hub — SR-410 retail, Tehaleh, and Lake Tapps shoreline pockets on the same East Pierce desk.",
      },
      {
        name: "Tehaleh",
        citySlug: "bonney-lake",
        neighborhoodSlug: "tehaleh",
        blurb: "Newer master-planned sibling — trail amenities and builder-spec comps when Sky Island view living is not the fit.",
      },
      {
        name: "Panorama West",
        citySlug: "bonney-lake",
        neighborhoodSlug: "panorama-west",
        blurb: "Neighboring view HOA pocket off Sky Island Drive — Orting Valley outlooks when Sky Island street comps are not the fit.",
      },
      {
        name: "Panorama Heights",
        citySlug: "bonney-lake",
        neighborhoodSlug: "panorama-heights",
        blurb: "Neighboring early-2000s PUD on 176th–181st — cul-de-sac courts when Sky Island view living is not the fit.",
      },
      {
        name: "Lake Tapps",
        citySlug: "lake-tapps",
        blurb: "Reservoir waterfront and island sibling — dock lifestyle when inland plateau views are not the product.",
      },
      {
        name: "Sumner",
        citySlug: "sumner",
        blurb: "Valley neighbor below the plateau — Sounder Sumner and Bridge Hill comps for commute shoppers.",
      },
      {
        name: "Bridge Hill",
        citySlug: "sumner",
        neighborhoodSlug: "bridge-hill",
        blurb: "Sumner's bluff pocket — established view lots when Bonney Lake plateau HOA living is not the fit.",
      },
      {
        name: "Puyallup",
        citySlug: "puyallup",
        blurb: "Valley and South Hill alternative — downtown Sounder and hillside comps across the East Pierce corridor.",
      },
      {
        name: "Auburn",
        citySlug: "auburn",
        blurb: "South King neighbor via SR-410 / SR-167 — Lea Hill campus-adjacent comps for cross-county shoppers.",
      },
      {
        name: "Lea Hill",
        citySlug: "auburn",
        neighborhoodSlug: "lea-hill",
        blurb: "Auburn's Green River College bench — hillside residential when Bonney Lake plateau living is not the fit.",
      },
    ],
    reviews: [
      {
        author: "Kara & Ben T.",
        zip: "98391",
        rating: 5,
        quote:
          "They priced us against Sky Island view streets — not a Bonney Lake average — and had the HOA packet requested before photos. Escrow stayed clean.",
      },
      {
        author: "Luis M.",
        zip: "98391",
        rating: 5,
        quote:
          "Rainier views were sold as real daily life, not fluff. School boundaries and ACC exterior rules were confirmed early, and buyers understood the plateau tradeoffs.",
      },
    ],
  },
{
    slug: "panorama-west",
    citySlug: "bonney-lake",
    name: "Panorama West",
    zipCodes: ["98391"],
    geo: { lat: 47.1715, lng: -122.1685 },
    heroImage:
      "/blog/modern-home-driveway-at-sunset.webp",
    heroEyebrow: "Bonney Lake · Panorama West",
    introCopy:
      "Bonney Lake's Panorama West is the view-centric HOA pocket off Sky Island Drive in ZIP 98391 — Orting Valley outlooks, mid-2010s DR Horton stock, and micro-neighborhood comps that a citywide Bonney Lake average misses.",
    characteristics: {
      medianHomeYear: "2013 – 2014",
      architecturalStyles: ["Two-story Traditional", "Northwest Craftsman", "Contemporary update"],
      typicalLotSize: "0.20 – 0.30 acres",
      notes:
        "Panorama West carries an active HOA with architectural control, common-area park amenities, and view-sensitive landscaping expectations. Pull CC&Rs, ACC guidelines, dues, and any special assessments early — treat resale-document timing like a closing path, not an afterthought. West-facing view lots and interior streets are related but not identical micro-comp sets. Housing stock is predominantly mid-2010s DR Horton construction.",
    },
    communityOrgs: [
      {
        name: "Panorama West HOA",
        url: "https://www.panoramawesthoa.org/",
        context: "Governing association for design review, common areas, and community standards (J & M Property Management).",
      },
      {
        name: "Sumner-Bonney Lake School District",
        url: "https://www.sumnersd.org/",
        context: "Panorama West attendance pathways — verify elementary and secondary assignment by parcel.",
      },
    ],
    thoroughfares: ["Sky Island Drive E", "174th Avenue E", "111th Street E", "Rhodes Lake Road E", "SR-410"],
    landmarks: [
      "Panorama West / Orting Valley view corridors",
      "Panorama West HOA park amenities",
      "Allan Yorke Park (lake access)",
      "Bonney Lake Pierce County Library",
      "SR-410 retail corridor",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Bonney Lake's Panorama West via SR-410 into Sky Island Drive E and the 174th Avenue E grid, typically inside a 10–20 minute window for inspections and twilight photography. School pickup and weekend lake traffic toward Allan Yorke can change showing curb availability — we pad schedules accordingly.",
    adjacent: [
      {
        name: "Bonney Lake (City)",
        citySlug: "bonney-lake",
        blurb: "Parent hub — SR-410 retail, Tehaleh, and Lake Tapps shoreline pockets on the same East Pierce desk.",
      },
      {
        name: "Sky Island",
        citySlug: "bonney-lake",
        neighborhoodSlug: "sky-island",
        blurb: "Neighboring established plateau view pocket — HOA design review when Panorama West DR Horton stock is not the fit.",
      },
      {
        name: "Panorama Heights",
        citySlug: "bonney-lake",
        neighborhoodSlug: "panorama-heights",
        blurb: "Neighboring early-2000s PUD immediately east on 176th–181st — cul-de-sac courts when Panorama West view living is not the fit.",
      },
      {
        name: "Tehaleh",
        citySlug: "bonney-lake",
        neighborhoodSlug: "tehaleh",
        blurb: "Newer master-planned sibling — trail amenities and builder-spec comps when Panorama West view living is not the fit.",
      },
      {
        name: "Lake Tapps",
        citySlug: "lake-tapps",
        blurb: "Reservoir waterfront and island sibling — dock lifestyle when inland plateau views are not the product.",
      },
      {
        name: "Sumner",
        citySlug: "sumner",
        blurb: "Valley neighbor below the plateau — Sounder Sumner and Bridge Hill comps for commute shoppers.",
      },
      {
        name: "Bridge Hill",
        citySlug: "sumner",
        neighborhoodSlug: "bridge-hill",
        blurb: "Sumner's bluff pocket — established view lots when Bonney Lake plateau HOA living is not the fit.",
      },
      {
        name: "Puyallup",
        citySlug: "puyallup",
        blurb: "Valley and South Hill alternative — downtown Sounder and hillside comps across the East Pierce corridor.",
      },
      {
        name: "Auburn",
        citySlug: "auburn",
        blurb: "South King neighbor via SR-410 / SR-167 — Lea Hill campus-adjacent comps for cross-county shoppers.",
      },
      {
        name: "Lea Hill",
        citySlug: "auburn",
        neighborhoodSlug: "lea-hill",
        blurb: "Auburn's Green River College bench — hillside residential when Bonney Lake plateau living is not the fit.",
      },
    ],
    reviews: [
      {
        author: "Megan & Tyler R.",
        zip: "98391",
        rating: 5,
        quote:
          "They priced us against Panorama West view streets — not a Bonney Lake average — and had the HOA packet requested before photos. Escrow stayed clean.",
      },
      {
        author: "Omar S.",
        zip: "98391",
        rating: 5,
        quote:
          "Orting Valley views were sold as real daily life, not fluff. School boundaries and ACC exterior rules were confirmed early, and buyers understood the plateau tradeoffs.",
      },
    ],
  },
{
    slug: "quiet-water",
    citySlug: "bonney-lake",
    name: "Quiet Water",
    zipCodes: ["98391"],
    geo: { lat: 47.2323, lng: -122.139 },
    heroImage:
      "/blog/modern-home-driveway-at-sunset.webp",
    heroEyebrow: "Bonney Lake · Quiet Water",
    introCopy:
      "Quiet Water is the 159-home HOA pocket east of 214th Avenue E near Lake Tapps — pasture, woods, wetlands, Dieringer schools, and micro-comps that a citywide Bonney Lake average misses.",
    characteristics: {
      medianHomeYear: "2004 – 2008",
      architecturalStyles: ["Two-story Traditional", "Northwest Craftsman", "Contemporary update", "Split-level"],
      typicalLotSize: "0.18 – 0.35 acres",
      notes:
        "Quiet Water sits in unincorporated Pierce County with an active HOA, common-area park amenities, and no through traffic east of 214th Avenue E. Pull CC&Rs, ACC guidelines, dues, and any special assessments early — treat resale-document timing like a closing path. Rainier-view lots and interior wetland-edge streets are related but not identical micro-comp sets. Confirm Pierce County permitting jurisdiction before pricing remodel scope into list price.",
    },
    communityOrgs: [
      {
        name: "Quiet Water HOA",
        url: "https://quietwaterhoa.org/about/",
        context: "Governing association for design standards, common areas, and community documents.",
      },
      {
        name: "Dieringer School District",
        url: "https://www.dieringer.wednet.edu/",
        context: "Quiet Water attendance pathways for preschool through eighth grade — verify elementary and middle by parcel; high school typically continues into Sumner-Bonney Lake.",
      },
    ],
    thoroughfares: ["Quiet Water Loop E", "214th Avenue E", "215th Avenue E", "SR-410"],
    landmarks: [
      "Quiet Water neighborhood park",
      "Pasture / wetland common areas",
      "Allan Yorke Park (lake access)",
      "Dieringer Heights Elementary",
      "SR-410 retail corridor",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Quiet Water via 214th Avenue E into Quiet Water Loop E, typically inside a 10–20 minute window for inspections and twilight photography. School pickup and weekend lake traffic toward Allan Yorke can change showing curb availability — we pad schedules accordingly.",
    adjacent: [
      {
        name: "Bonney Lake (City)",
        citySlug: "bonney-lake",
        blurb: "Parent hub — SR-410 retail and the plateau desk for buyers comparing this inland Lake Tapps pocket with city services.",
      },
      {
        name: "Lake Tapps",
        citySlug: "lake-tapps",
        blurb: "Reservoir and island neighborhoods just west of 214th — dock lifestyle when Quiet Water's inland HOA pocket is not the fit.",
      },
    ],
    reviews: [
      {
        author: "Dana & Chris H.",
        zip: "98391",
        rating: 5,
        quote:
          "They priced us against Quiet Water streets — not a Bonney Lake average — and flagged the unincorporated Pierce County permit path before photos. Escrow stayed clean.",
      },
      {
        author: "Priya N.",
        zip: "98391",
        rating: 5,
        quote:
          "Dieringer schools and the no-through-traffic layout were sold as real daily life, not fluff. HOA docs and wetland-edge notes were confirmed early, and buyers understood the tradeoffs.",
      },
    ],
  },
{
    slug: "panorama-heights",
    citySlug: "bonney-lake",
    name: "Panorama Heights",
    zipCodes: ["98391"],
    geo: { lat: 47.157, lng: -122.1916 },
    heroImage:
      "/blog/modern-home-driveway-at-sunset.webp",
    heroEyebrow: "Bonney Lake · Panorama Heights",
    introCopy:
      "Bonney Lake's Panorama Heights is the early-2000s PUD pocket off Veterans Memorial and Angeline in ZIP 98391 — cul-de-sac plats, neighborhood parks, and micro-neighborhood comps that a citywide Bonney Lake average misses.",
    characteristics: {
      medianHomeYear: "2000 – 2004",
      architecturalStyles: ["Rambler", "Two-story Traditional", "Northwest Craftsman", "Contemporary update"],
      typicalLotSize: "0.15 – 0.30 acres",
      notes:
        "Panorama Heights is a multi-phase PUD with an active HOA managed through J&M Property Management, common-area park amenities, and cul-de-sac court patterns. Pull CC&Rs, ACC guidelines, dues, and any special assessments early — confirm the correct phase association packet for the parcel. Corner lots, interior courts, and view-oriented streets are related but not identical micro-comp sets. Housing stock is predominantly early-2000s construction, including Riverside Homes product in some phases.",
    },
    communityOrgs: [
      {
        name: "Panorama Heights PUD HOA (J&M Management)",
        url: "https://jandmmanagement.com/",
        context: "Governing association management for design review, common areas, resale certificates, and community standards.",
      },
      {
        name: "Sumner-Bonney Lake School District",
        url: "https://www.sumnersd.org/",
        context: "Panorama Heights attendance pathways — verify elementary and secondary assignment by parcel.",
      },
    ],
    thoroughfares: [
      "176th Avenue E",
      "181st Avenue Place E",
      "109th Street Court E",
      "110th Street Court E",
      "111th Street Court E",
      "Angeline Road E",
      "SR-410",
    ],
    landmarks: [
      "Panorama Heights neighborhood parks / play areas",
      "109th–111th Street Court E grid",
      "Allan Yorke Park (lake access)",
      "Bonney Lake Pierce County Library",
      "SR-410 retail corridor",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Bonney Lake's Panorama Heights via SR-410 into the 176th–181st Avenue E and 109th–111th Street Court E grid, typically inside a 10–20 minute window for inspections and twilight photography. School pickup and weekend lake traffic toward Allan Yorke can change showing curb availability — we pad schedules accordingly.",
    adjacent: [
      {
        name: "Bonney Lake (City)",
        citySlug: "bonney-lake",
        blurb: "Parent hub — SR-410 retail and the plateau desk for this early-2000s PUD.",
      },
      {
        name: "Sky Island",
        citySlug: "bonney-lake",
        neighborhoodSlug: "sky-island",
        blurb: "Neighboring established plateau view pocket immediately north — HOA design review when Panorama Heights courts are not the fit.",
      },
      {
        name: "Panorama West",
        citySlug: "bonney-lake",
        neighborhoodSlug: "panorama-west",
        blurb: "Neighboring view HOA pocket immediately west on 174th — Orting Valley outlooks when Panorama Heights cul-de-sacs are not the fit.",
      },
    ],
    reviews: [
      {
        author: "Rachel & Drew P.",
        zip: "98391",
        rating: 5,
        quote:
          "They priced us against Panorama Heights courts — not a Bonney Lake average — and had the J&M HOA packet requested before photos. Escrow stayed clean.",
      },
      {
        author: "Nate L.",
        zip: "98391",
        rating: 5,
        quote:
          "The cul-de-sac parks and the 109th–111th street grid were sold as real daily life, not fluff. School boundaries and phase HOA docs were confirmed early.",
      },
    ],
  },
{
    slug: "prairie-ridge",
    citySlug: "bonney-lake",
    name: "Prairie Ridge",
    // ZIP 98391 is the Bonney Lake mailing ZIP used by the association
    // (14205 215th Ave E) and Liberty Ridge Elementary. The same ZIP also
    // covers in-city Bonney Lake, Tehaleh, and other plateau streets, so the
    // listings block shows 98391 inventory with the existing scope note.
    zipCodes: ["98391"],
    // Geo anchor: "Prairie Ridge" place node, OpenStreetMap Nominatim. Not a boundary.
    geo: { lat: 47.1376017, lng: -122.1487261 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67e16372192203004a84a865_We%20Help%20You%20Sell%20Your%20Home%20-%20Pierce%20County.jpg",
    heroEyebrow: "Bonney Lake · Prairie Ridge",
    introCopy:
      "Prairie Ridge is an unincorporated census-designated place just south of Bonney Lake — Prairie Ridge Drive E and 215th Avenue E, the Prairie Ridge Maintenance Co association, Liberty Ridge Elementary, and county permit rules, where street-level comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "Varies by street — the association notes roads in the plat were deeded to Pierce County in the 1960s; confirm year built with the Pierce County Assessor-Treasurer",
      architecturalStyles: ["Suburban single-family (era and style vary by address)"],
      typicalLotSize: "Varies by street — confirm with the Pierce County Assessor-Treasurer",
      notes:
        "Prairie Ridge is unincorporated, so zoning, permits, and site development run through Pierce County, not the City of Bonney Lake. Many lots are in the Prairie Ridge Maintenance Co association, which manages common areas and collects an annual assessment — confirm whether a parcel is in the association and review current dues, covenants, and resale documents. Confirm water, sewer or septic, and school assignment for each address.",
    },
    communityOrgs: [
      {
        name: "Prairie Ridge Maintenance Co",
        url: "https://www.prmchoa.com/",
        context: "Homeowners association for lots in the Prairie Ridge plat, with a recreation hall and community service center at 14205 215th Avenue E.",
      },
      {
        name: "Liberty Ridge Elementary — Sumner-Bonney Lake School District",
        url: "https://lre.sumnersd.org/",
        context: "District elementary at 12202 209th Avenue Court E — confirm every school assignment by address with the district's boundary maps.",
      },
      {
        name: "Pierce County Parks — Foothills Trail",
        url: "https://www.piercecountywa.gov/foothills",
        context: "Regional trail toward South Prairie and Buckley, near the downhill edge of the ridge and South Prairie Creek.",
      },
      {
        name: "Pierce County Planning & Public Works",
        url: "https://www.piercecountywa.gov/91/Planning-Public-Works",
        context: "Permits, site development, and zoning for unincorporated Prairie Ridge parcels.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, year built, assessed value, and property-tax records for Prairie Ridge parcels.",
      },
    ],
    thoroughfares: [
      "Prairie Ridge Dr E",
      "215th Ave E",
      "128th St E",
      "214th Ave E",
      "209th Ave Ct E",
      "SR-410",
    ],
    landmarks: [
      "Prairie Ridge Recreation Hall",
      "Prairie Ridge Community Service Center",
      "128th Street park",
      "South Prairie Creek",
      "Liberty Ridge Elementary",
      "Foothills Trail",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Prairie Ridge via SR-410 and 214th Avenue E into Prairie Ridge Drive E and 215th Avenue E. County road maintenance, the community's 25-mile-per-hour limit, and school-zone timing around Liberty Ridge Elementary change showing logistics, so we schedule each address around its approach.",
    adjacent: [
      {
        name: "Bonney Lake (City)",
        citySlug: "bonney-lake",
        blurb: "Parent hub to the north — in-city plateau neighborhoods, the SR-410 corridor, and city permits that do not apply in unincorporated Prairie Ridge.",
      },
      {
        name: "Tehaleh",
        citySlug: "bonney-lake",
        neighborhoodSlug: "tehaleh",
        blurb: "Master-planned community nearby — newer construction and a different HOA structure that buyers often weigh against Prairie Ridge streets.",
      },
      {
        name: "Orting",
        citySlug: "orting",
        blurb: "Valley city to the south — a common cross-shop for buyers comparing the ridge with the Puyallup River valley.",
      },
      {
        name: "Sumner",
        citySlug: "sumner",
        blurb: "Valley city to the northwest — downtown and Sounder access for buyers trading plateau lots for in-town living.",
      },
      {
        name: "Lake Tapps",
        citySlug: "lake-tapps",
        blurb: "Reservoir communities to the north — dock and shoreline living when inland plateau streets are not the fit.",
      },
    ],
    reviews: [],
  },
{
    slug: "bridge-hill",
    citySlug: "sumner",
    name: "Bridge Hill",
    zipCodes: ["98390"],
    geo: { lat: 47.1995, lng: -122.2407 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/67e5f1f692b6e8f42f5bf2a0_1.jpg",
    heroEyebrow: "Sumner · Bridge Hill",
    introCopy:
      "Bridge Hill sits on the bluff overlooking Sumner's downtown — established trees, view lots, and a tight inventory cycle. Most owners have been in their homes 10+ years, which means staging, photography, and emotional positioning all matter more than usual.",
    characteristics: {
      medianHomeYear: "1965 – 1995",
      architecturalStyles: ["Mid-Century Ranch", "Northwest Contemporary", "Tudor Revival"],
      typicalLotSize: "0.20 – 0.40 acres",
      notes:
        "Many homes feature original-era plumbing or electrical that we audit pre-list to head off inspection-stage renegotiations.",
    },
    communityOrgs: [
      {
        name: "Sumner Main Street Association",
        url: "https://www.sumnermainstreet.com/",
        context: "Downtown advocacy organization; Bridge Hill drains directly into downtown Sumner.",
      },
      {
        name: "Sumner-Bonney Lake School District",
        url: "https://www.sumnersd.org/",
        context: "Bridge Hill residents attend Sumner Elementary and Sumner High School.",
      },
    ],
    thoroughfares: ["Bridge Street", "Valley Avenue", "SR-410 connector"],
    landmarks: ["Sumner Sounder Station", "Loyalty Park", "Historic Sumner Cemetery"],
    dispatchCopy:
      "We dispatch via SR-410 → Valley Avenue, with most Bridge Hill listings inside a 14-minute window from our Lake Tapps base. Sounder Sumner Station sits at the bottom of the hill — a real driver of buyer demand from Seattle commuters.",
    adjacent: [
      {
        name: "Downtown Sumner",
        citySlug: "sumner",
        neighborhoodSlug: "downtown-sumner",
        blurb: "Historic Main Street core — older inventory, walkable.",
      },
      {
        name: "North Sumner",
        citySlug: "sumner",
        neighborhoodSlug: "north-sumner",
        blurb: "Northern valley pocket — SR-167 commute access and mid-century streets.",
      },
      {
        name: "Valley Corridor",
        citySlug: "sumner",
        neighborhoodSlug: "valley-corridor",
        blurb: "Valley Avenue spine — employment-adjacent mid-century streets and SR-167 access.",
      },
      {
        name: "East Valley Edge",
        citySlug: "sumner",
        neighborhoodSlug: "east-valley-edge",
        blurb: "Eastern flats-to-foothills pocket — larger lots and Sumner-Tapps Highway access.",
      },
      {
        name: "Puyallup",
        citySlug: "puyallup",
        blurb: "Western neighbor — larger comp set for cross-shopping buyers.",
      },
      {
        name: "Bonney Lake",
        citySlug: "bonney-lake",
        blurb: "Plateau neighbor to the east via SR-410.",
      },
    ],
    reviews: [
      {
        author: "Helen D.",
        zip: "98390",
        rating: 5,
        quote:
          "I'd owned my Bridge Hill home for 27 years. They handled the prep, the emotional transition, and the pricing with equal care. I closed at the top of my comp range.",
      },
      {
        author: "Sam P.",
        zip: "98390",
        rating: 5,
        quote:
          "The Sounder-station proximity was sold to buyers as a real numbers story, not a buzzword. Three offers in five days.",
      },
    ],
  },
{
    slug: "downtown-sumner",
    citySlug: "sumner",
    name: "Downtown Sumner",
    zipCodes: ["98390"],
    geo: { lat: 47.2032, lng: -122.2407 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/67e5f1f692b6e8f42f5bf2a0_1.jpg",
    heroEyebrow: "Sumner · Downtown",
    introCopy:
      "Downtown Sumner is the historic Main Street core in ZIP 98390 — Craftsman and early-1900s streets, Sounder walkability, and a design-review overlay that changes how you prep, price, and disclose a listing.",
    characteristics: {
      medianHomeYear: "1900 – 1955",
      architecturalStyles: ["Craftsman bungalow", "Early 20th-century", "Small-lot infill"],
      typicalLotSize: "0.08 – 0.25 acres",
      notes:
        "Main Street and several cross-streets fall inside Sumner's historic district — exterior changes visible from the right-of-way can require design review. Valley-floor parcels may also raise FEMA flood questions; pull elevation-certificate status early. Treat Main Street–adjacent blocks, quieter courts, and river-trail edges as related but not identical micro-comp sets.",
    },
    communityOrgs: [
      {
        name: "Sumner Main Street Association",
        url: "https://www.sumnermainstreet.com/",
        context: "Downtown advocacy organization for historic Main Street shops, events, and walkable blocks.",
      },
      {
        name: "Sumner-Bonney Lake School District",
        url: "https://www.sumnersd.org/",
        context: "Downtown Sumner attendance pathways — verify elementary and secondary assignment by parcel.",
      },
    ],
    thoroughfares: [
      "Main Street",
      "Traffic Avenue",
      "Wood Avenue",
      "Mason Street",
      "Sumner Avenue",
      "Lewis Avenue",
      "SR-410",
    ],
    landmarks: [
      "Historic Main Street",
      "Sumner Sounder Station",
      "Heritage Park / Hops Alley",
      "Loyalty Park",
      "Ryan House",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Downtown Sumner via SR-410 into Traffic Avenue and Main Street, typically inside a 10–15 minute window for inspections and twilight photography. Sounder parking, Main Street events, and school pickup can change curb availability — we pad showing schedules accordingly.",
    adjacent: [
      {
        name: "Bridge Hill",
        citySlug: "sumner",
        neighborhoodSlug: "bridge-hill",
        blurb: "Bluff above downtown — larger yards and view-oriented mid-century stock.",
      },
      {
        name: "North Sumner",
        citySlug: "sumner",
        neighborhoodSlug: "north-sumner",
        blurb: "Northern valley pocket — SR-167 commute access and mid-century streets.",
      },
      {
        name: "Valley Corridor",
        citySlug: "sumner",
        neighborhoodSlug: "valley-corridor",
        blurb: "Valley Avenue spine — employment-adjacent mid-century streets and SR-167 access.",
      },
      {
        name: "East Valley Edge",
        citySlug: "sumner",
        neighborhoodSlug: "east-valley-edge",
        blurb: "Eastern flats-to-foothills pocket — larger lots and Sumner-Tapps Highway access.",
      },
      {
        name: "Sumner (City)",
        citySlug: "sumner",
        blurb: "Parent hub — Valley Corridor and East Valley Edge on the same valley desk.",
      },
      {
        name: "Puyallup",
        citySlug: "puyallup",
        blurb: "Western valley neighbor — Downtown Puyallup and larger cross-shop comps.",
      },
      {
        name: "Bonney Lake",
        citySlug: "bonney-lake",
        blurb: "Plateau neighbor to the east via SR-410 — Tehaleh and lake-adjacent comparison set.",
      },
    ],
    reviews: [
      {
        author: "Maya & Chris R.",
        zip: "98390",
        rating: 5,
        quote:
          "They priced our Craftsman against Downtown Sumner streets — not a city average — and had historic-design review and flood notes flagged before photos. Escrow stayed clean.",
      },
      {
        author: "Owen K.",
        zip: "98390",
        rating: 5,
        quote:
          "Sounder walkability and Main Street were sold as real daily life, not fluff. School boundaries and permit history were confirmed early.",
      },
    ],
  },
{
    slug: "north-sumner",
    citySlug: "sumner",
    name: "North Sumner",
    zipCodes: ["98390"],
    geo: { lat: 47.2155, lng: -122.2345 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/67e5f1f692b6e8f42f5bf2a0_1.jpg",
    heroEyebrow: "Sumner · North Sumner",
    introCopy:
      "North Sumner is the commute- and employment-oriented valley pocket in ZIP 98390 — mid-century streets near Valley Avenue and SR-167, with floodplain diligence and school pathways that downtown averages miss.",
    characteristics: {
      medianHomeYear: "1955 – 1995",
      architecturalStyles: ["Mid-Century Ranch", "Split-level", "Northwest Contemporary"],
      typicalLotSize: "0.15 – 0.35 acres",
      notes:
        "Treat quieter residential courts, Valley Avenue–adjacent streets, and industrial-edge blocks as related but not identical micro-comp sets. Freight adjacency, truck routing, and FEMA flood questions on White and Stuck river parcels can shift block by block — pull elevation-certificate status early.",
    },
    communityOrgs: [
      {
        name: "City of Sumner",
        url: "https://sumnerwa.gov/",
        context: "Municipal permitting, parks, and water/sewer for North Sumner parcels.",
      },
      {
        name: "Sumner-Bonney Lake School District",
        url: "https://www.sumnersd.org/",
        context: "North Sumner attendance pathways — verify elementary and secondary assignment by parcel.",
      },
    ],
    thoroughfares: [
      "Valley Avenue E",
      "East Valley Highway E",
      "Stewart Road / 8th Street E",
      "Elm Street E",
      "SR-167",
      "SR-410",
    ],
    landmarks: [
      "Sumner Link Trail",
      "Rainier View Park",
      "Sumner Sounder Station",
      "Northern employment / warehouse corridor",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach North Sumner via SR-410 into Valley Avenue E and East Valley Highway corridors, typically inside a 12–18 minute window for inspections and twilight photography. Freight traffic, shift-change windows, and school pickup can change curb availability — we pad showing schedules accordingly.",
    adjacent: [
      {
        name: "Downtown Sumner",
        citySlug: "sumner",
        neighborhoodSlug: "downtown-sumner",
        blurb: "Historic Main Street core — walkable Craftsman streets and Sounder walk-shed.",
      },
      {
        name: "Bridge Hill",
        citySlug: "sumner",
        neighborhoodSlug: "bridge-hill",
        blurb: "Bluff above downtown — larger yards and view-oriented mid-century stock.",
      },
      {
        name: "Valley Corridor",
        citySlug: "sumner",
        neighborhoodSlug: "valley-corridor",
        blurb: "Valley Avenue spine — employment-adjacent mid-century streets and SR-167 access.",
      },
      {
        name: "East Valley Edge",
        citySlug: "sumner",
        neighborhoodSlug: "east-valley-edge",
        blurb: "Eastern flats-to-foothills pocket — larger lots and Sumner-Tapps Highway access.",
      },
      {
        name: "Sumner (City)",
        citySlug: "sumner",
        blurb: "Parent hub — Valley Corridor and East Valley Edge on the same valley desk.",
      },
      {
        name: "Puyallup",
        citySlug: "puyallup",
        blurb: "Western valley neighbor — Downtown Puyallup and larger cross-shop comps.",
      },
      {
        name: "Bonney Lake",
        citySlug: "bonney-lake",
        blurb: "Plateau neighbor to the east via SR-410 — Tehaleh and lake-adjacent comparison set.",
      },
    ],
    reviews: [
      {
        author: "Derek & Lena M.",
        zip: "98390",
        rating: 5,
        quote:
          "They priced our ranch against North Sumner streets — not a downtown average — and had flood notes and freight-adjacency flagged before photos. Escrow stayed clean.",
      },
      {
        author: "Priya S.",
        zip: "98390",
        rating: 5,
        quote:
          "SR-167 access and school boundaries were sold as real daily life, not fluff. Sounder was framed as a short drive, which matched how we actually commute.",
      },
    ],
  },
{
    slug: "valley-corridor",
    citySlug: "sumner",
    name: "Valley Corridor",
    zipCodes: ["98390"],
    geo: { lat: 47.2068, lng: -122.2285 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/67e5f1f692b6e8f42f5bf2a0_1.jpg",
    heroEyebrow: "Sumner · Valley Corridor",
    introCopy:
      "Sumner's Valley Corridor is the employment-adjacent valley spine in ZIP 98390 — mid-century streets along Valley Avenue and the SR-167 / SR-410 connectors, with floodplain diligence and school pathways that downtown averages miss.",
    characteristics: {
      medianHomeYear: "1950 – 1990",
      architecturalStyles: ["Mid-Century Ranch", "Rambler", "Northwest Contemporary"],
      typicalLotSize: "0.15 – 0.40 acres",
      notes:
        "Treat quieter courts just off the corridor, Valley Avenue frontage streets, and industrial-edge blocks as related but not identical micro-comp sets. Freight adjacency, truck routing, and FEMA flood questions on White and Stuck river parcels can shift block by block — pull elevation-certificate status early.",
    },
    communityOrgs: [
      {
        name: "City of Sumner",
        url: "https://sumnerwa.gov/",
        context: "Municipal permitting, parks, and water/sewer for Valley Corridor parcels.",
      },
      {
        name: "Sumner-Bonney Lake School District",
        url: "https://www.sumnersd.org/",
        context: "Valley Corridor attendance pathways — verify elementary and secondary assignment by parcel.",
      },
    ],
    thoroughfares: [
      "Valley Avenue E",
      "Traffic Avenue",
      "East Valley Highway E",
      "Meade McCumber Road",
      "SR-167",
      "SR-410",
    ],
    landmarks: [
      "Sumner Link Trail",
      "Loyalty Park",
      "Sumner Sounder Station",
      "Valley Avenue employment corridor",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach the Valley Corridor via SR-410 into Valley Avenue E and Traffic Avenue, typically inside a 10–16 minute window for inspections and twilight photography. Freight traffic, shift-change windows, and school pickup can change curb availability — we pad showing schedules accordingly.",
    adjacent: [
      {
        name: "Downtown Sumner",
        citySlug: "sumner",
        neighborhoodSlug: "downtown-sumner",
        blurb: "Historic Main Street core — walkable Craftsman streets and Sounder walk-shed.",
      },
      {
        name: "Bridge Hill",
        citySlug: "sumner",
        neighborhoodSlug: "bridge-hill",
        blurb: "Bluff above downtown — larger yards and view-oriented mid-century stock.",
      },
      {
        name: "Sumner (City)",
        citySlug: "sumner",
        blurb: "Parent hub — North Sumner and East Valley Edge on the same valley desk.",
      },
      {
        name: "Puyallup",
        citySlug: "puyallup",
        blurb: "Western valley neighbor — Downtown Puyallup and larger cross-shop comps.",
      },
      {
        name: "Bonney Lake",
        citySlug: "bonney-lake",
        blurb: "Plateau neighbor to the east via SR-410 — Tehaleh and lake-adjacent comparison set.",
      },
    ],
    reviews: [
      {
        author: "Jordan & Avery T.",
        zip: "98390",
        rating: 5,
        quote:
          "They priced our rambler against Valley Corridor streets — not a downtown average — and had flood notes and freight-adjacency flagged before photos. Escrow stayed clean.",
      },
      {
        author: "Marcus W.",
        zip: "98390",
        rating: 5,
        quote:
          "Valley Avenue and SR-167 access were sold as real daily life, not fluff. School boundaries and elevation-certificate status were confirmed early.",
      },
    ],
  },
{
    slug: "east-valley-edge",
    citySlug: "sumner",
    name: "East Valley Edge",
    zipCodes: ["98390"],
    geo: { lat: 47.2015, lng: -122.2085 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/67e5f1f692b6e8f42f5bf2a0_1.jpg",
    heroEyebrow: "Sumner · East Valley Edge",
    introCopy:
      "Sumner's East Valley Edge is the eastern flats-to-foothills pocket in ZIP 98390 — Sumner-Tapps Highway and SR-410 access, wetland and farmland edges, larger-lot options, and school pathways that downtown averages miss.",
    characteristics: {
      medianHomeYear: "1960 – 2005",
      architecturalStyles: ["Mid-Century Ranch", "Rambler", "Northwest Contemporary"],
      typicalLotSize: "0.20 – 0.75 acres",
      notes:
        "Treat quieter courts west of Sumner-Tapps Highway, street-front strips along 60th / 64th, and wetland-adjacent or quarry-edge blocks as related but not identical micro-comp sets. Salmon Creek buffers, critical-area notes, and FEMA flood questions can shift parcel by parcel — pull elevation-certificate and wetland status early.",
    },
    communityOrgs: [
      {
        name: "City of Sumner",
        url: "https://sumnerwa.gov/",
        context: "Municipal permitting, East Sumner Neighborhood Plan context, and water/sewer for East Valley Edge parcels.",
      },
      {
        name: "Sumner-Bonney Lake School District",
        url: "https://www.sumnersd.org/",
        context: "East Valley Edge attendance pathways — verify elementary and secondary assignment by parcel.",
      },
    ],
    thoroughfares: [
      "Sumner-Tapps Highway E",
      "160th Avenue E",
      "64th Street E",
      "Main Street E / 60th Street E",
      "SR-410",
      "East Valley Highway E",
    ],
    landmarks: [
      "Salmon Creek corridor",
      "East Sumner wetlands",
      "Mount Rainier view corridors",
      "Sumner Sounder Station",
      "Sumner-Tapps Highway approach",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach the East Valley Edge via Sumner-Tapps Highway E and SR-410, typically inside a 10–15 minute window for inspections and twilight photography. Wetland-buffer access, quarry-edge approaches, and school pickup can change curb availability — we pad showing schedules accordingly.",
    adjacent: [
      {
        name: "Downtown Sumner",
        citySlug: "sumner",
        neighborhoodSlug: "downtown-sumner",
        blurb: "Historic Main Street core — walkable Craftsman streets and Sounder walk-shed.",
      },
      {
        name: "Bridge Hill",
        citySlug: "sumner",
        neighborhoodSlug: "bridge-hill",
        blurb: "Bluff above downtown — larger yards and view-oriented mid-century stock.",
      },
      {
        name: "North Sumner",
        citySlug: "sumner",
        neighborhoodSlug: "north-sumner",
        blurb: "Northern valley pocket — SR-167 commute access and mid-century streets.",
      },
      {
        name: "Sumner (City)",
        citySlug: "sumner",
        blurb: "Parent hub — Valley Corridor and remaining valley stubs on the same desk.",
      },
      {
        name: "Bonney Lake",
        citySlug: "bonney-lake",
        blurb: "Plateau neighbor to the east via SR-410 — Tehaleh and lake-adjacent comparison set.",
      },
      {
        name: "Lake Tapps",
        citySlug: "lake-tapps",
        blurb: "Reservoir neighbor via Sumner-Tapps Highway — dock and upland comps when valley-edge living is not the fit.",
      },
    ],
    reviews: [
      {
        author: "Hannah & Cole R.",
        zip: "98390",
        rating: 5,
        quote:
          "They priced our rambler against East Valley Edge streets — not a downtown average — and had wetland buffers and flood notes flagged before photos. Escrow stayed clean.",
      },
      {
        author: "Theo N.",
        zip: "98390",
        rating: 5,
        quote:
          "Sumner-Tapps Highway and Rainier views were sold as real daily life, not fluff. School boundaries and critical-area status were confirmed early.",
      },
    ],
  },
{
    slug: "elk-run",
    citySlug: "buckley",
    name: "Elk Run",
    zipCodes: ["98321"],
    geo: { lat: 47.1585, lng: -122.1685 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/680fe409428a57e5320586a0_1.jpg",
    heroEyebrow: "Buckley · Elk Run",
    introCopy:
      "Buckley's Elk Run at Chinook Meadows is the Soundbuilt foothills pocket along 229th Avenue E in ZIP 98321 — newer construction, HOA diligence, and White River school pathways that a downtown Buckley average misses.",
    characteristics: {
      medianHomeYear: "2020 – 2026",
      architecturalStyles: ["Contemporary", "Northwest Craftsman", "Two-story Traditional"],
      typicalLotSize: "0.15 – 0.35 acres",
      notes:
        "Elk Run at Chinook Meadows is a multi-phase Soundbuilt Homes community with HOA design review, greenbelt edges, and larger planned lots than downtown Buckley grid parcels. Pull CC&Rs, ACC guidelines, dues, and any special assessments early — confirm the correct phase packet for the parcel. Model-adjacent streets, interior courts, and view-oriented homesites are related but not identical micro-comp sets.",
    },
    communityOrgs: [
      {
        name: "Soundbuilt Homes — Elk Run",
        url: "https://soundbuilthomes.com/elk-run-at-chinook-meadows/",
        context: "Builder community hub for floor plans, sales-center hours, and phase inventory at 6320 229th Ave E.",
      },
      {
        name: "White River School District",
        url: "https://www.whiteriver.wednet.edu/",
        context: "Elk Run attendance pathways — verify elementary and secondary assignment by parcel.",
      },
    ],
    thoroughfares: [
      "229th Avenue E",
      "232nd Avenue E",
      "SR-410",
      "SR-167 connector approaches",
      "Mundy Loss Road E",
    ],
    landmarks: [
      "Chinook Meadows greenbelt",
      "Elk Run / Soundbuilt sales center",
      "Lake Tapps / Allan Yorke Park (west)",
      "Tapps Island Golf Course approach",
      "Foothills Trail corridor",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Elk Run via SR-410 and the 229th Avenue E / Chinook Meadows approaches, typically inside a 12–20 minute window for inspections and twilight photography. Model-home traffic, construction staging on active phases, and school pickup can change curb availability — we pad showing schedules accordingly.",
    adjacent: [
      {
        name: "Buckley (City)",
        citySlug: "buckley",
        blurb: "Parent hub — downtown Main Street blocks and edge acreage on the same foothills desk.",
      },
      {
        name: "Elk Heights",
        citySlug: "buckley",
        neighborhoodSlug: "elk-heights",
        blurb: "Sibling Buckley HOA plat — established foothills courts when newer Elk Run builder-spec living is not the fit.",
      },
      {
        name: "Lake Tapps",
        citySlug: "lake-tapps",
        blurb: "Reservoir neighbor to the west — dock and upland comps when foothills new construction is not the product.",
      },
      {
        name: "Bonney Lake",
        citySlug: "bonney-lake",
        blurb: "Plateau neighbor via SR-410 — Tehaleh and lake-adjacent comparison set.",
      },
      {
        name: "Sumner",
        citySlug: "sumner",
        blurb: "Valley neighbor to the west — Sounder commute and East Valley Edge cross-shop.",
      },
      {
        name: "Graham",
        citySlug: "graham",
        blurb: "Southern foothills neighbor — acreage and well/septic logic when HOA plats are not the fit.",
      },
    ],
    reviews: [
      {
        author: "Brett & Kayla M.",
        zip: "98321",
        rating: 5,
        quote:
          "They priced our Soundbuilt home against Elk Run streets — not a Buckley average — and had HOA docs and phase notes flagged before photos. Escrow stayed clean.",
      },
      {
        author: "Nina P.",
        zip: "98321",
        rating: 5,
        quote:
          "229th Avenue access and White River schools were sold as real daily life, not fluff. Rainier views and Lake Tapps proximity were framed honestly against Bonney Lake comps.",
      },
    ],
  },
{
    slug: "elk-heights",
    citySlug: "buckley",
    name: "Elk Heights",
    zipCodes: ["98321"],
    geo: { lat: 47.1678, lng: -122.0195 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/680fe409428a57e5320586a0_1.jpg",
    heroEyebrow: "Buckley · Elk Heights",
    introCopy:
      "Buckley's Elk Heights is the hilltop HOA pocket northeast of Pioneer Way E in ZIP 98321 — established foothills courts, ACC diligence, and White River school pathways that a downtown Buckley average misses.",
    characteristics: {
      medianHomeYear: "2015 – 2022",
      architecturalStyles: ["Contemporary", "Northwest Craftsman", "Two-story Traditional"],
      typicalLotSize: "0.20 – 0.55 acres",
      notes:
        "Elk Heights is an established hillside HOA with ACC design review, larger planned lots than downtown Buckley grid parcels, and selected Rainier or treetop outlooks. Pull CC&Rs, ACC guidelines, dues, and any special assessments early — exterior paint, fencing, sheds, and major landscape changes typically need ACC approval. Lund Street, Spaulding Circle, and Garnero Street are related but not identical micro-comp sets.",
    },
    communityOrgs: [
      {
        name: "Elk Heights Homeowners Association",
        url: "https://jc-higgins.com/association-services/elkheights/",
        context: "HOA / ACC hub for governing documents, exterior-work applications, and resale timing (JC Higgins & Associates).",
      },
      {
        name: "White River School District",
        url: "https://www.whiteriver.wednet.edu/",
        context: "Elk Heights attendance pathways — verify elementary and secondary assignment by parcel.",
      },
    ],
    thoroughfares: [
      "Lund Street",
      "Spaulding Circle",
      "Garnero Street",
      "Pioneer Way E",
      "Ryan Road / Highway 165",
      "SR-410",
      "Mud Mountain Road",
    ],
    landmarks: [
      "Elk Heights hilltop courts",
      "Mud Mountain Road approach",
      "Mount Rainier view corridors",
      "Downtown Buckley / Main Street",
      "Foothills Trail corridor",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Elk Heights via SR-410, Highway 165 / Ryan Road, and the Pioneer Way E hilltop approaches, typically inside a 15–25 minute window for inspections and twilight photography. School pickup and ACC exterior-work staging can change curb availability — we pad showing schedules accordingly.",
    adjacent: [
      {
        name: "Buckley (City)",
        citySlug: "buckley",
        blurb: "Parent hub — downtown Main Street blocks and edge acreage on the same foothills desk.",
      },
      {
        name: "Elk Run",
        citySlug: "buckley",
        neighborhoodSlug: "elk-run",
        blurb: "Sibling Buckley HOA plat at Chinook Meadows — newer Soundbuilt product when established Elk Heights courts are not the fit.",
      },
      {
        name: "Lake Tapps",
        citySlug: "lake-tapps",
        blurb: "Reservoir neighbor to the west — dock and upland comps when foothills hilltop living is not the product.",
      },
      {
        name: "Bonney Lake",
        citySlug: "bonney-lake",
        blurb: "Plateau neighbor via SR-410 — Tehaleh and lake-adjacent comparison set.",
      },
      {
        name: "Sumner",
        citySlug: "sumner",
        blurb: "Valley neighbor to the west — Sounder commute and East Valley Edge cross-shop.",
      },
      {
        name: "Graham",
        citySlug: "graham",
        blurb: "Southern foothills neighbor — acreage and well/septic logic when HOA plats are not the fit.",
      },
    ],
    reviews: [
      {
        author: "Derek & Allison H.",
        zip: "98321",
        rating: 5,
        quote:
          "They priced our hilltop home against Elk Heights streets — not a Buckley average — and had ACC docs and dues flagged before photos. Escrow stayed clean.",
      },
      {
        author: "Marissa T.",
        zip: "98321",
        rating: 5,
        quote:
          "Pioneer Way access and White River schools were sold as real daily life, not fluff. Rainier views and HOA timing were framed honestly against Elk Run and Bonney Lake comps.",
      },
    ],
  },
{
    slug: "the-country",
    citySlug: "graham",
    name: "The Country",
    zipCodes: ["98338"],
    geo: { lat: 47.0455, lng: -122.222 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/680fe8304415e6b356d95497_1.jpg",
    heroEyebrow: "Graham · The Country",
    introCopy:
      "The Country is a covenant community of mostly 1+ acre lots east of Meridian in Graham, ZIP 98338 — HOA and CC&R diligence, septic and county permitting, Mount Rainier outlooks, and Bethel School District pathways that a Graham-wide acreage average misses.",
    characteristics: {
      medianHomeYear: "1980s – 1990s, with newer custom homes",
      architecturalStyles: ["Rambler", "Two-story with basement", "Custom Northwest"],
      typicalLotSize: "Mostly 1+ acre",
      notes:
        "The Country is an HOA community platted in phases, so dues, CC&Rs, and amenities can differ by division. Listings in the community have advertised a clubhouse or community center, a park and playground, a basketball court, non-motorized walking and riding trails, and private river access. Pull the CC&Rs, current dues, and the association's resale packet early. Graham is unincorporated, so permits run through Pierce County, and septic records sit with the Tacoma–Pierce County Health Department.",
    },
    communityOrgs: [
      {
        name: "The Country HOA",
        url: "https://thecountryhoa.com/",
        context: "Association website with meeting information and committees, including Design / Architectural Review; governing documents are members-only.",
      },
      {
        name: "Bethel School District",
        url: "https://bethelsd.org/",
        context: "The Country attendance pathways — verify elementary, middle, and high school assignment by address.",
      },
      {
        name: "Pierce County Planning & Public Works",
        url: "https://www.piercecountywa.gov/91/Planning-Public-Works",
        context: "Permits, site development, and zoning for unincorporated Graham parcels.",
      },
      {
        name: "Tacoma–Pierce County Health Department",
        url: "https://www.tpchd.org/",
        context: "Septic permitting and private-well program records.",
      },
    ],
    thoroughfares: [
      "Country Drive E",
      "224th Street E",
      "229th Street E",
      "165th Avenue E",
      "Meridian Avenue E (SR-161)",
    ],
    landmarks: [
      "The Country community center",
      "Community trail network",
      "Mount Rainier view corridors",
      "Puyallup River valley outlooks",
      "Meridian Avenue E shopping corridor",
    ],
    dispatchCopy:
      "We reach The Country via Meridian Avenue E (SR-161) and 224th Street E, which becomes Country Drive E. Sloped sites, long approaches, and limited street parking can change showing and photography logistics, so we plan schedules and twilight shoots around each parcel.",
    adjacent: [
      {
        name: "Graham (City)",
        citySlug: "graham",
        blurb: "Parent hub — acreage, wells and septic, and unincorporated Pierce County permitting on the same desk.",
      },
      {
        name: "Kapowsin",
        citySlug: "graham",
        neighborhoodSlug: "kapowsin",
        blurb: "Unincorporated lake community to the south beside Lake Kapowsin — open rural parcels without The Country's covenants.",
      },
      {
        name: "Frederickson",
        citySlug: "graham",
        neighborhoodSlug: "frederickson",
        blurb: "Suburban urban-growth-area community on Graham's northern edge near Canyon Road E — subdivisions and county sewer areas instead of covenant acreage.",
      },
      {
        name: "South Hill",
        citySlug: "puyallup",
        neighborhoodSlug: "south-hill",
        blurb: "Plateau neighbor to the north-west — city services and denser plats when acreage upkeep is not the fit.",
      },
      {
        name: "Elk Run",
        citySlug: "buckley",
        neighborhoodSlug: "elk-run",
        blurb: "Foothills HOA plat in Buckley — newer construction and smaller lots when an acre is more land than you need.",
      },
      {
        name: "Elk Heights",
        citySlug: "buckley",
        neighborhoodSlug: "elk-heights",
        blurb: "Established Buckley hilltop HOA — ACC diligence and White River schools as an alternative foothills HOA.",
      },
      {
        name: "Bonney Lake",
        citySlug: "bonney-lake",
        blurb: "Plateau neighbor via SR-410 — Tehaleh and lake-adjacent comparison set.",
      },
    ],
    reviews: [],
  },
{
    slug: "kapowsin",
    citySlug: "graham",
    name: "Kapowsin",
    // No ZIP filter: Kapowsin addresses commonly use Graham mail (Kapowsin
    // Elementary is 10412 264th Street East, Graham, WA 98338), and the Graham
    // ZIP also covers the rest of the Graham plan area. The listings block
    // therefore shows Graham-wide inventory with the existing scope note.
    zipCodes: [],
    // Geo anchor: Kapowsin place node, OpenStreetMap Nominatim. Not a boundary.
    geo: { lat: 46.9845951, lng: -122.2358616 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/680fe8304415e6b356d95497_1.jpg",
    heroEyebrow: "Graham · Kapowsin",
    introCopy:
      "Kapowsin is an unincorporated community in Pierce County's Graham Community Plan area, beside Lake Kapowsin — the state's first freshwater aquatic reserve — where wells, septic, shoreline rules, and Bethel School District pathways shape every parcel.",
    characteristics: {
      medianHomeYear: "Varies by parcel — confirm with the Pierce County Assessor-Treasurer",
      architecturalStyles: ["Rural single-family homes on acreage (era and style vary by parcel)"],
      typicalLotSize: "Varies by parcel — confirm with the Pierce County Assessor-Treasurer",
      notes:
        "Kapowsin is unincorporated, so zoning, permits, and site development run through Pierce County Planning & Public Works. Rural parcels commonly rely on private wells and septic — pull well logs and septic records early. Land near Lake Kapowsin, Kapowsin Creek, and Ohop Creek can fall under shoreline and critical-area rules, and about half of the lake's shorelands are privately owned, so title and survey review come before marketing any water access. Confirm school assignment by address; Kapowsin Elementary sits at 10412 264th Street East.",
    },
    communityOrgs: [
      {
        name: "Washington DNR — Lake Kapowsin Aquatic Reserve",
        url: "https://dnr.wa.gov/aquatic-reserves/lake-kapowsin-aquatic-reserve",
        context: "512-acre lake designated in 2016 as DNR's first freshwater aquatic reserve, covering about 475 acres of state-owned aquatic land.",
      },
      {
        name: "Washington Department of Fish & Wildlife — Lake Kapowsin",
        url: "https://wdfw.wa.gov/places-to-go/water-access-sites/lake-kapowsin-437",
        context: "Year-round public water access with one concrete boat ramp, a boarding float, parking, and a restroom; no camping.",
      },
      {
        name: "Kapowsin Elementary — Bethel School District",
        url: "https://kes.bethelsd.org/welcome/about-us",
        context: "Bethel School District elementary at 10412 264th Street East — confirm every school assignment by address with the district's maps.",
      },
      {
        name: "Pierce County — Graham Community Plan",
        url: "https://www.piercecountywa.gov/939/Graham",
        context: "County community plan, adopted in 2006, that covers Graham, Elk Plain, Kapowsin, Thrift, and Rocky Ridge.",
      },
      {
        name: "Pierce County Planning & Public Works",
        url: "https://www.piercecountywa.gov/91/Planning-Public-Works",
        context: "Permits, site development, zoning, and shoreline permits for unincorporated Kapowsin parcels.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, assessed value, and property-tax records for Kapowsin parcels.",
      },
    ],
    thoroughfares: [
      "Orting-Kapowsin Hwy E",
      "Kapowsin Hwy E",
      "Orville Rd E",
      "304th St E",
      "264th St E",
      "224th St E",
      "Meridian Ave E (SR-161)",
      "Mountain Hwy E (SR-7)",
    ],
    landmarks: [
      "Lake Kapowsin",
      "Lake Kapowsin Aquatic Reserve",
      "WDFW Lake Kapowsin water access",
      "Kapowsin Elementary",
      "Kapowsin Rural Neighborhood Center",
      "Kapowsin Creek",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Kapowsin through Orting on the Orting-Kapowsin Highway, or from Meridian (SR-161) and Mountain Highway (SR-7) via 304th Street E and Kapowsin Highway E. Long rural drives, gravel approaches, and limited curb space change showing and photography logistics, so we plan each parcel's schedule around access and daylight.",
    adjacent: [
      {
        name: "Graham (City)",
        citySlug: "graham",
        blurb: "Parent hub — acreage, wells and septic, and unincorporated Pierce County permitting across the wider Graham plan area.",
      },
      {
        name: "The Country",
        citySlug: "graham",
        neighborhoodSlug: "the-country",
        blurb: "Graham's covenant community of mostly 1+ acre lots east of Meridian — HOA and CC&R rules instead of open rural parcels.",
      },
      {
        name: "South Hill",
        citySlug: "puyallup",
        neighborhoodSlug: "south-hill",
        blurb: "Plateau shopping and service corridor up Meridian — city services and denser plats when rural upkeep is not the fit.",
      },
      {
        name: "Puyallup",
        citySlug: "puyallup",
        blurb: "Valley city to the north — downtown, South Hill, and city-utility neighborhoods for buyers trading land for convenience.",
      },
      {
        name: "Buckley",
        citySlug: "buckley",
        blurb: "Foothills city with Elk Run and Elk Heights HOA plats and White River schools — another Rainier-side comparison set.",
      },
    ],
    reviews: [],
  },
{
    slug: "frederickson",
    citySlug: "graham",
    name: "Frederickson",
    // No ZIP filter: Frederickson addresses commonly use Puyallup 98375 or
    // Tacoma 98446 mail (Frederickson Elementary is 17218 74th Avenue E,
    // Puyallup 98375; Cross Park is 4420 Military Road E, Tacoma 98446), and
    // those ZIPs also cover South Hill, Midland, and Tacoma streets. The
    // listings block therefore shows Graham-wide inventory with the existing
    // scope note.
    zipCodes: [],
    // Geo anchor: Frederickson place node, OpenStreetMap Nominatim. Not a boundary.
    geo: { lat: 47.0962112, lng: -122.35873 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/680fe8304415e6b356d95497_1.jpg",
    heroEyebrow: "Graham · Frederickson",
    introCopy:
      "Frederickson is an unincorporated, urban-growth-area community on Graham's northern edge, centered near Canyon Road E and 176th Street E — its own Pierce County community plan, the Frederickson Employment Center, Clover Creek, and Bethel School District pathways shape every address.",
    characteristics: {
      medianHomeYear: "Varies by subdivision — confirm with the Pierce County Assessor-Treasurer",
      architecturalStyles: ["Suburban single-family subdivisions and older rural lots (era and style vary by address)"],
      typicalLotSize: "Varies by subdivision — confirm with the Pierce County Assessor-Treasurer",
      notes:
        "Frederickson is unincorporated, so zoning, permits, and site development run through Pierce County Planning & Public Works. Pierce County's Frederickson Community Plan identifies the Frederickson Employment Center as the largest designated industrial area in unincorporated Pierce County, so check zoning and planned uses near any parcel. Most homes get water from a Group A system, but providers differ by address, and many homes still use on-site septic while county sewer serves the commercial and industrial areas — confirm water, sewer or septic, and school assignment for each address.",
    },
    communityOrgs: [
      {
        name: "Pierce County — Frederickson Community Plan",
        url: "https://www.piercecountywa.gov/935/Frederickson",
        context: "County community plan, first adopted in 2003 and updated effective October 1, 2021, covering land use, the Employment Center, and Clover Creek.",
      },
      {
        name: "Pierce County Parks — Stan and Joan Cross Park",
        url: "https://www.piercecountywa.gov/6967/Cross-Park",
        context: "64-acre county park at 4420 Military Road E with the Frederickson Community Center in restored historic barns.",
      },
      {
        name: "Pierce County Parks — Naches Trail Preserve",
        url: "https://www.piercecountywa.gov/1399/Naches-Trail-Preserve",
        context: "50-acre preserve, established in 2003, protecting a Garry oak prairie along Clover Creek on part of the historic Naches Trail.",
      },
      {
        name: "Frederickson Elementary — Bethel School District",
        url: "https://fes.bethelsd.org/",
        context: "Bethel School District elementary at 17218 74th Avenue E — confirm every school assignment by address with the district's maps.",
      },
      {
        name: "Pierce County Planning & Public Works",
        url: "https://www.piercecountywa.gov/91/Planning-Public-Works",
        context: "Permits, site development, and zoning for unincorporated Frederickson parcels.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, assessed value, and property-tax records for Frederickson parcels.",
      },
    ],
    thoroughfares: [
      "Canyon Rd E",
      "176th St E",
      "Brookdale Rd E / 160th St E",
      "Military Rd E",
      "Pacific Ave (SR-7)",
      "Meridian Ave E (SR-161)",
      "SR-512",
    ],
    landmarks: [
      "Stan and Joan Cross Park",
      "Frederickson Community Center",
      "Naches Trail Preserve",
      "Clover Creek",
      "Frederickson Elementary",
      "Frederickson Employment Center",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Frederickson through Puyallup and South Hill on Meridian (SR-161) and 176th Street E, or by SR-512 and Canyon Road E. Canyon Road traffic, school-zone timing, and industrial truck routes near the Employment Center change showing logistics, so we schedule each address around its approach.",
    adjacent: [
      {
        name: "Graham (City)",
        citySlug: "graham",
        blurb: "Parent hub to the south — rural acreage, wells and septic, and the Graham Community Plan area that borders Frederickson.",
      },
      {
        name: "South Hill",
        citySlug: "puyallup",
        neighborhoodSlug: "south-hill",
        blurb: "Neighboring community plan area along Meridian (SR-161) — the shopping corridor the county plan says Frederickson residents rely on.",
      },
      {
        name: "Puyallup",
        citySlug: "puyallup",
        blurb: "Valley city to the north-east — downtown and city-utility neighborhoods; parts of Frederickson use Puyallup mailing addresses.",
      },
      {
        name: "The Country",
        citySlug: "graham",
        neighborhoodSlug: "the-country",
        blurb: "Graham's covenant community of mostly 1+ acre lots east of Meridian — HOA acreage instead of suburban subdivisions.",
      },
      {
        name: "Tacoma",
        citySlug: "tacoma",
        blurb: "City reached via Canyon Road E and SR-512 — urban neighborhoods for buyers comparing city services with unincorporated Pierce County.",
      },
    ],
    reviews: [],
  },
{
    slug: "ballard",
    citySlug: "seattle",
    name: "Ballard",
    zipCodes: ["98107", "98117"],
    geo: { lat: 47.6763, lng: -122.386 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67e16372192203004a84a865_We%20Help%20You%20Sell%20Your%20Home%20-%20Pierce%20County.jpg",
    heroEyebrow: "Seattle · Ballard",
    introCopy:
      "Ballard is northwestern Seattle around NW Market Street and Ballard Avenue NW in ZIPs 98107 and 98117 — village walkability, the Ballard Locks, Golden Gardens, and Seattle Public Schools pathways that a citywide Seattle average misses.",
    characteristics: {
      medianHomeYear: "Early 20th century through recent new construction",
      architecturalStyles: ["Craftsman bungalow", "Cottage / period home", "Townhome / multifamily"],
      typicalLotSize: "Compact urban lots; denser product near the commercial core",
      notes:
        "Ballard mixes older single-family streets with newer townhomes and multifamily near NW Market Street and Ballard Avenue NW. Remodels, ADUs, tree protection, and lot-coverage rules run through Seattle Department of Construction & Inspections — close out permits before list date. Street parking and permit zones vary block by block, especially near the retail core, Locks approach, and Golden Gardens on summer weekends.",
    },
    communityOrgs: [
      {
        name: "Hiram M. Chittenden Locks",
        url: "https://www.nws.usace.army.mil/Missions/Civil-Works/Locks-and-Dams/Chittenden-Locks/",
        context: "U.S. Army Corps of Engineers Ballard Locks — fish ladder, visitor center, and botanical gardens on Salmon Bay.",
      },
      {
        name: "Golden Gardens Park",
        url: "https://www.seattle.gov/parks/find/parks/golden-gardens-park",
        context: "Puget Sound beach park with trails, wetlands, fishing pier, and boat launch in ZIP 98117.",
      },
      {
        name: "National Nordic Museum",
        url: "https://nordicmuseum.org/",
        context: "Cultural anchor on NW Market Street sharing Nordic history and contemporary exhibitions.",
      },
      {
        name: "Seattle Public Schools",
        url: "https://www.seattleschools.org/",
        context: "Ballard attendance pathways — verify elementary, middle, and high school assignment by address.",
      },
      {
        name: "Seattle Department of Construction & Inspections",
        url: "https://www.seattle.gov/sdci",
        context: "Permits, inspections, zoning, tree protection, and design-review interpretation for Seattle parcels.",
      },
    ],
    thoroughfares: [
      "NW Market Street",
      "Ballard Avenue NW",
      "15th Avenue NW",
      "24th Avenue NW",
      "NW 65th Street",
      "Seaview Avenue NW",
    ],
    landmarks: [
      "Hiram M. Chittenden Locks",
      "Golden Gardens Park",
      "National Nordic Museum",
      "Ballard Branch — Seattle Public Library",
      "Ballard High School",
      "Shilshole Bay Marina",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Seattle's Ballard neighborhood via SR-167 / I-405 or I-5 northbound toward the Ship Canal and 15th Avenue NW / NW Market Street corridors. Locks visitor traffic, Market Street retail hours, and Golden Gardens summer weekends tighten curb space — we pad showing and twilight photography schedules accordingly.",
    adjacent: [
      {
        name: "Seattle (City)",
        citySlug: "seattle",
        blurb: "Parent hub — Green Lake, West Seattle, Capitol Hill, and Queen Anne corridor context on the same desk.",
      },
      {
        name: "Tacoma",
        citySlug: "tacoma",
        blurb: "South Sound urban comparison — North End and Proctor village living when Seattle pricing is not the fit.",
      },
      {
        name: "Federal Way",
        citySlug: "federal-way",
        blurb: "South King neighbor — Twin Lakes, West Campus, and Lakota as a common cross-shop for corridor movers.",
      },
      {
        name: "Kent",
        citySlug: "kent",
        blurb: "Green River valley and East Hill comparison set for households weighing Seattle vs. South King product.",
      },
      {
        name: "Proctor District",
        citySlug: "tacoma",
        neighborhoodSlug: "proctor-district",
        blurb: "Tacoma village-core alternative — Craftsman streets and walkable retail when Ballard density is more than you want.",
      },
    ],
    reviews: [],
  },
{
    slug: "north-end",
    citySlug: "tacoma",
    name: "North End",
    zipCodes: ["98403", "98406", "98407"],
    geo: { lat: 47.2735, lng: -122.4889 },
    heroImage:
      "/blog/modern-home-driveway-at-sunset.webp",
    heroEyebrow: "Tacoma · North End",
    introCopy:
      "Tacoma's North End is established urban-residential living near Point Defiance, Ruston Way, and the Proctor village core — historic and mid-century stock where micro-location, parking, and school lines matter more than a citywide median.",
    characteristics: {
      medianHomeYear: "1920 – 1965",
      architecturalStyles: ["Craftsman bungalow", "Tudor / period revival", "Mid-century ranch"],
      typicalLotSize: "0.10 – 0.25 acres",
      notes:
        "Selected streets sit near historic or conservation overlays — confirm exterior-work rules before pricing a renovation story into list price. Street-parking patterns and permit zones vary block by block.",
    },
    communityOrgs: [
      {
        name: "Proctor District",
        url: "https://www.proctordistrict.com/",
        context: "Walkable North End village hub for shops, dining, and the seasonal farmers market.",
      },
      {
        name: "Tacoma Public Schools",
        url: "https://www.tacomaschools.org/",
        context: "North End addresses commonly feed Stadium or Silas pathways — verify elementary and high school by parcel.",
      },
    ],
    thoroughfares: ["N Proctor St", "N Pearl St", "N 21st St", "Ruston Way"],
    landmarks: ["Point Defiance Park", "Proctor District", "Ruston Way Waterfront", "University of Puget Sound"],
    dispatchCopy:
      "From our Lake Tapps base we reach Tacoma's North End via SR-410 → I-5 / Pearl Street corridors, typically inside a 30–40 minute window for inspections and twilight photography. Point Defiance weekend traffic and Proctor event days change curb availability — we pad showing times accordingly.",
    adjacent: [
      {
        name: "Proctor District",
        citySlug: "tacoma",
        neighborhoodSlug: "proctor-district",
        blurb: "Walkable village core around N Proctor and N 26th — retail, Blue Mouse, and school-adjacent streets.",
      },
      {
        name: "Stadium District",
        citySlug: "tacoma",
        neighborhoodSlug: "stadium-district",
        blurb: "Historic downtown-edge pocket around Stadium High and Wright Park — denser urban patterns and event logistics.",
      },
      {
        name: "South Tacoma",
        citySlug: "tacoma",
        neighborhoodSlug: "south-tacoma",
        blurb: "South-central corridor around South Tacoma Way and Wapato Park — practical mid-century stock and I-5 commute logic.",
      },
      {
        name: "West Slope",
        citySlug: "tacoma",
        neighborhoodSlug: "west-slope",
        blurb: "Narrows-facing terraces and Titlow / Narrowmoor living — view lots and SR-16 commute logic west of the North End grid.",
      },
      {
        name: "Northeast Tacoma",
        citySlug: "tacoma",
        neighborhoodSlug: "northeast-tacoma",
        blurb: "East-of-Commencement-Bay district in ZIP 98422 — Norpoint Park and Marine View Drive (SR-509) living, a different micro-market than the North End grid.",
      },
      {
        name: "Tacoma (City)",
        citySlug: "tacoma",
        blurb: "Parent hub — Stadium, West Slope, and South Tacoma micro-markets on the same urban desk.",
      },
      {
        name: "Summit",
        citySlug: "puyallup",
        neighborhoodSlug: "summit",
        blurb: "East Pierce CDP toward Canyon Road — a common cross-shop for buyers wanting more lot size.",
      },
      {
        name: "Federal Way",
        citySlug: "federal-way",
        blurb: "South King neighbor — Twin Lakes and West Campus comparison set for commute shoppers.",
      },
      {
        name: "Puyallup",
        citySlug: "puyallup",
        blurb: "Valley and South Hill inventory when North End pricing stretches the budget.",
      },
    ],
    reviews: [
      {
        author: "Claire & Nate R.",
        zip: "98406",
        rating: 5,
        quote:
          "They priced our Craftsman against North End streets — not a Tacoma average — and flagged the parking story buyers would ask about. We were under contract in the first stretch.",
      },
      {
        author: "Diego M.",
        zip: "98407",
        rating: 5,
        quote:
          "Point Defiance and Proctor were sold with real lifestyle detail, and school boundaries were confirmed before we listed. No surprises in escrow.",
      },
    ],
  },
{
    slug: "stadium-district",
    citySlug: "tacoma",
    name: "Stadium District",
    zipCodes: ["98403"],
    geo: { lat: 47.2638, lng: -122.4506 },
    heroImage:
      "/blog/modern-home-driveway-at-sunset.webp",
    heroEyebrow: "Tacoma · Stadium District",
    introCopy:
      "Tacoma's Stadium District is the historic pocket around Stadium High School and Wright Park — period homes, downtown-edge density, and school-pathway demand where micro-location comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "1910 – 1955",
      architecturalStyles: ["Craftsman bungalow", "Period revival", "Early multifamily / duplex"],
      typicalLotSize: "0.08 – 0.20 acres",
      notes:
        "Selected streets sit near historic or conservation overlays — confirm exterior-work rules before pricing a renovation story into list price. Stadium High event days and downtown festivals change curb availability on showing days.",
    },
    communityOrgs: [
      {
        name: "Metro Parks Tacoma — Wright Park",
        url: "https://www.metroparkstacoma.org/place/wright-park/",
        context: "Everyday open-space anchor with the W.W. Seymour Botanical Conservatory.",
      },
      {
        name: "Tacoma Public Schools",
        url: "https://www.tacomaschools.org/",
        context: "Stadium High School is the neighborhood namesake — verify elementary and middle pathways by parcel.",
      },
    ],
    thoroughfares: ["Stadium Way", "Division Ave", "N 1st St", "Yakima Ave"],
    landmarks: [
      "Stadium High School",
      "Wright Park",
      "W.W. Seymour Botanical Conservatory",
      "Annie Wright Schools",
      "Downtown Tacoma",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Tacoma's Stadium District via SR-410 → I-5 / downtown arterials, typically inside a 30–40 minute window for inspections and twilight photography. Stadium High event days and downtown festival weekends tighten curb space near Division Avenue and Stadium Way — we pad showing times accordingly.",
    adjacent: [
      {
        name: "North End",
        citySlug: "tacoma",
        neighborhoodSlug: "north-end",
        blurb: "Northern residential corridor — Point Defiance, Proctor village, and broader 98406 / 98407 fabric.",
      },
      {
        name: "Hilltop",
        citySlug: "tacoma",
        neighborhoodSlug: "hilltop",
        blurb: "Historic bluff-top neighbor just south — Victorian and Craftsman stock along the T Line on M.L.K. Way.",
      },
      {
        name: "Downtown Tacoma",
        citySlug: "tacoma",
        neighborhoodSlug: "downtown-tacoma",
        blurb: "Regional growth center just south along Pacific Ave — condos in new and converted historic buildings, the T Line, and the museum blocks.",
      },
      {
        name: "South Tacoma",
        citySlug: "tacoma",
        neighborhoodSlug: "south-tacoma",
        blurb: "South-central corridor around South Tacoma Way and Wapato Park — practical mid-century stock and I-5 commute logic.",
      },
      {
        name: "West Slope",
        citySlug: "tacoma",
        neighborhoodSlug: "west-slope",
        blurb: "Narrows-facing terraces and Titlow / Narrowmoor living — view lots and SR-16 commute logic west of downtown.",
      },
      {
        name: "Tacoma (City)",
        citySlug: "tacoma",
        blurb: "Parent hub — Proctor, West Slope, and South Tacoma micro-markets on the same urban desk.",
      },
      {
        name: "Summit",
        citySlug: "puyallup",
        neighborhoodSlug: "summit",
        blurb: "East Pierce CDP toward Canyon Road — a common cross-shop for buyers wanting more lot size.",
      },
      {
        name: "Federal Way",
        citySlug: "federal-way",
        blurb: "South King neighbor — Twin Lakes and West Campus comparison set for commute shoppers.",
      },
    ],
    reviews: [
      {
        author: "Priya & Evan L.",
        zip: "98403",
        rating: 5,
        quote:
          "They priced us against Stadium streets — not a Tacoma average — and explained how event-day parking would show up in buyer feedback. We were under contract without chasing the market down.",
      },
      {
        author: "Marcus W.",
        zip: "98403",
        rating: 5,
        quote:
          "Wright Park and Stadium High were sold as real daily life, not fluff. Overlay and school details were confirmed before we listed, and escrow stayed clean.",
      },
    ],
  },
{
    slug: "hilltop",
    citySlug: "tacoma",
    name: "Hilltop",
    zipCodes: ["98405"],
    geo: { lat: 47.2519, lng: -122.4518 },
    heroImage:
      "/blog/modern-home-driveway-at-sunset.webp",
    heroEyebrow: "Tacoma · Hilltop",
    introCopy:
      "Hilltop is Tacoma's historic bluff-top neighborhood along Martin Luther King Jr. Way, just south of the Stadium District — Victorian and Craftsman-era housing, the T Line streetcar, a hospital cluster known as the Medical Mile, and landmark rules where block-level comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "1880s – 1950, with newer infill and townhomes",
      architecturalStyles: ["Victorian / Queen Anne", "Craftsman bungalow", "American foursquare", "Duplex / apartment"],
      typicalLotSize: "Historic 25' x 130' platting, often combined; varies by block",
      notes:
        "Hilltop's historic housing was platted on narrow lots, so house sizes and lot configurations can differ sharply on the same block. South J Street's Victorian Row is on the National Register of Historic Places, and individually designated City Landmarks need Landmarks Preservation Commission approval for exterior changes — confirm any parcel's status and zoning before pricing a renovation, addition, or ADU story into list price.",
    },
    communityOrgs: [
      {
        name: "Hilltop Business Association",
        url: "https://www.hilltopba.org/",
        context: "Business-district association supporting and promoting businesses along Martin Luther King Jr. Way.",
      },
      {
        name: "Sound Transit — T Line",
        url: "https://www.soundtransit.org/ride-with-us/routes-schedules/t-line",
        context: "Streetcar service through Hilltop on M.L.K. Way since the extension opened September 16, 2023, including the Hilltop District station.",
      },
      {
        name: "Tacoma Historic Districts & Landmarks",
        url: "https://tacoma.gov/government/departments/planning-and-development-services/historic-preservation/tacomas-historic-districts-landmarks/",
        context: "City guidance on landmarks, historic districts, and design review for exterior changes.",
      },
      {
        name: "Tacoma Public Schools",
        url: "https://www.tacomaschools.org/",
        context: "Hilltop addresses need parcel-level elementary, middle, and high school confirmation — ZIP alone is not enough.",
      },
    ],
    thoroughfares: [
      "Martin Luther King Jr. Way",
      "S 11th St",
      "S 6th Ave",
      "Division Ave",
      "Tacoma Ave S",
      "S J St",
    ],
    landmarks: [
      "Hilltop District T Line station",
      "MultiCare Tacoma General Hospital",
      "St. Joseph Medical Center",
      "The Evergreen State College Tacoma",
      "South J Street Victorian Row",
      "Hilltop business district",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Hilltop via SR-410 → I-5 and the downtown Tacoma exits, typically inside a 30–40 minute window for inspections and twilight photography. T Line operations, hospital-area traffic, and narrow street parking change curb availability on showing days — we pad schedules accordingly.",
    adjacent: [
      {
        name: "Stadium District",
        citySlug: "tacoma",
        neighborhoodSlug: "stadium-district",
        blurb: "Historic pocket just north around Stadium High and Wright Park — period homes and downtown-edge density on the same T Line corridor.",
      },
      {
        name: "North End",
        citySlug: "tacoma",
        neighborhoodSlug: "north-end",
        blurb: "Northern residential corridor — Point Defiance, Proctor village, and broader 98406 / 98407 fabric.",
      },
      {
        name: "Proctor District",
        citySlug: "tacoma",
        neighborhoodSlug: "proctor-district",
        blurb: "Walkable village core around N Proctor and N 26th — a common cross-shop for walkability and Craftsman streets.",
      },
      {
        name: "South Tacoma",
        citySlug: "tacoma",
        neighborhoodSlug: "south-tacoma",
        blurb: "South-central corridor around South Tacoma Way and Wapato Park — practical mid-century stock and I-5 commute logic.",
      },
      {
        name: "Tacoma (City)",
        citySlug: "tacoma",
        blurb: "Parent hub — North End, Proctor, Stadium, West Slope, and South Tacoma micro-markets on the same urban desk.",
      },
      {
        name: "Puyallup",
        citySlug: "puyallup",
        blurb: "Valley and South Hill inventory when Tacoma pricing stretches the budget.",
      },
    ],
    reviews: [],
  },
{
    slug: "downtown-tacoma",
    citySlug: "tacoma",
    name: "Downtown Tacoma",
    // Downtown Tacoma 98402: Tacoma Art Museum (1701 Pacific Ave), Museum of
    // Glass (1801 Dock St), UW Tacoma (1900 Commerce St), and the Main Library
    // (1102 Tacoma Ave S) all use 98402. The ZIP is not the regional growth
    // center boundary.
    zipCodes: ["98402"],
    // Geo anchor: "Downtown Tacoma" place node (quarter), OpenStreetMap Nominatim. Not a boundary.
    geo: { lat: 47.2497434, lng: -122.4390969 },
    heroImage: "/blog/modern-home-exterior-at-dusk.webp",
    heroEyebrow: "Tacoma · Downtown Tacoma",
    introCopy:
      "Downtown Tacoma is the city's regional growth center along Pacific Avenue and the Thea Foss Waterway — condos in new and converted historic buildings, the Union Depot/Warehouse and Old City Hall historic districts, the T Line, UW Tacoma, and the museum blocks, where building-level comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "Varies by building — historic conversions and newer construction; confirm with the Pierce County Assessor-Treasurer",
      architecturalStyles: ["Condominium buildings", "Converted historic commercial and warehouse buildings", "Apartment buildings"],
      typicalLotSize: "Mostly condominium units — confirm unit and parcel data with the Pierce County Assessor-Treasurer",
      notes:
        "Two of Tacoma's four locally designated historic districts are downtown: the Union Depot/Warehouse Historic District, surrounded by the Union Station Conservation District, and the Old City Hall Historic District. Exterior changes in those areas go through city design review. For condo resales, review the association's resale certificate, budget, reserves, and rules, and ask whether the building is inside the Downtown Tacoma Business Improvement Area, which levies annual assessments on buildings and real estate inside its boundaries.",
    },
    communityOrgs: [
      {
        name: "Tacoma Historic Districts & Landmarks",
        url: "https://tacoma.gov/government/departments/planning-and-development-services/historic-preservation/tacomas-historic-districts-landmarks/",
        context: "City guidance on the Union Depot/Warehouse and Old City Hall historic districts and design review for exterior changes.",
      },
      {
        name: "Downtown Tacoma Partnership",
        url: "https://www.tacomachamber.org/downtown-tacoma-partnership.html",
        context: "Operating name of the Downtown Tacoma Business Improvement Area, created in 1988, which provides safe-and-clean, beautification, and retail-support services.",
      },
      {
        name: "Sound Transit — T Line",
        url: "https://www.soundtransit.org/ride-with-us/routes-schedules/t-line",
        context: "Streetcar between Tacoma Dome and St. Joseph, with downtown stops including Union Station, Convention Center, Theater District, and Old City Hall.",
      },
      {
        name: "City of Tacoma — South Downtown Subarea Plan",
        url: "https://cms.cityoftacoma.org/planning/dome-brewery%20subarea/Final%20South%20Downtown%20Subarea%20Plan%20%2812-17-13%29%287-22-14%29.pdf",
        context: "City plan for the southern half of downtown — the Dome, Brewery, and UW Tacoma/Museum districts and the southern Foss Waterway and Hillside.",
      },
      {
        name: "Tacoma Public Schools",
        url: "https://www.tacomaschools.org/",
        context: "Downtown addresses need address-level elementary, middle, and high school confirmation — ZIP alone is not enough.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel and condo-unit data, assessed value, and property-tax records for downtown addresses.",
      },
    ],
    thoroughfares: [
      "Pacific Ave",
      "Commerce St",
      "Broadway",
      "Market St",
      "Tacoma Ave S",
      "Dock St",
      "I-705",
    ],
    landmarks: [
      "Union Station",
      "Old City Hall",
      "Tacoma Art Museum",
      "Museum of Glass and the Chihuly Bridge of Glass",
      "Washington State History Museum",
      "UW Tacoma",
      "Thea Foss Waterway",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach downtown Tacoma via SR-410 and SR-167 to I-5 and I-705. Garage access, loading zones, building entry rules, and event traffic near the museums and theaters change showing logistics downtown, so we confirm parking and building access for each unit before a showing or photo shoot.",
    adjacent: [
      {
        name: "Stadium District",
        citySlug: "tacoma",
        neighborhoodSlug: "stadium-district",
        blurb: "Historic pocket just north around Stadium High and Wright Park — period homes and downtown-edge density on the same T Line corridor.",
      },
      {
        name: "Hilltop",
        citySlug: "tacoma",
        neighborhoodSlug: "hilltop",
        blurb: "Bluff-top neighbor to the west along M.L.K. Jr. Way — Victorian and Craftsman stock and the T Line's Hilltop extension.",
      },
      {
        name: "Northeast Tacoma",
        citySlug: "tacoma",
        neighborhoodSlug: "northeast-tacoma",
        blurb: "Across Commencement Bay in 98422 — single-family streets on Marine View Drive for buyers trading downtown density for space.",
      },
      {
        name: "Tacoma (City)",
        citySlug: "tacoma",
        blurb: "Parent hub — North End, Proctor, West Slope, and South Tacoma micro-markets on the same urban desk.",
      },
      {
        name: "Puyallup",
        citySlug: "puyallup",
        blurb: "Valley city to the southeast — a common cross-shop for buyers weighing a downtown condo against a single-family home.",
      },
    ],
    reviews: [],
  },
{
    slug: "lincoln-district",
    citySlug: "tacoma",
    name: "Lincoln District",
    zipCodes: ["98418", "98408"],
    geo: { lat: 47.2245, lng: -122.4462 },
    heroImage:
      "/blog/modern-home-driveway-at-sunset.webp",
    heroEyebrow: "Tacoma · Lincoln District",
    introCopy:
      "The Lincoln District is Tacoma's south-end neighborhood around the South 38th Street business corridor, Lincoln High School (opened 1914), and Lincoln Park — streetcar-era housing, a streetscape rebuilt by the City in 2018, and mixed-use zoning where block-level comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "1900s – 1950s, with mid-century and newer infill",
      architecturalStyles: ["Craftsman bungalow", "Early 20th-century cottage", "Mid-century rambler", "Infill / townhome"],
      typicalLotSize: "Grid platting, commonly ~5,000 – 6,500 sq ft; varies by block",
      notes:
        "Tacoma's south end developed in the late 1800s and early 1900s along the streetcar line, and many business-district buildings pre-date the 1940s. The South 38th Street core is a designated mixed-use center, so zoning can change block to block — confirm any parcel's zoning and infill or ADU potential before pricing it into list price.",
    },
    communityOrgs: [
      {
        name: "City of Tacoma — Lincoln Neighborhood Revitalization",
        url: "https://cityoftacoma.org/cms/one.aspx?pageId=85641",
        context: "City project that rebuilt the South 38th Street streetscape, upgraded utilities, and added public art; improvements unveiled November 17, 2018.",
      },
      {
        name: "Tacoma Public Schools",
        url: "https://www.tacomaschools.org/",
        context: "Lincoln District addresses need parcel-level elementary, middle, and high school confirmation — ZIP alone is not enough.",
      },
      {
        name: "Metro Parks Tacoma",
        url: "https://www.metroparkstacoma.org/",
        context: "Park district for Lincoln Park and other open space near the neighborhood.",
      },
      {
        name: "Tacoma Planning & Development Services",
        url: "https://www.cityoftacoma.org/government/city_departments/planning_and_development_services",
        context: "Permits, zoning, and infill / ADU questions for mixed-use-center parcels.",
      },
    ],
    thoroughfares: [
      "S 38th St",
      "S Yakima Ave",
      "S G St",
      "S Park Ave",
      "Tacoma Ave S",
      "I-5",
    ],
    landmarks: [
      "Lincoln High School",
      "Lincoln Park",
      "Lincoln International Business District",
      "South 38th Street gateway public art",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach the Lincoln District via SR-410 → SR-167 → I-5 and the South 38th Street exit, typically inside a 30–40 minute window for inspections and twilight photography. School-day traffic around Lincoln High and business-district parking change curb availability on showing days — we pad schedules accordingly.",
    adjacent: [
      {
        name: "McKinley",
        citySlug: "tacoma",
        neighborhoodSlug: "mckinley",
        blurb: "Compare McKinley Park access and parcel-specific diligence in another Tacoma neighborhood; price each area separately.",
      },
      {
        name: "South Tacoma",
        citySlug: "tacoma",
        neighborhoodSlug: "south-tacoma",
        blurb: "South-central corridor around South Tacoma Way and Wapato Park — practical mid-century stock and the same I-5 commute logic.",
      },
      {
        name: "Hilltop",
        citySlug: "tacoma",
        neighborhoodSlug: "hilltop",
        blurb: "Historic bluff-top neighborhood to the north along M.L.K. Jr. Way — Victorian and Craftsman stock on the T Line.",
      },
      {
        name: "Stadium District",
        citySlug: "tacoma",
        neighborhoodSlug: "stadium-district",
        blurb: "Historic pocket around Stadium High and Wright Park — period homes and downtown-edge density.",
      },
      {
        name: "Fern Hill",
        citySlug: "tacoma",
        neighborhoodSlug: "fern-hill",
        blurb: "South-end pocket around South 84th and Park Avenue in 98444 — the next major residential grid south of the Lincoln corridor.",
      },
      {
        name: "Tacoma (City)",
        citySlug: "tacoma",
        blurb: "Parent hub — North End, Proctor, Stadium, Hilltop, West Slope, South Tacoma, and Lincoln micro-markets on the same urban desk.",
      },
      {
        name: "Puyallup",
        citySlug: "puyallup",
        blurb: "Valley and South Hill inventory when Tacoma pricing stretches the budget.",
      },
    ],
    reviews: [],
  },
{
    slug: "south-tacoma",
    citySlug: "tacoma",
    name: "South Tacoma",
    zipCodes: ["98409"],
    geo: { lat: 47.2097, lng: -122.4826 },
    heroImage:
      "/blog/modern-home-driveway-at-sunset.webp",
    heroEyebrow: "Tacoma · South Tacoma",
    introCopy:
      "Tacoma's South Tacoma corridor is the south-central pocket around South Tacoma Way and Wapato Park — mid-century stock, mall-adjacent convenience, and I-5 commute logic where micro-location comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "1945 – 1975",
      architecturalStyles: ["Mid-century ranch", "Postwar craftsman", "Modest multifamily"],
      typicalLotSize: "0.12 – 0.25 acres",
      notes:
        "Arterial noise, commercial overlays near South Tacoma Way, and renovation quality vary street by street. Confirm zoning before pricing a renovation or ADU story into list price.",
    },
    communityOrgs: [
      {
        name: "Metro Parks Tacoma — Wapato Park",
        url: "https://www.metroparkstacoma.org/place/wapato-park/",
        context: "Lake paths and recreation anchoring South Tacoma outdoor routines.",
      },
      {
        name: "Tacoma Public Schools",
        url: "https://www.tacomaschools.org/",
        context: "South Tacoma addresses need parcel-level elementary, middle, and high-school confirmation — ZIP alone is not enough.",
      },
    ],
    thoroughfares: ["S Tacoma Way", "S 38th St", "S 56th St", "I-5"],
    landmarks: [
      "Wapato Park",
      "South Tacoma Way",
      "Tacoma Mall",
      "Tacoma Public Library — South Tacoma",
      "I-5 / South Tacoma Interchange",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Tacoma's South Tacoma corridor via SR-410 → I-5, typically inside a 25–35 minute window for inspections and twilight photography. South Tacoma Way traffic and mall-area congestion change curb availability on showing days — we pad schedules accordingly.",
    adjacent: [
      {
        name: "North End",
        citySlug: "tacoma",
        neighborhoodSlug: "north-end",
        blurb: "Northern residential corridor — Point Defiance, Proctor village, and broader 98406 / 98407 fabric.",
      },
      {
        name: "Stadium District",
        citySlug: "tacoma",
        neighborhoodSlug: "stadium-district",
        blurb: "Historic downtown-edge pocket around Stadium High and Wright Park — denser urban patterns and event logistics.",
      },
      {
        name: "Fern Hill",
        citySlug: "tacoma",
        neighborhoodSlug: "fern-hill",
        blurb: "South-end pocket around South 84th and Park Avenue in 98444 — park, elementary, and library branch south of the South Tacoma corridor.",
      },
      {
        name: "Tacoma (City)",
        citySlug: "tacoma",
        blurb: "Parent hub — Proctor, Stadium, West Slope, and South Tacoma micro-markets on the same urban desk.",
      },
      {
        name: "Federal Way",
        citySlug: "federal-way",
        blurb: "South King neighbor — Twin Lakes and West Campus comparison set for commute shoppers.",
      },
      {
        name: "Summit",
        citySlug: "puyallup",
        neighborhoodSlug: "summit",
        blurb: "East Pierce CDP toward Canyon Road — a common cross-shop for buyers wanting more lot size.",
      },
    ],
    reviews: [
      {
        author: "Jordan & Mei K.",
        zip: "98409",
        rating: 5,
        quote:
          "They priced our ranch against South Tacoma streets — not a Tacoma average — and explained how South Tacoma Way traffic would show up in buyer feedback. We were under contract without chasing the market down.",
      },
      {
        author: "Andre T.",
        zip: "98409",
        rating: 5,
        quote:
          "Wapato Park and the I-5 commute were sold as real daily life, not fluff. School and zoning details were confirmed before we listed, and escrow stayed clean.",
      },
    ],
  },
{
    slug: "fern-hill",
    citySlug: "tacoma",
    name: "Fern Hill",
    zipCodes: ["98444"],
    geo: { lat: 47.1869, lng: -122.4435 },
    heroImage:
      "/blog/craftsman-home-in-evergreen-trees.webp",
    heroEyebrow: "Tacoma · Fern Hill",
    introCopy:
      "Fern Hill is Tacoma's south-end neighborhood around South 84th Street and Park Avenue in ZIP 98444 — Fern Hill Park, Fern Hill Elementary, a Tacoma Public Library branch, and Pacific Avenue (SR-7) access where street-level comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "1900s – 1960s, with later infill",
      architecturalStyles: ["Early 20th-century cottage", "Craftsman bungalow", "Mid-century ranch", "Modest multifamily"],
      typicalLotSize: "Grid platting; size varies by block — confirm with the Pierce County Assessor",
      notes:
        "Fern Hill's business-district core sits near South 84th Street and Park Avenue, with Pacific Avenue (SR-7) as the east-side arterial. Housing quality, arterial noise, and renovation level change street by street — confirm zoning and any infill or ADU path before pricing those into list price.",
    },
    communityOrgs: [
      {
        name: "Metro Parks Tacoma — Fern Hill Park",
        url: "https://www.parkstacoma.gov/place/fern-hill-park/",
        context: "2.01-acre neighborhood park at 502 South 88th Street with inclusive play equipment.",
      },
      {
        name: "Tacoma Public Schools — Fern Hill Elementary",
        url: "https://fh.tacomaschools.org/",
        context: "Campus at 8442 South Park Avenue; confirm elementary, middle, and high-school assignment by address.",
      },
      {
        name: "Tacoma Public Library — Fern Hill Branch",
        url: "https://www.tacomalibrary.org/locations/2/",
        context: "Branch library at 765 South 84th Street near the neighborhood business district.",
      },
      {
        name: "Tacoma Planning & Development Services",
        url: "https://www.cityoftacoma.org/government/city_departments/planning_and_development_services",
        context: "Permits, zoning, and infill / ADU questions for Fern Hill parcels.",
      },
    ],
    thoroughfares: [
      "S 84th St",
      "S Park Ave",
      "Pacific Ave S (SR-7)",
      "S Yakima Ave",
      "Tacoma Ave S",
      "S 88th St",
      "I-5",
    ],
    landmarks: [
      "Fern Hill Park",
      "Fern Hill Elementary School",
      "Tacoma Public Library — Fern Hill Branch",
      "South 84th & Park Avenue business district",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Fern Hill via SR-410 → SR-167 → I-5 and the South 84th / Pacific Avenue approaches, typically inside a 30–40 minute window for inspections and twilight photography. School pickup near Fern Hill Elementary and Pacific Avenue traffic change curb availability on weekday afternoons — we schedule showings around both.",
    adjacent: [
      {
        name: "McKinley",
        citySlug: "tacoma",
        neighborhoodSlug: "mckinley",
        blurb: "Compare McKinley Park access and parcel-specific diligence in another Tacoma neighborhood; price each area separately.",
      },
      {
        name: "South Tacoma",
        citySlug: "tacoma",
        neighborhoodSlug: "south-tacoma",
        blurb: "South-central corridor around South Tacoma Way and Wapato Park — the closest Tacoma spoke to the north and west.",
      },
      {
        name: "Lincoln District",
        citySlug: "tacoma",
        neighborhoodSlug: "lincoln-district",
        blurb: "South 38th Street business corridor, Lincoln High, and Lincoln Park — the next major south-end pocket north of Fern Hill.",
      },
      {
        name: "Tacoma (City)",
        citySlug: "tacoma",
        blurb: "Parent hub — North End, Proctor, Stadium, Hilltop, Lincoln, South Tacoma, West Slope, and Fern Hill on the same urban desk.",
      },
      {
        name: "Puyallup",
        citySlug: "puyallup",
        blurb: "Valley and South Hill inventory when Tacoma pricing stretches the budget.",
      },
    ],
    reviews: [],
  },
{
    slug: "west-slope",
    citySlug: "tacoma",
    name: "West Slope",
    zipCodes: ["98465", "98466"],
    geo: { lat: 47.2554, lng: -122.5218 },
    heroImage:
      "/blog/modern-home-driveway-at-sunset.webp",
    heroEyebrow: "Tacoma · West Slope",
    introCopy:
      "Tacoma's West Slope is the Narrows-facing hillside around Narrowmoor and Titlow — mid-century view lots, terrace plats, and SR-16 commute logic where micro-location comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "1950 – 1975",
      architecturalStyles: ["Mid-century ranch", "Northwest contemporary", "View-oriented custom"],
      typicalLotSize: "0.20 – 0.40 acres; terrace / through-lots in Narrowmoor",
      notes:
        "View corridors, slope drainage, and shoreline-adjacent setbacks can matter as much as interior finishes. Confirm any design-guideline or overlay expectations before pricing a renovation story into list price.",
    },
    communityOrgs: [
      {
        name: "Metro Parks Tacoma — Titlow Park",
        url: "https://www.metroparkstacoma.org/place/titlow-park/",
        context: "Waterfront park and beach access anchoring West Slope outdoor routines.",
      },
      {
        name: "Tacoma Public Schools",
        url: "https://www.tacomaschools.org/",
        context: "West Slope addresses need parcel-level elementary, middle, and high-school confirmation — ZIP alone is not enough.",
      },
    ],
    thoroughfares: ["S Jackson Ave", "6th Ave", "S 19th St", "SR-16"],
    landmarks: [
      "Titlow Park",
      "Tacoma Narrows Bridge",
      "Narrowmoor",
      "China Lake Park",
      "Point Defiance Park",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Tacoma's West Slope via SR-410 → I-5 / SR-16, typically inside a 30–40 minute window for inspections and twilight photography. Narrows Bridge traffic and 6th Avenue / 19th Street arterial timing change curb availability on showing days — we pad schedules accordingly.",
    adjacent: [
      {
        name: "North End",
        citySlug: "tacoma",
        neighborhoodSlug: "north-end",
        blurb: "Northern residential corridor — Point Defiance, Proctor village, and broader 98406 / 98407 fabric.",
      },
      {
        name: "Stadium District",
        citySlug: "tacoma",
        neighborhoodSlug: "stadium-district",
        blurb: "Historic downtown-edge pocket around Stadium High and Wright Park — denser urban patterns and event logistics.",
      },
      {
        name: "Tacoma (City)",
        citySlug: "tacoma",
        blurb: "Parent hub — Proctor, Stadium, and South Tacoma micro-markets on the same urban desk.",
      },
      {
        name: "Federal Way",
        citySlug: "federal-way",
        blurb: "South King neighbor — Twin Lakes and West Campus comparison set for commute shoppers.",
      },
      {
        name: "Summit",
        citySlug: "puyallup",
        neighborhoodSlug: "summit",
        blurb: "East Pierce CDP toward Canyon Road — a common cross-shop for buyers wanting more lot size.",
      },
    ],
    reviews: [
      {
        author: "Elena & Chris B.",
        zip: "98466",
        rating: 5,
        quote:
          "They priced our Narrowmoor view against West Slope streets — not a Tacoma average — and explained how slope drainage would show up in inspections. We were under contract without chasing the market down.",
      },
      {
        author: "Omar S.",
        zip: "98465",
        rating: 5,
        quote:
          "Titlow and the Narrows Bridge were sold as real daily life, not fluff. School and overlay details were confirmed before we listed, and escrow stayed clean.",
      },
    ],
  },
{
    slug: "tapps-island",
    citySlug: "lake-tapps",
    name: "Tapps Island",
    zipCodes: ["98391", "98092"],
    geo: { lat: 47.2401, lng: -122.1626 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67d84788b3b88386e8c24f01_sell%20your%20home%20in%20east%20pierce%20county.jpg",
    heroEyebrow: "Lake Tapps · Tapps Island",
    introCopy:
      "Tapps Island is Lake Tapps’ signature island neighborhood—where buying and selling often come down to waterfront access, dock reality, and HOA expectations alongside the usual home-prep checklist.",
    characteristics: {
      medianHomeYear: "1980 – 2005",
      architecturalStyles: [
        "Waterfront craftsman",
        "Northwest contemporary",
        "Custom remodels",
      ],
      typicalLotSize: "0.25 – 1+ acres; waterfront/island lots vary by frontage",
      notes:
        "Waterfront underwriting (view lines, shoreline condition, dock usability) is usually the decision driver—not a citywide lot-size average.",
    },
    communityOrgs: [
      {
        name: "Dieringer School District",
        url: "https://www.dieringer.wednet.edu/",
        context:
          "Lake Tapps-area education anchor; confirm attendance boundaries by address.",
      },
      {
        name: "Sumner-Bonney Lake School District",
        url: "https://www.sumnersd.org/",
        context:
          "Often relevant for southern shoreline access points; verify school splits by parcel.",
      },
      {
        name: "Cascade Water Alliance",
        url: "https://cascadewater.org/",
        context:
          "Lake operations and reservoir timing—important context for waterfront prep and seasonal expectations.",
      },
    ],
    thoroughfares: ["W Tapps Dr E", "Tapps Dr E", "214th Ave E"],
    landmarks: ["Tapps Island Golf Course", "Lake Tapps County Park", "Allan Yorke Park"],
    dispatchCopy:
      "Our team’s dispatch starts on Lake Tapps and stays neighborhood-close—so when you’re evaluating waterfront availability, dock timing, or shoreline-protection needs, we can sequence inspections and showings around what actually matters on the island.",
    adjacent: [
      {
        name: "Driftwood Point",
        citySlug: "lake-tapps",
        neighborhoodSlug: "driftwood-point",
        blurb:
          "More “community beach + active waterfront” energy with near-shore lifestyle appeal.",
      },
      {
        name: "Snag Island",
        citySlug: "lake-tapps",
        neighborhoodSlug: "snag-island",
        blurb:
          "Quieter coves and filtered/open-water views—often chosen for privacy and long-term calm.",
      },
      {
        name: "Church Lake Waterfront",
        citySlug: "lake-tapps",
        neighborhoodSlug: "church-lake-waterfront",
        blurb:
          "Church Lake frontage and dock access considerations—paired with island-style living expectations.",
      },
    ],
    reviews: [
      {
        author: "Andre P.",
        zip: "98391",
        rating: 5,
        quote:
          "They didn’t just show us pictures—they helped us understand dock reality and shoreline prep. We priced with confidence and moved quickly.",
      },
      {
        author: "Jordan & Sam R.",
        zip: "98092",
        rating: 5,
        quote:
          "The process felt neighborhood-specific. The team organized waterfront due diligence so we weren’t reacting late in escrow.",
      },
    ],
  },
{
    slug: "driftwood-point",
    citySlug: "lake-tapps",
    name: "Driftwood Point",
    zipCodes: ["98391", "98092"],
    geo: { lat: 47.2296, lng: -122.1730 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67d84788b3b88386e8c24f01_sell%20your%20home%20in%20east%20pierce%20county.jpg",
    heroEyebrow: "Lake Tapps · Driftwood Point",
    introCopy:
      "Driftwood Point is an active Lake Tapps pocket where waterfront access, shoreline rules, and everyday “launch-from-home” routines influence both pricing and buyer fit.",
    characteristics: {
      medianHomeYear: "1975 – 2003",
      architecturalStyles: [
        "Ranch & waterfront ranch",
        "Northwest craftsman",
        "Waterfront remodels",
      ],
      typicalLotSize: "0.20 – 1+ acres; near-shore lots vary by view corridor",
      notes:
        "Dock and shoreline planning tends to be the underwriting starting point, especially for buyers comparing active-water lifestyles.",
    },
    communityOrgs: [
      {
        name: "Dieringer School District",
        url: "https://www.dieringer.wednet.edu/",
        context: "Lake Tapps-area school anchor; confirm boundaries by address.",
      },
      {
        name: "Cascade Water Alliance",
        url: "https://cascadewater.org/",
        context: "Reservoir timing context for waterfront photography and planning.",
      },
      {
        name: "Sumner-Bonney Lake School District",
        url: "https://www.sumnersd.org/",
        context: "Often relevant near southern shoreline access points; verify by parcel.",
      },
    ],
    thoroughfares: ["Tapps Dr E", "214th Ave E", "W Tapps Dr E"],
    landmarks: ["Driftwood Point Community Waterfront Area", "Lake Tapps County Park", "Allan Yorke Park"],
    dispatchCopy:
      "We keep Driftwood Point showings logistics-tight so buyers can evaluate how the neighborhood fits real routines—dock access, seasonal expectations, and convenient access to nearby everyday services.",
    adjacent: [
      {
        name: "Tapps Island",
        citySlug: "lake-tapps",
        neighborhoodSlug: "tapps-island",
        blurb: "Island lifestyle anchor—often chosen for golf-course access and calm waterfront living.",
      },
      {
        name: "Tacoma Point",
        citySlug: "lake-tapps",
        neighborhoodSlug: "tacoma-point",
        blurb: "North/shipping-lifestyle feel—buyers who want waterfront charm with practical access compare here.",
      },
      {
        name: "Church Lake Waterfront",
        citySlug: "lake-tapps",
        neighborhoodSlug: "church-lake-waterfront",
        blurb: "Frontage and dock considerations that support the broader Church Lake live/work playbook.",
      },
    ],
    reviews: [
      {
        author: "Maya S.",
        zip: "98391",
        rating: 5,
        quote:
          "They helped us understand what to ask about shoreline and dock plans before we got attached. That saved us later.",
      },
      {
        author: "Chris & Alina T.",
        zip: "98092",
        rating: 5,
        quote:
          "Driftwood Point felt “walk-in” to lake life, and the team matched us with the right neighborhoods and comps—no generic advice.",
      },
    ],
  },
{
    slug: "tacoma-point",
    citySlug: "lake-tapps",
    name: "Tacoma Point",
    zipCodes: ["98391", "98092"],
    geo: { lat: 47.2260, lng: -122.1552 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67d84788b3b88386e8c24f01_sell%20your%20home%20in%20east%20pierce%20county.jpg",
    heroEyebrow: "Lake Tapps · Tacoma Point",
    introCopy:
      "Tacoma Point blends Lake Tapps waterfront life with practical access rhythms—so buyers often choose it when they want dock-friendly living without sacrificing daily convenience.",
    characteristics: {
      medianHomeYear: "1970 – 2000",
      architecturalStyles: ["Craftsman", "Northwest ranch", "Lake-home additions"],
      typicalLotSize: "0.20 – 0.90 acres; shoreline lots vary by frontage and views",
      notes:
        "For Tacoma Point, the “fit” conversation is usually about access timing and shoreline usability—not just aesthetics.",
    },
    communityOrgs: [
      {
        name: "Dieringer School District",
        url: "https://www.dieringer.wednet.edu/",
        context: "Lake Tapps-area school anchor; verify by address.",
      },
      {
        name: "Cascade Water Alliance",
        url: "https://cascadewater.org/",
        context: "Lake operations context for planning waterfront prep around seasonal changes.",
      },
      {
        name: "Sumner-Bonney Lake School District",
        url: "https://www.sumnersd.org/",
        context: "Relevant near the southern shoreline; verify splits by parcel.",
      },
    ],
    thoroughfares: ["Tapps Dr E", "211th Ave E", "214th Ave E"],
    landmarks: ["Allan Yorke Park", "Lake Tapps County Park", "Cascade Water Alliance (Lake Operations Info)"],
    dispatchCopy:
      "From the Lake Tapps base, our showing logistics stay neighborhood-tight so buyers can evaluate “daily life” and waterfront usability together—especially for families balancing lake weekends with weekday access.",
    adjacent: [
      {
        name: "Driftwood Point",
        citySlug: "lake-tapps",
        neighborhoodSlug: "driftwood-point",
        blurb: "Active-water pocket—buyers compare for community beach energy and near-shore routines.",
      },
      {
        name: "Tapps Island",
        citySlug: "lake-tapps",
        neighborhoodSlug: "tapps-island",
        blurb: "Island lifestyle anchor—often chosen for golf-course adjacency and calm views.",
      },
      {
        name: "Inlet Island",
        citySlug: "lake-tapps",
        neighborhoodSlug: "inlet-island",
        blurb: "Another island-style pocket where waterfront planning and seasonal expectations drive the buyer story.",
      },
    ],
    reviews: [
      {
        author: "Taylor B.",
        zip: "98391",
        rating: 5,
        quote:
          "They priced our Tacoma Point home as its own micro-market. The dock/shoreline diligence made the sale feel clean and fast.",
      },
      {
        author: "Renee K.",
        zip: "98092",
        rating: 5,
        quote:
          "We wanted practical access to lake life. Their neighborhood-first approach made it easy to compare what actually fit our routine.",
      },
    ],
  },
{
    slug: "snag-island",
    citySlug: "lake-tapps",
    name: "Snag Island",
    zipCodes: ["98391", "98092"],
    geo: { lat: 47.2477, lng: -122.1724 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67d84788b3b88386e8c24f01_sell%20your%20home%20in%20east%20pierce%20county.jpg",
    heroEyebrow: "Lake Tapps · Snag Island",
    introCopy:
      "Snag Island is chosen for its quieter coves and calm waterfront feel—where shoreline planning, HOA expectations, and access timing often matter as much as the view.",
    characteristics: {
      medianHomeYear: "1978 – 2004",
      architecturalStyles: ["Lake cottage", "Northwest contemporary", "Island remodels"],
      typicalLotSize: "0.25 – 1+ acres; island frontage drives variation",
      notes:
        "The neighborhood story is usually about privacy and waterfront usability—so we start due diligence with shoreline + dock questions.",
    },
    communityOrgs: [
      {
        name: "Dieringer School District",
        url: "https://www.dieringer.wednet.edu/",
        context: "School boundaries should be verified by address.",
      },
      {
        name: "Cascade Water Alliance",
        url: "https://cascadewater.org/",
        context: "Reservoir timing and operations context for waterfront expectations.",
      },
      {
        name: "Sumner-Bonney Lake School District",
        url: "https://www.sumnersd.org/",
        context: "Relevant near the southern shoreline; confirm splits by parcel.",
      },
    ],
    thoroughfares: ["Tapps Dr E", "Pierce County Road Corridors", "214th Ave E"],
    landmarks: ["Snag Island and Church Lake Area", "Lake Tapps County Park", "Cascade Water Alliance"],
    dispatchCopy:
      "We keep Snag Island showing and listing preparation tuned to what buyers ask about: shoreline condition, dock usability, and neighborhood privacy expectations—so you don’t discover problems late.",
    adjacent: [
      {
        name: "Tapps Island",
        citySlug: "lake-tapps",
        neighborhoodSlug: "tapps-island",
        blurb: "Island comparison pocket—buyers weigh calm waterfront vs. other lake-access styles.",
      },
      {
        name: "Inlet Island",
        citySlug: "lake-tapps",
        neighborhoodSlug: "inlet-island",
        blurb: "Another island-style pocket where shoreline planning and seasonal expectations drive fit.",
      },
      {
        name: "Church Lake Waterfront",
        citySlug: "lake-tapps",
        neighborhoodSlug: "church-lake-waterfront",
        blurb: "Adjacent frontage/shoreline considerations with similar quiet-living appeal.",
      },
    ],
    reviews: [
      {
        author: "Olivia & Ben W.",
        zip: "98391",
        rating: 5,
        quote:
          "They handled the HOA/shoreline questions with real confidence. We felt like our offer was based on facts, not guesswork.",
      },
      {
        author: "Sam R.",
        zip: "98092",
        rating: 5,
        quote:
          "The Snag Island comparison set helped us understand why the view matters differently here. Super helpful.",
      },
    ],
  },
{
    slug: "inlet-island",
    citySlug: "lake-tapps",
    name: "Inlet Island",
    zipCodes: ["98391", "98092"],
    geo: { lat: 47.2249, lng: -122.1830 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67d84788b3b88386e8c24f01_sell%20your%20home%20in%20east%20pierce%20county.jpg",
    heroEyebrow: "Lake Tapps · Inlet Island",
    introCopy:
      "Inlet Island is a Lake Tapps island pocket where waterfront lifestyle and shoreline planning go together—so buyers often want a neighborhood-first underwriting approach.",
    characteristics: {
      medianHomeYear: "1970 – 2002",
      architecturalStyles: ["Lake home", "Northwest contemporary", "Custom dockside remodels"],
      typicalLotSize: "0.25 – 1+ acres; island frontage varies by access and view corridor",
      notes:
        "Water operations and seasonal dock usability are part of the buying story for Inlet Island.",
    },
    communityOrgs: [
      {
        name: "Cascade Water Alliance",
        url: "https://cascadewater.org/",
        context: "Reservoir operations context for seasonal waterfront expectations.",
      },
      {
        name: "Dieringer School District",
        url: "https://www.dieringer.wednet.edu/",
        context: "Verify school boundaries by address.",
      },
      {
        name: "Sumner-Bonney Lake School District",
        url: "https://www.sumnersd.org/",
        context: "Often relevant for southern access points; confirm by parcel.",
      },
    ],
    thoroughfares: ["Tapps Dr E", "214th Ave E", "SR-410 (Route Context)"],
    landmarks: ["Lake Tapps County Park", "Allan Yorke Park", "Cascade Water Alliance"],
    dispatchCopy:
      "Because Inlet Island living is seasonal by nature, we schedule showings and inspections around the timing buyers care about: dock usability, shoreline prep windows, and real everyday access from the Lake Tapps base.",
    adjacent: [
      {
        name: "Tacoma Point",
        citySlug: "lake-tapps",
        neighborhoodSlug: "tacoma-point",
        blurb: "Practical access comparison for buyers balancing lifestyle + convenience.",
      },
      {
        name: "Snag Island",
        citySlug: "lake-tapps",
        neighborhoodSlug: "snag-island",
        blurb: "Quiet cove contrast for shoppers choosing privacy and calm waterfront living.",
      },
      {
        name: "Driftwood Point",
        citySlug: "lake-tapps",
        neighborhoodSlug: "driftwood-point",
        blurb: "Active waterfront contrast—buyers compare energy level and near-shore routine fit.",
      },
    ],
    reviews: [
      {
        author: "Morgan L.",
        zip: "98391",
        rating: 5,
        quote:
          "The team explained seasonal timing in a way that made sense. We didn’t overpay or rush—we chose based on real waterfront context.",
      },
      {
        author: "Casey & Pat T.",
        zip: "98092",
        rating: 5,
        quote:
          "We loved the neighborhood-first guidance. It felt like our offer respected the island’s unique shoreline rules.",
      },
    ],
  },
{
    slug: "church-lake-waterfront",
    citySlug: "lake-tapps",
    name: "Church Lake Waterfront",
    zipCodes: ["98391", "98092"],
    geo: { lat: 47.2160, lng: -122.1688 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67d84788b3b88386e8c24f01_sell%20your%20home%20in%20east%20pierce%20county.jpg",
    heroEyebrow: "Lake Tapps · Church Lake Waterfront",
    introCopy:
      "Church Lake Waterfront is Lake Tapps’ shoreline-forward pocket where buyers weigh dock access, shoreline condition, and neighborhood calm—then price accordingly.",
    characteristics: {
      medianHomeYear: "1965 – 2001",
      architecturalStyles: ["Waterfront craftsman", "Lake ranch", "Island-adjacent remodels"],
      typicalLotSize: "0.20 – 1+ acres; frontage and shoreline condition drive value",
      notes:
        "Shoreline projects and dock usability are often the most practical underwriting questions for Church Lake buyers.",
    },
    communityOrgs: [
      {
        name: "Cascade Water Alliance",
        url: "https://cascadewater.org/",
        context: "Lake operations context that influences seasonal dock experience.",
      },
      {
        name: "Dieringer School District",
        url: "https://www.dieringer.wednet.edu/",
        context: "Confirm school boundaries by address before committing.",
      },
      {
        name: "Sumner-Bonney Lake School District",
        url: "https://www.sumnersd.org/",
        context: "Relevant for certain southern shoreline parcels; verify by parcel.",
      },
    ],
    thoroughfares: ["Tapps Dr E", "214th Ave E", "Allan Yorke Park Access Routes"],
    landmarks: ["Snag Island and Church Lake Area", "Lake Tapps County Park", "Church Lake Waterfront (Shoreline Area)"],
    dispatchCopy:
      "Church Lake Waterfront living is about blending shoreline access with quiet daily routines. We help clients evaluate dock planning, shoreline rules, and seasonal usability early—so there are no surprises when you go to escrow.",
    adjacent: [
      {
        name: "Snag Island",
        citySlug: "lake-tapps",
        neighborhoodSlug: "snag-island",
        blurb: "Quiet cove comparison with similar shoreline planning considerations.",
      },
      {
        name: "Tapps Island",
        citySlug: "lake-tapps",
        neighborhoodSlug: "tapps-island",
        blurb: "Island anchor comparison—buyers weigh calmer frontage vs. golf-course adjacency.",
      },
      {
        name: "Driftwood Point",
        citySlug: "lake-tapps",
        neighborhoodSlug: "driftwood-point",
        blurb: "Active waterfront contrast—buyers compare energy level and near-shore routine fit.",
      },
    ],
    reviews: [
      {
        author: "Derek H.",
        zip: "98391",
        rating: 5,
        quote:
          "We were impressed by how much real shoreline diligence they organized before closing. It made the whole process calmer.",
      },
      {
        author: "Amy K.",
        zip: "98092",
        rating: 5,
        quote:
          "They helped us compare Church Lake frontage like a real neighborhood market—dock condition, view lines, and timing were front and center.",
      },
    ],
  },
{
    slug: "west-campus",
    citySlug: "federal-way",
    name: "West Campus",
    zipCodes: ["98003", "98023"],
    geo: { lat: 47.3125, lng: -122.3489 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67e5857f0b4e310919f9eda8_contact.webp",
    heroEyebrow: "Federal Way · West Campus",
    introCopy:
      "Federal Way's West Campus is the inland trail-and-park pocket west of I-5 — Celebration Park access, greenbelt-buffered plats, and school-route convenience where micro-neighborhood comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "1975 – 1995",
      architecturalStyles: ["Split-level", "Ranch", "Two-story contemporary"],
      typicalLotSize: "0.15 – 0.30 acres",
      notes:
        "Selected plats carry HOA aesthetics or shared-amenity rules — pull dues and CC&Rs before pricing exterior work into list price. Greenbelt-backed lots need their own micro-comp set versus interior West Campus streets. Wetland-edge parcels near Hylebos corridors deserve critical-area review.",
    },
    communityOrgs: [
      {
        name: "City of Federal Way Parks",
        url: "https://www.federalwaywa.gov/page/our-parks",
        context: "Celebration Park, Steel Lake, West Campus Trail, BPA Trail, and West Hylebos Wetlands Park.",
      },
      {
        name: "Federal Way Public Schools",
        url: "https://www.fwps.org/",
        context: "West Campus attendance pathways — verify elementary and secondary assignment by parcel.",
      },
    ],
    thoroughfares: ["SW Campus Dr", "SW 320th St", "Pacific Hwy S (SR-99)", "I-5"],
    landmarks: [
      "Celebration Park",
      "West Campus Trail",
      "BPA Trail",
      "Steel Lake Park",
      "West Hylebos Wetlands Park",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Federal Way's West Campus via SR-410 → SR-167 / I-5 → SW 320th / SW Campus Drive corridors, typically inside a 25–35 minute window for inspections and twilight photography. City Center retail traffic and school pickup on Campus Drive can change showing curb availability — we pad schedules accordingly.",
    adjacent: [
      {
        name: "Federal Way (City)",
        citySlug: "federal-way",
        blurb: "Parent hub — Twin Lakes, Lakota, Dash Point, and Redondo micro-markets on the same south King desk.",
      },
      {
        name: "North End",
        citySlug: "tacoma",
        neighborhoodSlug: "north-end",
        blurb: "Tacoma urban-residential alternative — Point Defiance / Proctor fabric for buyers comparing Pierce vs King.",
      },
      {
        name: "Stadium District",
        citySlug: "tacoma",
        neighborhoodSlug: "stadium-district",
        blurb: "Historic Tacoma downtown-edge pocket — denser urban patterns when West Campus suburban stock feels too inland.",
      },
      {
        name: "Milton",
        citySlug: "milton",
        blurb: "Pierce County neighbor toward the Tacoma–Federal Way seam — a common cross-shop for commute shoppers.",
      },
      {
        name: "Auburn",
        citySlug: "auburn",
        blurb: "Valley and Lea Hill inventory when West Campus pricing or school pathways stretch the search.",
      },
      {
        name: "Kent",
        citySlug: "kent",
        blurb: "East Hill and valley alternatives for buyers weighing south King school and commute tradeoffs.",
      },
      {
        name: "Downtown Kent",
        citySlug: "kent",
        neighborhoodSlug: "downtown-kent",
        blurb: "Kent's valley-floor civic and Sounder core — transit-oriented comps when West Campus inland trails are not the fit.",
      },
      {
        name: "East Hill",
        citySlug: "kent",
        neighborhoodSlug: "east-hill",
        blurb: "Kent's hillside residential bench — Lake Meridian access and ADU-aware lots when West Campus inland trails are not the fit.",
      },
      {
        name: "Panther Lake",
        citySlug: "kent",
        neighborhoodSlug: "panther-lake",
        blurb: "Kent's west-corridor lake-adjacent pocket — Panther Lake comps when West Campus inland trails are not the fit.",
      },
      {
        name: "West Hill",
        citySlug: "kent",
        neighborhoodSlug: "west-hill",
        blurb: "Kent's west-side residential bench — I-5 reach and established plats when West Campus inland trails are not the fit.",
      },
      {
        name: "Lake Meridian",
        citySlug: "kent",
        neighborhoodSlug: "lake-meridian",
        blurb: "Kent's East Hill shoreline band — Lake Meridian Park comps when West Campus inland trails are not the fit.",
      },
      {
        name: "Lakota",
        citySlug: "federal-way",
        neighborhoodSlug: "lakota",
        blurb: "West-side park-and-school sibling — Lakota Park and Sound-edge access when West Campus inland trails are not the fit.",
      },
      {
        name: "Dash Point",
        citySlug: "federal-way",
        neighborhoodSlug: "dash-point",
        blurb: "True Sound-edge waterfront — marine-bluff diligence and Dash Point State Park when inland West Campus trails are not enough.",
      },
      {
        name: "Redondo",
        citySlug: "federal-way",
        neighborhoodSlug: "redondo",
        blurb: "Pier-and-boardwalk Sound edge — Redondo waterfront when inland West Campus trails are not enough.",
      },
    ],
    reviews: [
      {
        author: "Priya & Sam N.",
        zip: "98023",
        rating: 5,
        quote:
          "They priced us against West Campus streets — not a Federal Way average — and explained how the greenbelt and Celebration Park access would show up in buyer tours. We were under contract without chasing the market down.",
      },
      {
        author: "Derek L.",
        zip: "98003",
        rating: 5,
        quote:
          "School boundaries and HOA timing were confirmed before we listed. Trail access was sold as real daily life, not fluff, and escrow stayed clean.",
      },
    ],
  },
{
    slug: "lakota",
    citySlug: "federal-way",
    name: "Lakota",
    zipCodes: ["98023"],
    geo: { lat: 47.3095, lng: -122.361 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67e5857f0b4e310919f9eda8_contact.webp",
    heroEyebrow: "Federal Way · Lakota",
    introCopy:
      "Federal Way's Lakota is the west-side park-and-school pocket in ZIP 98023 — Lakota Park, Adelaide and Lakota Middle pathways, mid-century stock, and Sound-edge access where street-level comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "1965 – 1990",
      architecturalStyles: ["Split-level", "Ranch", "Remodeled contemporary", "Duplex"],
      typicalLotSize: "0.15 – 0.30 acres",
      notes:
        "Selected plats carry HOA aesthetics or shared-amenity rules — pull dues and CC&Rs before pricing exterior work into list price. Park-adjacent streets and near-Sound edges need their own micro-comp sets versus interior Lakota grid. Wetland or critical-area parcels deserve early mapping review.",
    },
    communityOrgs: [
      {
        name: "City of Federal Way Parks",
        url: "https://www.federalwaywa.gov/page/our-parks",
        context: "Lakota Park, Lake Grove Park, SW 312th sports courts, and nearby Dash Point / Steel Lake recreation.",
      },
      {
        name: "Federal Way Public Schools",
        url: "https://www.fwps.org/",
        context: "Adelaide Elementary / Lakota Middle pathways are common references — verify elementary and secondary assignment by parcel.",
      },
    ],
    thoroughfares: ["SW 304th St", "SW 312th St", "SW 320th St", "Dash Point Rd"],
    landmarks: [
      "Lakota Park",
      "Lakota Middle School",
      "Adelaide Elementary School",
      "Lake Grove Park",
      "Dash Point State Park",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Federal Way's Lakota via SR-410 → SR-167 / I-5 → SW 320th / Dash Point Road corridors, typically inside a 25–35 minute window for inspections and twilight photography. School pickup near Lakota Middle and City Center retail traffic can change showing curb availability — we pad schedules accordingly.",
    adjacent: [
      {
        name: "Federal Way (City)",
        citySlug: "federal-way",
        blurb: "Parent hub — Twin Lakes, West Campus, Dash Point, and Redondo micro-markets on the same south King desk.",
      },
      {
        name: "West Campus",
        citySlug: "federal-way",
        neighborhoodSlug: "west-campus",
        blurb: "Inland trail-and-park sibling — Celebration Park and greenbelt comps when Lakota's west-side pattern is not the fit.",
      },
      {
        name: "North End",
        citySlug: "tacoma",
        neighborhoodSlug: "north-end",
        blurb: "Tacoma urban-residential alternative — Point Defiance / Proctor fabric for buyers comparing Pierce vs King.",
      },
      {
        name: "Stadium District",
        citySlug: "tacoma",
        neighborhoodSlug: "stadium-district",
        blurb: "Historic Tacoma downtown-edge pocket — denser urban patterns when Lakota suburban stock feels too inland.",
      },
      {
        name: "Milton",
        citySlug: "milton",
        blurb: "Pierce County neighbor toward the Tacoma–Federal Way seam — a common cross-shop for commute shoppers.",
      },
      {
        name: "Auburn",
        citySlug: "auburn",
        blurb: "Valley and Lea Hill inventory when Lakota pricing or school pathways stretch the search.",
      },
      {
        name: "Dash Point",
        citySlug: "federal-way",
        neighborhoodSlug: "dash-point",
        blurb: "True Sound-edge waterfront — marine-bluff diligence and Dash Point State Park when inland Lakota streets are not the fit.",
      },
      {
        name: "Redondo",
        citySlug: "federal-way",
        neighborhoodSlug: "redondo",
        blurb: "Pier-and-boardwalk Sound edge — Redondo waterfront when Lakota park-and-school living is not the product.",
      },
    ],
    reviews: [
      {
        author: "Maya & Chris T.",
        zip: "98023",
        rating: 5,
        quote:
          "They priced us against Lakota streets — not a Federal Way average — and explained how Lakota Park and the middle-school route would show up in buyer tours. We were under contract without chasing the market down.",
      },
      {
        author: "Jordan P.",
        zip: "98023",
        rating: 5,
        quote:
          "School boundaries and HOA timing were confirmed before we listed. Dash Point access was sold as real weekend life, not fluff, and escrow stayed clean.",
      },
    ],
  },
{
    slug: "dash-point",
    citySlug: "federal-way",
    name: "Dash Point",
    zipCodes: ["98023"],
    geo: { lat: 47.3189, lng: -122.4165 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67e5857f0b4e310919f9eda8_contact.webp",
    heroEyebrow: "Federal Way · Dash Point",
    introCopy:
      "Federal Way's Dash Point is the Sound-edge waterfront pocket in ZIP 98023 — Dash Point State Park, marine-bluff diligence, and shoreline micro-comps that a citywide Federal Way average misses.",
    characteristics: {
      medianHomeYear: "1960 – 1995",
      architecturalStyles: ["Ranch", "Split-level", "Remodeled contemporary", "View contemporary"],
      typicalLotSize: "0.18 – 0.50+ acres",
      notes:
        "Marine-bluff, shoreline, and wetland-buffer parcels need critical-area review before pricing additions or yard plans into list price. View lots and inland Dash Point streets are related but not identical micro-comp sets. Selected plats carry HOA aesthetics — pull dues and CC&Rs early.",
    },
    communityOrgs: [
      {
        name: "Washington State Parks — Dash Point State Park",
        url: "https://www.parks.wa.gov/find-parks/state-parks/dash-point-state-park",
        context: "Beach access, trails, camping, and shoreline recreation that define Dash Point weekend routines.",
      },
      {
        name: "Federal Way Public Schools",
        url: "https://www.fwps.org/",
        context: "Dash Point / west Federal Way pathways — verify elementary and secondary assignment by parcel.",
      },
    ],
    thoroughfares: ["Dash Point Rd", "SW 320th St", "SW 312th St", "21st Ave SW"],
    landmarks: [
      "Dash Point State Park",
      "Dash Point Beach & Pier approaches",
      "Puget Sound marine bluffs",
      "Lakota Park (nearby inland)",
      "Redondo Waterfront (adjacent Sound edge)",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Federal Way's Dash Point via SR-410 → SR-167 / I-5 → SW 320th / Dash Point Road corridors, typically inside a 25–40 minute window for inspections and twilight photography. Narrow Sound-edge streets, park traffic, and bluff-access logistics can change showing curb availability — we pad schedules accordingly.",
    adjacent: [
      {
        name: "Federal Way (City)",
        citySlug: "federal-way",
        blurb: "Parent hub — Twin Lakes, West Campus, Lakota, and Redondo micro-markets on the same south King desk.",
      },
      {
        name: "Lakota",
        citySlug: "federal-way",
        neighborhoodSlug: "lakota",
        blurb: "West-side park-and-school sibling — inland Lakota Park living when true Sound-edge diligence is not the fit.",
      },
      {
        name: "West Campus",
        citySlug: "federal-way",
        neighborhoodSlug: "west-campus",
        blurb: "Inland trail-and-park cluster — Celebration Park and greenbelt comps when Dash Point waterfront is not the product.",
      },
      {
        name: "North End",
        citySlug: "tacoma",
        neighborhoodSlug: "north-end",
        blurb: "Tacoma urban-residential alternative — Point Defiance / Proctor fabric for buyers comparing Pierce vs King Sound-edge living.",
      },
      {
        name: "Stadium District",
        citySlug: "tacoma",
        neighborhoodSlug: "stadium-district",
        blurb: "Historic Tacoma downtown-edge pocket — denser urban patterns when Dash Point bluff living feels too quiet.",
      },
      {
        name: "Milton",
        citySlug: "milton",
        blurb: "Pierce County neighbor toward the Tacoma–Federal Way seam — a common cross-shop for commute shoppers.",
      },
      {
        name: "Auburn",
        citySlug: "auburn",
        blurb: "Valley and Lea Hill inventory when Dash Point pricing or critical-area expectations stretch the search.",
      },
      {
        name: "Redondo",
        citySlug: "federal-way",
        neighborhoodSlug: "redondo",
        blurb: "Pier-and-boardwalk Sound-edge sibling — Redondo waterfront character when Dash Point bluff living is not the product.",
      },
      {
        name: "Northeast Tacoma",
        citySlug: "tacoma",
        neighborhoodSlug: "northeast-tacoma",
        blurb: "Tacoma's east-of-Commencement-Bay district in ZIP 98422 — the closest Tacoma spoke to Dash Point, with Norpoint Park and Marine View Drive access.",
      },
    ],
    reviews: [
      {
        author: "Nina & Theo R.",
        zip: "98023",
        rating: 5,
        quote:
          "They priced us against Dash Point streets — not a Federal Way average — and walked us through bluff and shoreline diligence before photos went live. Escrow stayed clean.",
      },
      {
        author: "Marcus W.",
        zip: "98023",
        rating: 5,
        quote:
          "Dash Point State Park access was sold as real weekend life, not fluff. School boundaries and utility notes were confirmed early, and buyers understood the Sound-edge tradeoffs.",
      },
    ],
  },
{
    slug: "downtown-kent",
    citySlug: "kent",
    name: "Downtown Kent",
    zipCodes: ["98032"],
    geo: { lat: 47.3809, lng: -122.2348 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67d84788b3b88386e8c24f01_sell%20your%20home%20in%20east%20pierce%20county.jpg",
    heroEyebrow: "Kent · Downtown",
    introCopy:
      "Downtown Kent is the valley-floor civic and transit core — Kent Station, Sounder access, compact lots, and floodplain diligence where micro-neighborhood comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "1920 – 1975",
      architecturalStyles: ["Bungalow", "Craftsman", "Mid-century remodel", "Small-lot infill", "Duplex / condo"],
      typicalLotSize: "0.08 – 0.18 acres",
      notes:
        "Portions of Downtown Kent sit on flood-sensitive valley floor — confirm FEMA designations and gather elevation documentation before pricing lender risk into list price. Downtown-core streets and near-industrial valley edges need separate micro-comp sets. Condo and small HOA buildings require early dues, reserve, and resale-certificate review.",
    },
    communityOrgs: [
      {
        name: "City of Kent — Downtown / Kent Station",
        url: "https://www.kentwa.gov/",
        context: "Civic services, Kent Station retail, Town Square Park, and downtown event calendar that shape showing logistics.",
      },
      {
        name: "Kent School District",
        url: "https://www.kent.k12.wa.us/",
        context: "Downtown Kent attendance pathways — verify elementary and secondary assignment by parcel.",
      },
    ],
    thoroughfares: ["Central Ave", "Meeker St", "Willis St (SR-516)", "SR-167", "I-5"],
    landmarks: [
      "Kent Station",
      "Kent Sounder Station",
      "Town Square Park",
      "KCLS Kent Branch",
      "Green River valley floor",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Downtown Kent via SR-410 → SR-167 into Central Avenue / Meeker corridors, typically inside a 25–40 minute window for inspections and twilight photography. Sounder parking, Kent Station events, and freight traffic on the valley floor can change showing curb availability — we pad schedules accordingly.",
    adjacent: [
      {
        name: "Downtown Auburn",
        citySlug: "auburn",
        neighborhoodSlug: "downtown-auburn",
        blurb: "The next Sounder stop south — Auburn's Main Street core, compared on its own comps.",
      },
      {
        name: "Kent (City)",
        citySlug: "kent",
        blurb: "Parent hub — East Hill, Panther Lake, West Hill, and Lake Meridian micro-markets on the same south King desk.",
      },
      {
        name: "East Hill",
        citySlug: "kent",
        neighborhoodSlug: "east-hill",
        blurb: "Kent's hillside residential bench — Lake Meridian access when Downtown Kent valley-floor living is not the fit.",
      },
      {
        name: "Panther Lake",
        citySlug: "kent",
        neighborhoodSlug: "panther-lake",
        blurb: "West-corridor lake-adjacent pocket — Panther Lake comps when Downtown Kent Sounder access is not the fit.",
      },
      {
        name: "West Hill",
        citySlug: "kent",
        neighborhoodSlug: "west-hill",
        blurb: "West-side residential bench — I-5 and Federal Way reach when Downtown Kent valley-floor living is not the fit.",
      },
      {
        name: "Lake Meridian",
        citySlug: "kent",
        neighborhoodSlug: "lake-meridian",
        blurb: "East Hill shoreline band — Lake Meridian Park comps when Downtown Kent valley-floor living is not the fit.",
      },
      {
        name: "Federal Way",
        citySlug: "federal-way",
        blurb: "West Campus, Twin Lakes, and Sound-edge alternatives for buyers weighing south King school and commute tradeoffs.",
      },
      {
        name: "West Campus",
        citySlug: "federal-way",
        neighborhoodSlug: "west-campus",
        blurb: "Federal Way inland trail-and-park sibling — Celebration Park comps when Downtown Kent valley-floor living is not the fit.",
      },
      {
        name: "Auburn",
        citySlug: "auburn",
        blurb: "Valley and Lea Hill inventory when Downtown Kent pricing, flood diligence, or Kent School District pathways stretch the search.",
      },
      {
        name: "Tacoma",
        citySlug: "tacoma",
        blurb: "Pierce County urban-residential alternative — North End and Stadium District fabric for cross-county shoppers.",
      },
      {
        name: "North End",
        citySlug: "tacoma",
        neighborhoodSlug: "north-end",
        blurb: "Tacoma urban-residential alternative — Point Defiance / Proctor fabric when Downtown Kent valley stock feels too industrial-adjacent.",
      },
      {
        name: "Stadium District",
        citySlug: "tacoma",
        neighborhoodSlug: "stadium-district",
        blurb: "Historic Tacoma downtown-edge pocket — denser urban patterns for buyers comparing valley-floor Kent to Pierce civic cores.",
      },
      {
        name: "Milton",
        citySlug: "milton",
        blurb: "Pierce–King seam neighbor — a common cross-shop for I-5 commute shoppers comparing Kent and Federal Way.",
      },
    ],
    reviews: [
      {
        author: "Carla & James M.",
        zip: "98032",
        rating: 5,
        quote:
          "They priced us against Downtown Kent streets — not a city average — and walked flood-zone and Sounder logistics before photos went live. Escrow stayed clean.",
      },
      {
        author: "Omar F.",
        zip: "98032",
        rating: 5,
        quote:
          "Kent Station and Sounder access were sold as real commute math, not fluff. School boundaries and flood notes were confirmed early, and buyers understood the valley-floor tradeoffs.",
      },
    ],
  },
{
    slug: "east-hill",
    citySlug: "kent",
    name: "East Hill",
    zipCodes: ["98030", "98031"],
    geo: { lat: 47.3725, lng: -122.165 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67d84788b3b88386e8c24f01_sell%20your%20home%20in%20east%20pierce%20county.jpg",
    heroEyebrow: "Kent · East Hill",
    introCopy:
      "Kent's East Hill is the hillside residential bench above the valley — Lake Meridian recreation, established single-family plats, and ADU-aware lot diligence where micro-neighborhood comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "1975 – 2005",
      architecturalStyles: ["Ranch", "Split-level", "Two-story Craftsman", "Contemporary update"],
      typicalLotSize: "0.15 – 0.30 acres",
      notes:
        "ADU feasibility and lot-coverage limits can materially change buyer demand on larger East Hill parcels — confirm with City of Kent Planning before pricing income or remodel scope into list price. Lake Meridian–adjacent streets need their own micro-comp set versus interior East Hill grid inventory. Selected plats carry HOA aesthetics — pull dues and CC&Rs early when they apply.",
    },
    communityOrgs: [
      {
        name: "City of Kent Parks — Lake Meridian",
        url: "https://www.kentwa.gov/",
        context: "Lake Meridian Park shoreline access, trails, and neighborhood park network on the East Hill bench.",
      },
      {
        name: "Kent School District",
        url: "https://www.kent.k12.wa.us/",
        context: "East Hill attendance pathways — verify elementary and secondary assignment by parcel.",
      },
    ],
    thoroughfares: ["SE 240th St", "SE 256th St", "Canyon Dr (SR-516)", "104th Ave SE", "132nd Ave SE"],
    landmarks: [
      "Lake Meridian Park",
      "East Hill residential plats",
      "Kent Station (valley access)",
      "KCLS East Hill / Kent branches",
      "SR-167 / I-5 commute corridors",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Kent's East Hill via SR-410 → SR-167 → SE 240th / Canyon Drive corridors, typically inside a 25–40 minute window for inspections and twilight photography. School pickup on the hill and Kent Station retail traffic can change showing curb availability — we pad schedules accordingly.",
    adjacent: [
      {
        name: "Kent (City)",
        citySlug: "kent",
        blurb: "Parent hub — Downtown Kent, Panther Lake, West Hill, and Lake Meridian micro-markets on the same south King desk.",
      },
      {
        name: "Downtown Kent",
        citySlug: "kent",
        neighborhoodSlug: "downtown-kent",
        blurb: "Valley-floor civic and Sounder core — transit-oriented comps when East Hill hillside living is not the fit.",
      },
      {
        name: "Panther Lake",
        citySlug: "kent",
        neighborhoodSlug: "panther-lake",
        blurb: "West-corridor lake-adjacent pocket — Panther Lake comps when East Hill Lake Meridian living is not the fit.",
      },
      {
        name: "West Hill",
        citySlug: "kent",
        neighborhoodSlug: "west-hill",
        blurb: "West-side residential bench — I-5 and Federal Way reach when East Hill Lake Meridian living is not the fit.",
      },
      {
        name: "Lake Meridian",
        citySlug: "kent",
        neighborhoodSlug: "lake-meridian",
        blurb: "Shoreline and park-facing band — Lake Meridian comps when interior East Hill streets are not the fit.",
      },
      {
        name: "Federal Way",
        citySlug: "federal-way",
        blurb: "West Campus, Twin Lakes, and Sound-edge alternatives for buyers weighing south King school and commute tradeoffs.",
      },
      {
        name: "West Campus",
        citySlug: "federal-way",
        neighborhoodSlug: "west-campus",
        blurb: "Federal Way inland trail-and-park sibling — Celebration Park comps when East Hill pricing or pathways stretch the search.",
      },
      {
        name: "Auburn",
        citySlug: "auburn",
        blurb: "Valley and Lea Hill inventory when East Hill pricing or Kent School District pathways stretch the search.",
      },
      {
        name: "Lea Hill",
        citySlug: "auburn",
        neighborhoodSlug: "lea-hill",
        blurb: "Auburn's Green River College bench — campus-adjacent comps when East Hill Lake Meridian living is not the fit.",
      },
      {
        name: "Tacoma",
        citySlug: "tacoma",
        blurb: "Pierce County urban-residential alternative — North End and Stadium District fabric for cross-county shoppers.",
      },
      {
        name: "North End",
        citySlug: "tacoma",
        neighborhoodSlug: "north-end",
        blurb: "Tacoma urban-residential alternative — Point Defiance / Proctor fabric when East Hill suburban stock feels too hillside.",
      },
      {
        name: "Milton",
        citySlug: "milton",
        blurb: "Pierce–King seam neighbor — a common cross-shop for I-5 commute shoppers comparing Kent and Federal Way.",
      },
    ],
    reviews: [
      {
        author: "Elena & Mark H.",
        zip: "98031",
        rating: 5,
        quote:
          "They priced us against East Hill streets — not a Kent average — and explained how Lake Meridian access and ADU potential would show up in buyer tours. We were under contract without chasing the market down.",
      },
      {
        author: "Priya S.",
        zip: "98030",
        rating: 5,
        quote:
          "School boundaries and lot-coverage notes were confirmed before we listed. Lake Meridian was sold as real weekend life, not fluff, and escrow stayed clean.",
      },
    ],
  },
{
    slug: "panther-lake",
    citySlug: "kent",
    name: "Panther Lake",
    zipCodes: ["98030", "98032"],
    geo: { lat: 47.3858, lng: -122.2725 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67d84788b3b88386e8c24f01_sell%20your%20home%20in%20east%20pierce%20county.jpg",
    heroEyebrow: "Kent · Panther Lake",
    introCopy:
      "Kent's Panther Lake corridor is the west-side lake-adjacent residential band — shoreline and inland plats with Federal Way and I-5 reach where micro-neighborhood comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "1965 – 2005",
      architecturalStyles: ["Ranch", "Split-level", "Remodeled contemporary", "Lake-adjacent update"],
      typicalLotSize: "0.15 – 0.35 acres",
      notes:
        "Lake-frontage, wetland-buffer, and critical-area parcels need Planning review before pricing shoreline projects or additions into list price. True shore-edge lots and inland Panther Lake streets are related but not identical micro-comp sets. Selected plats carry HOA aesthetics — pull dues and CC&Rs early when they apply.",
    },
    communityOrgs: [
      {
        name: "City of Kent Parks — Panther Lake area",
        url: "https://www.kentwa.gov/",
        context: "Lake access, neighborhood parks, and west Kent recreation that shape Panther Lake weekend routines.",
      },
      {
        name: "Kent School District",
        url: "https://www.kent.k12.wa.us/",
        context: "Panther Lake attendance pathways — verify elementary and secondary assignment by parcel.",
      },
    ],
    thoroughfares: ["Military Rd S", "S 272nd St", "Kent-Des Moines Rd (SR-516)", "I-5", "Pacific Hwy S"],
    landmarks: [
      "Panther Lake",
      "West Kent residential plats",
      "Federal Way / I-5 seam",
      "Kent Station (valley access)",
      "KCLS Kent branches",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Kent's Panther Lake corridor via SR-410 → SR-167 / I-5 into Military Road and Kent-Des Moines corridors, typically inside a 25–40 minute window for inspections and twilight photography. School pickup and Federal Way–seam arterial traffic can change showing curb availability — we pad schedules accordingly.",
    adjacent: [
      {
        name: "Kent (City)",
        citySlug: "kent",
        blurb: "Parent hub — East Hill, Downtown Kent, West Hill, and Lake Meridian micro-markets on the same south King desk.",
      },
      {
        name: "East Hill",
        citySlug: "kent",
        neighborhoodSlug: "east-hill",
        blurb: "Kent's hillside residential bench — Lake Meridian access when Panther Lake west-corridor living is not the fit.",
      },
      {
        name: "Downtown Kent",
        citySlug: "kent",
        neighborhoodSlug: "downtown-kent",
        blurb: "Valley-floor civic and Sounder core — transit-oriented comps when Panther Lake lake-adjacent streets are not the fit.",
      },
      {
        name: "West Hill",
        citySlug: "kent",
        neighborhoodSlug: "west-hill",
        blurb: "West-side residential bench — I-5 and Federal Way reach when Panther Lake lake-adjacent living is not the fit.",
      },
      {
        name: "Lake Meridian",
        citySlug: "kent",
        neighborhoodSlug: "lake-meridian",
        blurb: "East Hill shoreline band — Lake Meridian Park comps when Panther Lake west-corridor living is not the fit.",
      },
      {
        name: "Federal Way",
        citySlug: "federal-way",
        blurb: "West Campus, Twin Lakes, and Sound-edge alternatives for buyers weighing south King school and commute tradeoffs.",
      },
      {
        name: "West Campus",
        citySlug: "federal-way",
        neighborhoodSlug: "west-campus",
        blurb: "Federal Way inland trail-and-park sibling — Celebration Park comps when Panther Lake lake-adjacent living is not the fit.",
      },
      {
        name: "Auburn",
        citySlug: "auburn",
        blurb: "Valley and Lea Hill inventory when Panther Lake pricing or Kent School District pathways stretch the search.",
      },
      {
        name: "Tacoma",
        citySlug: "tacoma",
        blurb: "Pierce County urban-residential alternative — North End and Stadium District fabric for cross-county shoppers.",
      },
      {
        name: "Milton",
        citySlug: "milton",
        blurb: "Pierce–King seam neighbor — a common cross-shop for I-5 commute shoppers comparing Kent and Federal Way.",
      },
    ],
    reviews: [
      {
        author: "Dana & Chris L.",
        zip: "98030",
        rating: 5,
        quote:
          "They priced us against Panther Lake streets — not a Kent average — and walked lake-edge versus inland comps before photos went live. Escrow stayed clean.",
      },
      {
        author: "Jordan P.",
        zip: "98032",
        rating: 5,
        quote:
          "I-5 and Federal Way reach were sold as real commute math, not fluff. School boundaries and shoreline notes were confirmed early, and buyers understood the west-corridor tradeoffs.",
      },
    ],
  },
{
    slug: "west-hill",
    citySlug: "kent",
    name: "West Hill",
    zipCodes: ["98032", "98030"],
    geo: { lat: 47.3925, lng: -122.255 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67d84788b3b88386e8c24f01_sell%20your%20home%20in%20east%20pierce%20county.jpg",
    heroEyebrow: "Kent · West Hill",
    introCopy:
      "Kent's West Hill is the west-side residential bench above the Green River valley — established plats with Federal Way and I-5 reach where micro-neighborhood comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "1965 – 2005",
      architecturalStyles: ["Ranch", "Split-level", "Two-story Craftsman", "Contemporary update"],
      typicalLotSize: "0.15 – 0.30 acres",
      notes:
        "ADU feasibility and lot-coverage limits can materially change buyer demand on larger West Hill parcels — confirm with City of Kent Planning before pricing income or remodel scope into list price. Interior West Hill grid streets and parcels nearer the Federal Way / I-5 seam are related but not identical micro-comp sets. Selected plats carry HOA aesthetics — pull dues and CC&Rs early when they apply.",
    },
    communityOrgs: [
      {
        name: "City of Kent Parks — West Hill area",
        url: "https://www.kentwa.gov/",
        context: "Neighborhood parks and greenbelts that shape West Hill weekday walks and weekend routines.",
      },
      {
        name: "Kent School District",
        url: "https://www.kent.k12.wa.us/",
        context: "West Hill attendance pathways — verify elementary and secondary assignment by parcel.",
      },
    ],
    thoroughfares: ["Military Rd S", "S 272nd St", "Kent-Des Moines Rd (SR-516)", "I-5", "Pacific Hwy S"],
    landmarks: [
      "West Hill residential plats",
      "Federal Way / I-5 seam",
      "West Kent neighborhood parks",
      "Kent Station (valley access)",
      "KCLS Kent branches",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Kent's West Hill via SR-410 → SR-167 / I-5 into Military Road and Kent-Des Moines corridors, typically inside a 25–40 minute window for inspections and twilight photography. School pickup and Federal Way–seam arterial traffic can change showing curb availability — we pad schedules accordingly.",
    adjacent: [
      {
        name: "Kent (City)",
        citySlug: "kent",
        blurb: "Parent hub — East Hill, Downtown Kent, Panther Lake, and Lake Meridian micro-markets on the same south King desk.",
      },
      {
        name: "East Hill",
        citySlug: "kent",
        neighborhoodSlug: "east-hill",
        blurb: "Kent's hillside residential bench — Lake Meridian access when West Hill west-corridor living is not the fit.",
      },
      {
        name: "Downtown Kent",
        citySlug: "kent",
        neighborhoodSlug: "downtown-kent",
        blurb: "Valley-floor civic and Sounder core — transit-oriented comps when West Hill residential streets are not the fit.",
      },
      {
        name: "Panther Lake",
        citySlug: "kent",
        neighborhoodSlug: "panther-lake",
        blurb: "West-corridor lake-adjacent pocket — Panther Lake comps when West Hill inland residential living is not the fit.",
      },
      {
        name: "Lake Meridian",
        citySlug: "kent",
        neighborhoodSlug: "lake-meridian",
        blurb: "East Hill shoreline band — Lake Meridian Park comps when West Hill west-corridor living is not the fit.",
      },
      {
        name: "Federal Way",
        citySlug: "federal-way",
        blurb: "West Campus, Twin Lakes, and Sound-edge alternatives for buyers weighing south King school and commute tradeoffs.",
      },
      {
        name: "West Campus",
        citySlug: "federal-way",
        neighborhoodSlug: "west-campus",
        blurb: "Federal Way inland trail-and-park sibling — Celebration Park comps when West Hill Kent living is not the fit.",
      },
      {
        name: "Auburn",
        citySlug: "auburn",
        blurb: "Valley and Lea Hill inventory when West Hill pricing or Kent School District pathways stretch the search.",
      },
      {
        name: "West Hill (Auburn)",
        citySlug: "auburn",
        neighborhoodSlug: "west-hill-auburn",
        blurb: "A different West Hill, on the hillside west of Auburn's Green River valley — not the same neighborhood as Kent's West Hill.",
      },
      {
        name: "Tacoma",
        citySlug: "tacoma",
        blurb: "Pierce County urban-residential alternative — North End and Stadium District fabric for cross-county shoppers.",
      },
      {
        name: "Milton",
        citySlug: "milton",
        blurb: "Pierce–King seam neighbor — a common cross-shop for I-5 commute shoppers comparing Kent and Federal Way.",
      },
    ],
    reviews: [
      {
        author: "Andrea & Theo W.",
        zip: "98032",
        rating: 5,
        quote:
          "They priced us against West Hill streets — not a Kent average — and explained how I-5 reach and lot coverage would show up in buyer tours. Escrow stayed clean.",
      },
      {
        author: "Sam K.",
        zip: "98030",
        rating: 5,
        quote:
          "Federal Way commute math and school boundaries were confirmed early. West Hill was sold as real residential life, not fluff, and buyers understood the west-corridor tradeoffs.",
      },
    ],
  },
{
    slug: "lake-meridian",
    citySlug: "kent",
    name: "Lake Meridian",
    zipCodes: ["98042", "98031"],
    geo: { lat: 47.3705, lng: -122.1485 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67d84788b3b88386e8c24f01_sell%20your%20home%20in%20east%20pierce%20county.jpg",
    heroEyebrow: "Kent · Lake Meridian",
    introCopy:
      "Kent's Lake Meridian pocket is the shoreline and near-lake residential band on the East Hill bench — Lake Meridian Park recreation and lake-adjacent plats where micro-neighborhood comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "1975 – 2005",
      architecturalStyles: ["Ranch", "Split-level", "Two-story Craftsman", "Lake-adjacent update"],
      typicalLotSize: "0.15 – 0.35 acres",
      notes:
        "Lake-frontage, wetland-buffer, and critical-area parcels need Planning review before pricing shoreline projects or additions into list price. True shore-edge or park-facing lots and inland near-lake streets are related but not identical micro-comp sets. Selected plats carry HOA aesthetics — pull dues and CC&Rs early when they apply.",
    },
    communityOrgs: [
      {
        name: "City of Kent Parks — Lake Meridian",
        url: "https://www.kentwa.gov/",
        context: "Lake Meridian Park shoreline access, trails, and weekend recreation that shape near-lake routines.",
      },
      {
        name: "Kent School District",
        url: "https://www.kent.k12.wa.us/",
        context: "Lake Meridian attendance pathways — verify elementary and secondary assignment by parcel.",
      },
    ],
    thoroughfares: ["SE 256th St", "132nd Ave SE", "Canyon Dr (SR-516)", "Kent-Kangley Rd", "SE 240th St"],
    landmarks: [
      "Lake Meridian Park",
      "Lake Meridian shoreline streets",
      "East Hill / Covington seam",
      "Kent Station (valley access)",
      "KCLS East Hill / Kent branches",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Kent's Lake Meridian pocket via SR-410 → SR-167 → SE 256th / Canyon Drive corridors, typically inside a 25–40 minute window for inspections and twilight photography. Park weekends at Lake Meridian Park and school pickup on the hill can change showing curb availability — we pad schedules accordingly.",
    adjacent: [
      {
        name: "Kent (City)",
        citySlug: "kent",
        blurb: "Parent hub — East Hill, Downtown Kent, Panther Lake, and West Hill micro-markets on the same south King desk.",
      },
      {
        name: "East Hill",
        citySlug: "kent",
        neighborhoodSlug: "east-hill",
        blurb: "Broader hillside residential bench — interior East Hill comps when Lake Meridian shoreline living is not the fit.",
      },
      {
        name: "Downtown Kent",
        citySlug: "kent",
        neighborhoodSlug: "downtown-kent",
        blurb: "Valley-floor civic and Sounder core — transit-oriented comps when Lake Meridian lake-adjacent streets are not the fit.",
      },
      {
        name: "Panther Lake",
        citySlug: "kent",
        neighborhoodSlug: "panther-lake",
        blurb: "West-corridor lake-adjacent pocket — Panther Lake comps when East Hill Lake Meridian living is not the fit.",
      },
      {
        name: "West Hill",
        citySlug: "kent",
        neighborhoodSlug: "west-hill",
        blurb: "West-side residential bench — I-5 and Federal Way reach when Lake Meridian shoreline living is not the fit.",
      },
      {
        name: "Federal Way",
        citySlug: "federal-way",
        blurb: "West Campus, Twin Lakes, and Sound-edge alternatives for buyers weighing south King school and commute tradeoffs.",
      },
      {
        name: "West Campus",
        citySlug: "federal-way",
        neighborhoodSlug: "west-campus",
        blurb: "Federal Way inland trail-and-park sibling — Celebration Park comps when Lake Meridian shoreline living is not the fit.",
      },
      {
        name: "Auburn",
        citySlug: "auburn",
        blurb: "Valley and Lea Hill inventory when Lake Meridian pricing or Kent School District pathways stretch the search.",
      },
      {
        name: "Lea Hill",
        citySlug: "auburn",
        neighborhoodSlug: "lea-hill",
        blurb: "Auburn's Green River College bench — campus-adjacent comps when Lake Meridian shoreline living is not the fit.",
      },
      {
        name: "Tacoma",
        citySlug: "tacoma",
        blurb: "Pierce County urban-residential alternative — North End and Stadium District fabric for cross-county shoppers.",
      },
      {
        name: "Milton",
        citySlug: "milton",
        blurb: "Pierce–King seam neighbor — a common cross-shop for I-5 commute shoppers comparing Kent and Federal Way.",
      },
    ],
    reviews: [
      {
        author: "Lauren & Eric M.",
        zip: "98042",
        rating: 5,
        quote:
          "They priced us against Lake Meridian streets — not a Kent average — and walked lake-edge versus inland comps before photos went live. Escrow stayed clean.",
      },
      {
        author: "Sofia R.",
        zip: "98031",
        rating: 5,
        quote:
          "Lake Meridian Park access was sold as real weekend life, not fluff. School boundaries and shoreline notes were confirmed early, and buyers understood the East Hill tradeoffs.",
      },
    ],
  },
{
    slug: "lea-hill",
    citySlug: "auburn",
    name: "Lea Hill",
    zipCodes: ["98092"],
    geo: { lat: 47.3128, lng: -122.1695 },
    heroImage:
      "/blog/modern-home-driveway-at-sunset.webp",
    heroEyebrow: "Auburn · Lea Hill",
    introCopy:
      "Auburn's Lea Hill is the residential bench above Green River College in ZIP 98092 — move-up plats and campus-adjacent streets where micro-neighborhood comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "1995 – 2015",
      architecturalStyles: ["Two-story Craftsman", "Contemporary", "Planned-community update", "Split-level"],
      typicalLotSize: "0.15 – 0.35 acres",
      notes:
        "Parts of Lea Hill carry county-era infrastructure and easements from pre-annexation plats — title review belongs before photos, not mid-escrow. Campus-adjacent streets and deeper plateau plats are related but not identical micro-comp sets. Selected plats carry HOA aesthetics or design review — pull dues and CC&Rs early when they apply.",
    },
    communityOrgs: [
      {
        name: "Green River College",
        url: "https://www.greenriver.edu/",
        context: "Campus anchor that shapes Lea Hill weekday traffic, staff housing demand, and eastern Auburn amenities.",
      },
      {
        name: "Auburn School District",
        url: "https://www.auburn.wednet.edu/",
        context: "Lea Hill attendance pathways — verify elementary and secondary assignment by parcel.",
      },
    ],
    thoroughfares: ["Lea Hill Rd", "SE 320th St", "Auburn-Black Diamond Rd", "SE 288th St", "SR-18"],
    landmarks: [
      "Green River College",
      "Lea Hill residential plats",
      "Eastern Auburn / Lake Tapps seam",
      "KCLS Auburn / Lea Hill branches",
      "Auburn Station (valley access)",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Auburn's Lea Hill via SR-410 → SR-167 / SR-18 into Lea Hill Road and SE 320th corridors, typically inside a 20–35 minute window for inspections and twilight photography. Campus class-change traffic near Green River College and school pickup can change showing curb availability — we pad schedules accordingly.",
    adjacent: [
      {
        name: "Downtown Auburn",
        citySlug: "auburn",
        neighborhoodSlug: "downtown-auburn",
        blurb: "Auburn's historic Main Street core and Sounder stop — a common cross-shop when rail access matters more than lot size.",
      },
      {
        name: "West Hill",
        citySlug: "auburn",
        neighborhoodSlug: "west-hill-auburn",
        blurb: "Auburn's other hillside band, west of the Green River valley — a common in-city comparison set across from the Lea Hill bench.",
      },
      {
        name: "Auburn (City)",
        citySlug: "auburn",
        blurb: "Parent hub — Sounder downtown, West Hill, and Lea Hill micro-markets on the same south King desk.",
      },
      {
        name: "Kent",
        citySlug: "kent",
        blurb: "East Hill and Lake Meridian alternatives for buyers weighing Auburn School District vs Kent pathways.",
      },
      {
        name: "East Hill",
        citySlug: "kent",
        neighborhoodSlug: "east-hill",
        blurb: "Kent's broader hillside bench — interior East Hill comps when Lea Hill campus-adjacent living is not the fit.",
      },
      {
        name: "Lake Meridian",
        citySlug: "kent",
        neighborhoodSlug: "lake-meridian",
        blurb: "Kent's nearest shoreline band — Lake Meridian Park comps when Lea Hill campus-adjacent living is not the fit.",
      },
      {
        name: "Federal Way",
        citySlug: "federal-way",
        blurb: "West Campus, Twin Lakes, and Sound-edge alternatives for buyers weighing south King school and commute tradeoffs.",
      },
      {
        name: "Sumner",
        citySlug: "sumner",
        blurb: "Pierce County valley neighbor — Sounder Sumner and Bridge Hill comps when Lea Hill plateau living is not the fit.",
      },
      {
        name: "Lakeland Hills",
        citySlug: "auburn",
        neighborhoodSlug: "lakeland-hills",
        blurb: "Auburn's planned hillside community on the Pierce County side of 98092, near Lake Tapps.",
      },
      {
        name: "Lake Tapps",
        citySlug: "lake-tapps",
        blurb: "Reservoir waterfront and upland sibling — lake lifestyle when Lea Hill inland residential living is not the product.",
      },
      {
        name: "Bonney Lake",
        citySlug: "bonney-lake",
        blurb: "Plateau neighbor via SR-410 — Tehaleh, Sky Island, and lakefront alternatives for east Pierce / south King shoppers.",
      },
      {
        name: "Sky Island",
        citySlug: "bonney-lake",
        neighborhoodSlug: "sky-island",
        blurb: "Bonney Lake's established plateau view pocket — HOA design review when Lea Hill campus-adjacent living is not the fit.",
      },
      {
        name: "Panorama West",
        citySlug: "bonney-lake",
        neighborhoodSlug: "panorama-west",
        blurb: "Bonney Lake view HOA pocket off Sky Island Drive — Orting Valley outlooks when Lea Hill campus-adjacent living is not the fit.",
      },
      {
        name: "Milton",
        citySlug: "milton",
        blurb: "Pierce–King seam neighbor — a common cross-shop for I-5 commute shoppers comparing Auburn and Federal Way.",
      },
    ],
    reviews: [
      {
        author: "Megan & Drew H.",
        zip: "98092",
        rating: 5,
        quote:
          "They priced us against Lea Hill streets — not an Auburn average — and flagged annexation-era easements before photos went live. Escrow stayed clean.",
      },
      {
        author: "Priya S.",
        zip: "98092",
        rating: 5,
        quote:
          "Green River College proximity was sold as real daily life, not fluff. School boundaries were confirmed early, and buyers understood the hillside tradeoffs.",
      },
    ],
  },
{
    slug: "lakeland-hills",
    citySlug: "auburn",
    name: "Lakeland Hills",
    zipCodes: ["98092"],
    geo: { lat: 47.2705, lng: -122.2160 },
    heroImage:
      "/blog/aerial-pierce-county-suburb-mount-rainier.webp",
    heroEyebrow: "Auburn · Lakeland Hills",
    introCopy:
      "Lakeland Hills is the planned hillside community in south Auburn, on the Pierce County side of the city in ZIP 98092 — reached by Lakeland Hills Way off A Street SE, anchored by Lakeland Hills Park (dedicated 1993) and Lakeland Hills Elementary, and a short drive from Lake Tapps.",
    characteristics: {
      medianHomeYear: "1990s – 2010s",
      architecturalStyles: ["Two-story Northwest contemporary", "Craftsman-inspired", "Planned-community traditional", "Townhome"],
      typicalLotSize: "Planned-community lots; size varies by plat — confirm with the Pierce County Assessor",
      notes:
        "Lakeland Hills was built out as a planned development, so many plats carry their own CC&Rs and HOA dues. Auburn spans King and Pierce counties; Lakeland Hills parcels are assessed and taxed through Pierce County. School district can differ by parcel, so confirm Auburn or Dieringer assignment by tax code area before marketing a school pathway.",
    },
    communityOrgs: [
      {
        name: "City of Auburn — Lakeland Hills Park",
        url: "https://www.auburnwa.gov/city_hall/parks_arts_recreation/parks_trails/lakeland_hills",
        context: "Five-acre neighborhood park at 1401 Evergreen Way SE with a play structure, picnic shelter, informal field, and a 0.39-mile paved loop trail.",
      },
      {
        name: "Auburn School District",
        url: "https://www.auburn.wednet.edu/our-district/about-us/attendance-area-maps",
        context: "Lakeland Hills Elementary (1020 Evergreen Way SE) serves PK–5; confirm attendance by address with the district's attendance maps.",
      },
      {
        name: "Dieringer School District",
        url: "https://www.dieringer.wednet.edu/our-district/district-boundary-map",
        context: "Some nearby Pierce County parcels fall in Dieringer; the district explains how to verify by tax code area.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Assessed value, taxes, lot dimensions, and tax code area for Lakeland Hills parcels.",
      },
    ],
    thoroughfares: ["Lakeland Hills Way SE", "Evergreen Way SE", "A St SE", "SR-18", "SR-167"],
    landmarks: [
      "Lakeland Hills Park (dedicated 1993)",
      "Lakeland Hills Elementary School",
      "Lake Tapps (to the south)",
    ],
    dispatchCopy:
      "Lakeland Hills is one of the closest Auburn neighborhoods to our Lake Tapps base, so inspections, walkthroughs, and twilight photography fit easily into the same day. School pickup near Lakeland Hills Elementary on Evergreen Way SE changes curb availability on weekday afternoons — we schedule showings around it.",
    adjacent: [
      {
        name: "Downtown Auburn",
        citySlug: "auburn",
        neighborhoodSlug: "downtown-auburn",
        blurb: "Auburn's historic Main Street core and Sounder stop, on the King County side of the city.",
      },
      {
        name: "Lake Tapps",
        citySlug: "lake-tapps",
        blurb: "Waterfront and lake-access homes just south — OnSite's home base and the most common cross-shop for Lakeland Hills buyers.",
      },
      {
        name: "Lea Hill",
        citySlug: "auburn",
        neighborhoodSlug: "lea-hill",
        blurb: "Residential bench above Green River College in the same 98092 ZIP, on the King County side of Auburn.",
      },
      {
        name: "West Hill",
        citySlug: "auburn",
        neighborhoodSlug: "west-hill-auburn",
        blurb: "Auburn's hillside neighborhood west of the Green River valley, on the King County side of the city.",
      },
      {
        name: "Sumner",
        citySlug: "sumner",
        blurb: "Valley town to the southwest with its own downtown and Sounder station.",
      },
      {
        name: "Auburn (City)",
        citySlug: "auburn",
        blurb: "Parent hub — valley-floor, West Hill, Lea Hill, and Lakeland Hills pricing bands on one desk.",
      },
    ],
    reviews: [],
  },
{
    slug: "downtown-auburn",
    citySlug: "auburn",
    name: "Downtown Auburn",
    // No ZIP-wide boundary is asserted: Downtown Auburn addresses span 98001
    // (City Hall, Auburn Station) and 98002 (Auburn High School, Les Gove Park),
    // and both ZIPs reach well beyond downtown. The existing listings fallback
    // therefore shows Auburn-wide inventory, as on the McKinley page.
    zipCodes: [],
    // Auburn Station location anchor (Main St & B St SW), not a neighborhood boundary.
    // https://en.wikipedia.org/wiki/Auburn_station_(Sound_Transit)
    geo: { lat: 47.30667, lng: -122.23222 },
    heroImage: "/blog/family-walking-past-hedge-lined-home.webp",
    heroEyebrow: "Auburn · Downtown",
    introCopy:
      "Downtown Auburn is the city's historic Main Street core and its Sounder stop — Auburn Station, City Hall, the Postmark Center for the Arts, and Auburn High School all sit within a few blocks of Main Street. Compare each block and building on its own comps.",
    characteristics: {
      medianHomeYear: "Varies by block — verify the individual building in King County Assessor records",
      architecturalStyles: [
        "Older single-family homes on side streets",
        "Mixed-use buildings with ground-floor retail",
        "Apartments and condominiums",
      ],
      typicalLotSize: "Varies by parcel — confirm recorded lot dimensions with the King County Assessor",
      notes:
        "The City of Auburn describes the downtown core as primarily mixed-use and medical office development, alongside single-family residential and manufacturing and industrial uses. Properties in the heart of downtown carry the Downtown Urban Center (DUC) zoning designation, and the 2024 Downtown Subarea Plan replaced the 2001 plan. Confirm the parcel's zoning district, FEMA flood status, and any condo or HOA documents before pricing or budgeting a change.",
    },
    communityOrgs: [
      {
        name: "City of Auburn — Downtown Urban Center",
        url: "https://www.auburnwa.gov/city_hall/community_development/zoning_land_use/downtown_urban_center",
        context: "DUC zoning, the 2024 Downtown Subarea Plan and Planned Action, downtown parking permits, and current city projects.",
      },
      {
        name: "Sound Transit — Auburn Station",
        url: "https://www.soundtransit.org/ride-with-us/stops-stations/auburn-station",
        context: "Sounder S Line station at 110 2nd St SW with bus bays at the Auburn Transit Center and a commuter parking garage.",
      },
      {
        name: "Auburn School District",
        url: "https://www.auburn.wednet.edu/our-district/about-us/attendance-area-maps",
        context: "Auburn High School is at 711 East Main Street; confirm every school assignment by address with the district's attendance maps.",
      },
      {
        name: "City of Auburn — Les Gove Park",
        url: "https://www.auburnwa.gov/city_hall/parks_arts_recreation/parks_trails/les_gove",
        context: "20.86-acre park campus at 910 9th St SE with the Auburn Community & Event Center, Auburn Library, White River Valley Museum, and a half-mile looped trail.",
      },
      {
        name: "King County Assessor",
        url: "https://kingcounty.gov/en/dept/assessor",
        context: "Assessed value, property taxes, and recorded lot details for Downtown Auburn parcels.",
      },
    ],
    thoroughfares: ["Main St", "Auburn Way S", "Auburn Ave", "A St SW", "C St SW", "SR-18", "SR-167"],
    landmarks: [
      "Auburn Station (Sounder S Line)",
      "Auburn City Hall (25 W Main St)",
      "Postmark Center for the Arts",
      "Auburn High School",
      "Les Gove Park",
      "Interurban Trail",
    ],
    dispatchCopy:
      "Downtown Auburn is a short drive from our Lake Tapps base. Sounder commuter parking near Auburn Station, City permit parking downtown, and school traffic near Auburn High School on East Main Street can change curb availability, so we check parking for each showing and photo session.",
    adjacent: [
      {
        name: "Auburn (City)",
        citySlug: "auburn",
        blurb: "Parent hub — compare downtown with West Hill, Lea Hill, and Lakeland Hills pricing bands.",
      },
      {
        name: "West Hill",
        citySlug: "auburn",
        neighborhoodSlug: "west-hill-auburn",
        blurb: "Auburn's hillside neighborhood west of the valley — Lewis Lake Nature Park and Centennial Viewpoint comps when a downtown block is not the fit.",
      },
      {
        name: "Lea Hill",
        citySlug: "auburn",
        neighborhoodSlug: "lea-hill",
        blurb: "Residential bench above Green River College in 98092 — a common cross-shop when buyers want more space than a downtown block.",
      },
      {
        name: "Lakeland Hills",
        citySlug: "auburn",
        neighborhoodSlug: "lakeland-hills",
        blurb: "South Auburn's planned hillside community on the Pierce County side, near Lake Tapps; HOA plats rather than a Main Street core.",
      },
      {
        name: "Downtown Kent",
        citySlug: "kent",
        neighborhoodSlug: "downtown-kent",
        blurb: "The next Sounder stop north — another valley-floor civic core to compare for rail commuters.",
      },
      {
        name: "Downtown Sumner",
        citySlug: "sumner",
        neighborhoodSlug: "downtown-sumner",
        blurb: "The next Sounder stop south, in Pierce County — a smaller historic downtown to compare against Auburn's.",
      },
    ],
    reviews: [],
  },
{
    slug: "west-hill-auburn",
    citySlug: "auburn",
    name: "West Hill",
    // No ZIP-wide boundary is asserted: 98001 is the usual mail code on West Hill
    // (Lewis Lake Nature Park, Evergreen Heights Elementary, Mountain View Cemetery)
    // and also covers addresses outside the City's West Hill neighborhood area.
    // The existing listings fallback therefore shows Auburn-wide inventory,
    // as on the Downtown Auburn and McKinley pages.
    zipCodes: [],
    // Geo anchor: Lewis Lake Nature Park, 899 W Street NW (OpenStreetMap Nominatim).
    // Not a boundary.
    geo: { lat: 47.3149662, lng: -122.2618456 },
    heroImage: "/blog/craftsman-home-in-evergreen-trees.webp",
    heroEyebrow: "Auburn · West Hill",
    introCopy:
      "Auburn's West Hill is a City of Auburn neighborhood area west of the Green River valley — Lewis Lake Nature Park, Jornada Park, Gaines Park, Centennial Viewpoint, and Mountain View Cemetery, where street-level comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "Varies by plat — confirm with the King County Assessor",
      architecturalStyles: ["Single-family residential (era and style vary by street)"],
      typicalLotSize: "Varies by plat — confirm with the King County Assessor",
      notes:
        "ZIP 98001 is the usual mail code and is not the same as the City's West Hill neighborhood area — confirm city jurisdiction before assuming Auburn permits or utilities. Price West Hill against West Hill, not an Auburn average, and not against Kent's West Hill. Selected plats carry HOA rules — pull dues and CC&Rs early when they apply. Confirm school assignment by address; Evergreen Heights Elementary sits at 5602 South 316th Street.",
    },
    communityOrgs: [
      {
        name: "City of Auburn — Lewis Lake Nature Park",
        url: "https://www.auburnwa.gov/city_hall/parks_arts_recreation/parks_trails/lewis_lake_nature_park",
        context: "9.25-acre park at 899 W Street NW, on the West Hill, completed in 2020, with an approximate 2-acre lake and a quarter-mile gravel loop trail.",
      },
      {
        name: "City of Auburn — Jornada Park",
        url: "https://www.auburnwa.gov/city_hall/parks_arts_recreation/parks_trails/jornada_park",
        context: "1.89-acre neighborhood park at 1433 U Court NW, dedicated in 2004, with a play structure, climbing wall, and a quarter-mile paved trail.",
      },
      {
        name: "City of Auburn — Centennial Viewpoint",
        url: "https://www.auburnwa.gov/city_hall/parks_arts_recreation/parks_trails/centennial_viewpoint",
        context: "0.7-acre scenic overlook at 402 Mountain View Drive, dedicated in 1991, across from Mountain View Cemetery.",
      },
      {
        name: "Auburn School District",
        url: "https://www.auburn.wednet.edu/our-district/about-us/attendance-area-maps",
        context: "Evergreen Heights Elementary is at 5602 South 316th Street — confirm every school assignment by address with the district's attendance maps.",
      },
      {
        name: "City of Auburn — Community Development",
        url: "https://www.auburnwa.gov/city_hall/community_development",
        context: "Permits, zoning, and ADU or remodel questions for parcels inside the city.",
      },
      {
        name: "King County Assessor",
        url: "https://kingcounty.gov/en/dept/assessor",
        context: "Assessed value, property taxes, and recorded lot details for West Hill parcels.",
      },
    ],
    thoroughfares: [
      "15th St NW",
      "West Valley Hwy",
      "Terrace Dr",
      "W St NW",
      "Mountain View Dr",
      "Pike St NW",
      "S 316th St",
      "U St NW",
    ],
    landmarks: [
      "Lewis Lake Nature Park",
      "Jornada Park",
      "Gaines Park",
      "Centennial Viewpoint",
      "Mountain View Cemetery",
      "Evergreen Heights Elementary",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Auburn's West Hill via SR-410 → SR-167 to the 15th Street NW exit, then West Valley Highway and Terrace Drive up the hill. School pickup near Evergreen Heights on South 316th Street can change curb availability — we schedule showings around it.",
    adjacent: [
      {
        name: "Downtown Auburn",
        citySlug: "auburn",
        neighborhoodSlug: "downtown-auburn",
        blurb: "Auburn's historic Main Street core and Sounder stop — the usual in-city comparison set down the hill.",
      },
      {
        name: "Lea Hill",
        citySlug: "auburn",
        neighborhoodSlug: "lea-hill",
        blurb: "Auburn's other hillside bench, above Green River College in 98092 — a common cross-shop when campus-adjacent living is the fit.",
      },
      {
        name: "Auburn (City)",
        citySlug: "auburn",
        blurb: "Parent hub — Sounder downtown, West Hill, Lea Hill, and Lakeland Hills pricing bands on the same south King desk.",
      },
      {
        name: "Lakeland Hills",
        citySlug: "auburn",
        neighborhoodSlug: "lakeland-hills",
        blurb: "South Auburn's planned hillside community on the Pierce County side of 98092, near Lake Tapps.",
      },
      {
        name: "Federal Way",
        citySlug: "federal-way",
        blurb: "South King neighbor immediately west — Twin Lakes, West Campus, Lakota, and Dash Point comparison set for commute shoppers.",
      },
      {
        name: "West Hill (Kent)",
        citySlug: "kent",
        neighborhoodSlug: "west-hill",
        blurb: "A different West Hill, west of the Green River valley in Kent — not the same neighborhood as Auburn's West Hill.",
      },
    ],
    reviews: [],
  },
{
    slug: "redondo",
    citySlug: "federal-way",
    name: "Redondo",
    zipCodes: ["98003"],
    geo: { lat: 47.3485, lng: -122.3239 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67e5857f0b4e310919f9eda8_contact.webp",
    heroEyebrow: "Federal Way · Redondo",
    introCopy:
      "Federal Way's Redondo is the pier-and-boardwalk Sound-edge pocket in ZIP 98003 — marine-edge recreation, shoreline diligence, and waterfront micro-comps that a citywide Federal Way average misses.",
    characteristics: {
      medianHomeYear: "1960 – 1995",
      architecturalStyles: ["Ranch", "Split-level", "Remodeled contemporary", "View contemporary"],
      typicalLotSize: "0.15 – 0.40+ acres",
      notes:
        "Marine-edge, shoreline, and wetland-buffer parcels need critical-area review before pricing additions or yard plans into list price. Pier-adjacent view lots and inland Redondo streets are related but not identical micro-comp sets. Selected plats carry HOA aesthetics — pull dues and CC&Rs early.",
    },
    communityOrgs: [
      {
        name: "City of Federal Way Parks — Redondo Waterfront",
        url: "https://www.federalwaywa.gov/page/our-parks",
        context: "Pier, boardwalk, and Sound-edge recreation that define Redondo weekend routines.",
      },
      {
        name: "Federal Way Public Schools",
        url: "https://www.fwps.org/",
        context: "Redondo / north Federal Way pathways — verify elementary and secondary assignment by parcel.",
      },
    ],
    thoroughfares: ["Redondo Beach Dr", "Marine View Dr S", "SW 272nd St", "16th Ave S"],
    landmarks: [
      "Redondo Fishing Pier",
      "Redondo Boardwalk",
      "Puget Sound marine edge",
      "Dash Point State Park (nearby Sound edge)",
      "Twin Lakes (nearby inland)",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Federal Way's Redondo via SR-410 → SR-167 / I-5 → Marine View Drive / Redondo Beach Drive corridors, typically inside a 25–40 minute window for inspections and twilight photography. Narrow waterfront streets, pier traffic, and weekend boardwalk logistics can change showing curb availability — we pad schedules accordingly.",
    adjacent: [
      {
        name: "Federal Way (City)",
        citySlug: "federal-way",
        blurb: "Parent hub — Twin Lakes, West Campus, Lakota, and Dash Point micro-markets on the same south King desk.",
      },
      {
        name: "Dash Point",
        citySlug: "federal-way",
        neighborhoodSlug: "dash-point",
        blurb: "Sibling Sound-edge waterfront — Dash Point State Park and marine-bluff diligence when Redondo pier living is not the product.",
      },
      {
        name: "Lakota",
        citySlug: "federal-way",
        neighborhoodSlug: "lakota",
        blurb: "West-side park-and-school sibling — inland Lakota Park living when true Sound-edge diligence is not the fit.",
      },
      {
        name: "West Campus",
        citySlug: "federal-way",
        neighborhoodSlug: "west-campus",
        blurb: "Inland trail-and-park cluster — Celebration Park and greenbelt comps when Redondo waterfront is not the product.",
      },
      {
        name: "North End",
        citySlug: "tacoma",
        neighborhoodSlug: "north-end",
        blurb: "Tacoma urban-residential alternative — Point Defiance / Proctor fabric for buyers comparing Pierce vs King Sound-edge living.",
      },
      {
        name: "Stadium District",
        citySlug: "tacoma",
        neighborhoodSlug: "stadium-district",
        blurb: "Historic Tacoma downtown-edge pocket — denser urban patterns when Redondo pier living feels too quiet.",
      },
      {
        name: "Milton",
        citySlug: "milton",
        blurb: "Pierce County neighbor toward the Tacoma–Federal Way seam — a common cross-shop for commute shoppers.",
      },
      {
        name: "Auburn",
        citySlug: "auburn",
        blurb: "Valley and Lea Hill inventory when Redondo pricing or critical-area expectations stretch the search.",
      },
    ],
    reviews: [
      {
        author: "Elena & Mark S.",
        zip: "98003",
        rating: 5,
        quote:
          "They priced us against Redondo streets — not a Federal Way average — and walked us through pier-adjacent and shoreline diligence before photos went live. Escrow stayed clean.",
      },
      {
        author: "Chris D.",
        zip: "98003",
        rating: 5,
        quote:
          "The pier and boardwalk access was sold as real weekend life, not fluff. School boundaries and utility notes were confirmed early, and buyers understood the Sound-edge tradeoffs.",
      },
    ],
  },
{
    slug: "twin-lakes",
    citySlug: "federal-way",
    name: "Twin Lakes",
    zipCodes: ["98023"],
    geo: { lat: 47.3078, lng: -122.3836 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67e5857f0b4e310919f9eda8_contact.webp",
    heroEyebrow: "Federal Way · Twin Lakes",
    introCopy:
      "Federal Way's Twin Lakes is the established golf-and-lake pocket in ZIP 98023 — Lake Lorene, Lake Jeane, Twin Lakes Golf & Country Club, and HOA-timed resales where micro-neighborhood comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "1968 – 1988",
      architecturalStyles: ["Split-level", "Ranch", "Remodeled contemporary"],
      typicalLotSize: "0.18 – 0.35 acres",
      notes:
        "Twin Lakes HOA membership is typical — pull resale certificates, dues, and aesthetics / CC&R rules before pricing exterior work into list price. Lake-adjacent parcels need their own micro-comp set versus inland Twin Lakes streets.",
    },
    communityOrgs: [
      {
        name: "Twin Lakes Homeowners Association",
        url: "https://www.twinlakeshoa.com/",
        context: "Community standards, aesthetics reviews, and shared amenity administration for Twin Lakes divisions.",
      },
      {
        name: "Federal Way Public Schools",
        url: "https://www.fwps.org/",
        context: "Twin Lakes Elementary / Lakota Middle / Decatur High are common pathway references — verify by parcel.",
      },
    ],
    thoroughfares: ["SW 320th St", "SW 336th St", "Dash Point Rd", "21st Ave SW"],
    landmarks: [
      "Twin Lakes Golf & Country Club",
      "Lake Lorene",
      "Lake Jeane",
      "Ponce De Leon Lake",
      "Dash Point State Park",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Federal Way's Twin Lakes via SR-410 → SR-167 / I-5 → SW 320th corridors, typically inside a 25–35 minute window for inspections and twilight photography. Internal Twin Lakes streets and HOA aesthetics timing can change showing curb availability — we pad schedules accordingly.",
    adjacent: [
      {
        name: "Federal Way (City)",
        citySlug: "federal-way",
        blurb: "Parent hub — West Campus, Lakota, Dash Point, and Redondo micro-markets on the same south King desk.",
      },
      {
        name: "North End",
        citySlug: "tacoma",
        neighborhoodSlug: "north-end",
        blurb: "Tacoma urban-residential alternative — Point Defiance / Proctor fabric for buyers comparing Pierce vs King.",
      },
      {
        name: "Stadium District",
        citySlug: "tacoma",
        neighborhoodSlug: "stadium-district",
        blurb: "Historic Tacoma downtown-edge pocket — denser urban patterns when Twin Lakes suburban stock feels too HOA-heavy.",
      },
      {
        name: "Milton",
        citySlug: "milton",
        blurb: "Pierce County neighbor toward the Tacoma–Federal Way seam — a common cross-shop for commute shoppers.",
      },
      {
        name: "Auburn",
        citySlug: "auburn",
        blurb: "Valley and Lea Hill inventory when Twin Lakes pricing or HOA expectations stretch the budget.",
      },
      {
        name: "Kent",
        citySlug: "kent",
        blurb: "East Hill and valley alternatives for buyers weighing south King school and commute tradeoffs.",
      },
    ],
    reviews: [
      {
        author: "Elena & Craig H.",
        zip: "98023",
        rating: 5,
        quote:
          "They priced us against Twin Lakes streets — not a Federal Way average — and had the HOA resale package timed before showings started. We were under contract without chasing the market down.",
      },
      {
        author: "Omar J.",
        zip: "98023",
        rating: 5,
        quote:
          "Lake Lorene and the golf-course setting were sold as real daily life, not fluff. School boundaries were confirmed before we listed, and escrow stayed clean.",
      },
    ],
  },
{
    slug: "proctor-district",
    citySlug: "tacoma",
    name: "Proctor District",
    zipCodes: ["98406", "98407"],
    geo: { lat: 47.2597, lng: -122.4865 },
    heroImage:
      "/blog/modern-home-driveway-at-sunset.webp",
    heroEyebrow: "Tacoma · Proctor District",
    introCopy:
      "Tacoma's Proctor District is the walkable North End village around N Proctor and N 26th — Craftsman streets, historic retail, Blue Mouse evenings, and school pathways where micro-location comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "1915 – 1960",
      architecturalStyles: ["Craftsman bungalow", "Tudor / period revival", "Early mid-century"],
      typicalLotSize: "0.10 – 0.22 acres",
      notes:
        "Selected streets sit near historic or conservation overlays — confirm exterior-work rules before pricing a renovation story into list price. Retail-core parking and event nights change curb availability on showing days.",
    },
    communityOrgs: [
      {
        name: "Proctor District",
        url: "https://www.proctordistrict.com/",
        context: "Business district association for the village retail core — shops, dining, and seasonal market life.",
      },
      {
        name: "Tacoma Public Schools",
        url: "https://www.tacomaschools.org/",
        context: "Proctor addresses commonly reference Washington Elementary and Mason Middle — verify high-school pathway by parcel.",
      },
    ],
    thoroughfares: ["N Proctor St", "N 26th St", "N 21st St", "N Pearl St"],
    landmarks: [
      "Blue Mouse Theatre",
      "Wheelock Library",
      "Jane Clark Park",
      "Puget Gulch",
      "Point Defiance Park",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Tacoma's Proctor District via SR-410 → I-5 / Pearl Street corridors, typically inside a 30–40 minute window for inspections and twilight photography. Farmers-market days and Blue Mouse showtimes tighten curb space near N Proctor and N 26th — we pad showing times accordingly.",
    adjacent: [
      {
        name: "North End",
        citySlug: "tacoma",
        neighborhoodSlug: "north-end",
        blurb: "Parent North End corridor — Point Defiance, Ruston Way, and broader 98403 / 98406 / 98407 residential fabric.",
      },
      {
        name: "Tacoma (City)",
        citySlug: "tacoma",
        blurb: "Parent hub — Stadium, West Slope, and South Tacoma micro-markets on the same urban desk.",
      },
      {
        name: "Summit",
        citySlug: "puyallup",
        neighborhoodSlug: "summit",
        blurb: "East Pierce CDP toward Canyon Road — a common cross-shop for buyers wanting more lot size.",
      },
      {
        name: "Federal Way",
        citySlug: "federal-way",
        blurb: "South King neighbor — Twin Lakes and West Campus comparison set for commute shoppers.",
      },
    ],
    reviews: [
      {
        author: "Maya & Jordan T.",
        zip: "98406",
        rating: 5,
        quote:
          "They priced us against Proctor streets — not a Tacoma average — and explained how market-day parking would show up in buyer feedback. Under contract without a price cut.",
      },
      {
        author: "Helen K.",
        zip: "98407",
        rating: 5,
        quote:
          "Blue Mouse and Wheelock were sold as real daily life, not fluff. School boundaries were confirmed before we listed, and escrow stayed clean.",
      },
    ],
  },
{
    slug: "northeast-tacoma",
    citySlug: "tacoma",
    name: "Northeast Tacoma",
    zipCodes: ["98422"],
    // Geo anchor: Center at Norpoint / Norpoint Park, 4818 Nassau Ave NE
    // (OpenStreetMap Nominatim). Not a boundary.
    geo: { lat: 47.2997, lng: -122.4049 },
    heroImage:
      "/blog/modern-home-exterior-at-dusk.webp",
    heroEyebrow: "Tacoma · Northeast Tacoma",
    introCopy:
      "Northeast Tacoma is the City of Tacoma Neighborhood Council district on the east side of Commencement Bay in ZIP 98422 — Norpoint Park, the Center at Norpoint, Alderwood Park, the Kobetich Library, and Marine View Drive (SR-509) access where street-level comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "Varies by plat — confirm with the Pierce County Assessor",
      architecturalStyles: ["Single-family residential (era and style vary by street)"],
      typicalLotSize: "Varies by plat — confirm with the Pierce County Assessor",
      notes:
        "ZIP 98422 is not the same as the City Neighborhood Council boundary — confirm city vs unincorporated jurisdiction before assuming Tacoma permits or utilities. View streets and inland plats are related but not identical micro-comp sets. Selected plats carry HOA rules — pull dues and CC&Rs early when they apply. Confirm school assignment by address; several Tacoma Public Schools campuses sit in 98422.",
    },
    communityOrgs: [
      {
        name: "Metro Parks Tacoma — Norpoint Park",
        url: "https://www.parkstacoma.gov/place/norpoint-park/",
        context: "19.72-acre park at 4818 Nassau Avenue NE with a playground, sprayground, skate park, and trails, next to the Center at Norpoint.",
      },
      {
        name: "Metro Parks Tacoma — Center at Norpoint",
        url: "https://www.parkstacoma.gov/place/center-at-norpoint/",
        context: "Neighborhood community center at 4818 Nassau Avenue NE, with a swimming pool and fitness programs.",
      },
      {
        name: "Tacoma Public Library — Kobetich Branch",
        url: "https://www.tacomalibrary.org/locations/3/",
        context: "Branch library at 212 Browns Point Boulevard NE, next to Alderwood Park.",
      },
      {
        name: "Tacoma Public Schools",
        url: "https://www.tacomaschools.org/",
        context: "Campuses in 98422 include Northeast Tacoma, Crescent Heights, and Browns Point elementary schools and Meeker Middle School — confirm assignment by address.",
      },
      {
        name: "Northeast Tacoma Neighborhood Council",
        url: "https://www.netnc.org/",
        context: "One of Tacoma's eight Neighborhood Councils designated to advise the city on local issues.",
      },
      {
        name: "Tacoma Planning & Development Services",
        url: "https://www.cityoftacoma.org/government/city_departments/planning_and_development_services",
        context: "Permits, zoning, and infill / ADU questions for parcels inside the city.",
      },
    ],
    thoroughfares: [
      "Marine View Drive NE (SR-509)",
      "Norpoint Way NE",
      "Nassau Ave NE",
      "Browns Point Blvd",
      "29th St NE",
      "51st St NE",
    ],
    landmarks: [
      "Norpoint Park",
      "Center at Norpoint",
      "Alderwood Park",
      "Tacoma Public Library — Kobetich Branch",
      "Browns Point Lighthouse Park",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Northeast Tacoma via SR-410 → I-5 and the SR-509 / Marine View Drive approach around the Port of Tacoma tideflats. School pickup near the Nassau Avenue campuses and Marine View Drive traffic change curb availability — we schedule showings around both.",
    adjacent: [
      {
        name: "North End",
        citySlug: "tacoma",
        neighborhoodSlug: "north-end",
        blurb: "Tacoma's established urban-residential grid near Point Defiance and Proctor — the usual in-city comparison set across Commencement Bay.",
      },
      {
        name: "Dash Point",
        citySlug: "federal-way",
        neighborhoodSlug: "dash-point",
        blurb: "Federal Way's Sound-edge pocket to the north — Dash Point State Park and shoreline comps when Northeast Tacoma inland or view streets are not the fit.",
      },
      {
        name: "Tacoma (City)",
        citySlug: "tacoma",
        blurb: "Parent hub — North End, Proctor, Stadium, Hilltop, Lincoln, South Tacoma, West Slope, Fern Hill, and Northeast Tacoma on the same urban desk.",
      },
      {
        name: "Federal Way",
        citySlug: "federal-way",
        blurb: "South King neighbor immediately north — Twin Lakes, West Campus, Lakota, and Redondo comparison set for commute shoppers.",
      },
      {
        name: "Puyallup",
        citySlug: "puyallup",
        blurb: "Valley and South Hill inventory when Tacoma pricing stretches the budget.",
      },
    ],
    reviews: [],
  },
{
    slug: "eastside",
    citySlug: "tacoma",
    name: "Eastside",
    // Most Eastside addresses use ZIP 98404 (Eastside Community Center, First
    // Creek, Lister, and Roosevelt are all Tacoma 98404). The ZIP is not the
    // Neighborhood Council boundary and can include addresses outside the
    // city limits.
    zipCodes: ["98404"],
    // Geo anchor: "Eastside" place node, OpenStreetMap Nominatim. Not a boundary.
    geo: { lat: 47.2147289, lng: -122.4142391 },
    heroImage: "/blog/family-walking-past-hedge-lined-home.webp",
    heroEyebrow: "Tacoma · Eastside",
    introCopy:
      "Eastside is one of Tacoma's eight Neighborhood Council districts, south of I-5 and east of Pacific Avenue in ZIP 98404 — New Salishan, Swan Creek Park, the Eastside Community Center, and Tacoma Public Schools campuses, where nearby Eastside streets beat any citywide average.",
    characteristics: {
      medianHomeYear: "Varies by street — confirm with the Pierce County Assessor-Treasurer",
      architecturalStyles: ["Single-family homes, duplexes, and New Salishan townhomes and apartments (era and style vary by street)"],
      typicalLotSize: "Varies by street — confirm with the Pierce County Assessor-Treasurer",
      notes:
        "Eastside is inside the City of Tacoma, so zoning, permits, and infill or ADU questions run through Planning & Development Services. Gulches, creeks, and slopes cross the district, so check critical-area and drainage constraints before budgeting work. New Salishan homes can carry HOA, resale, or income-restricted terms — ask before pricing. ZIP 98404 is not the council boundary and can include addresses outside the city; confirm city jurisdiction and school assignment by address.",
    },
    communityOrgs: [
      {
        name: "ENACT — Eastside Neighborhoods Advisory Council of Tacoma",
        url: "https://www.easttacoma.org/about/",
        context: "Eastside's Neighborhood Council, one of eight in the City of Tacoma's Neighborhood Council Program.",
      },
      {
        name: "Parks Tacoma — Swan Creek Park Master Plan",
        url: "https://www.parkstacoma.gov/wp-content/uploads/2019/05/SwanCreekMasterPlan_FINAL_opt.pdf",
        context: "Plan for the 373-acre park on the city's eastern edge, owned by Parks Tacoma and Pierce County.",
      },
      {
        name: "Tacoma Housing Authority — New Salishan",
        url: "https://www.tacomahousing.org/about/programs-projects/real-estate-development/new-salishan/",
        context: "Mixed-income HOPE VI rebuild of 1940s wartime housing east of Portland Avenue, with about 1,350 households.",
      },
      {
        name: "First Creek Middle School — Tacoma Public Schools",
        url: "https://fc.tacomaschools.org/contact",
        context: "Middle school at 1801 East 56th Street — confirm every school assignment by address with the district.",
      },
      {
        name: "Tacoma Planning & Development Services",
        url: "https://www.cityoftacoma.org/government/city_departments/planning_and_development_services",
        context: "Permits, zoning, and infill / ADU questions for Eastside parcels.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, assessed value, and property-tax records for Eastside parcels.",
      },
    ],
    thoroughfares: [
      "Portland Ave E",
      "McKinley Ave E",
      "E 56th St",
      "E 72nd St",
      "E 38th St",
      "Pacific Ave (SR-7)",
      "I-5",
    ],
    landmarks: [
      "Swan Creek Park",
      "New Salishan",
      "Eastside Community Center",
      "First Creek Middle School",
      "Portland Avenue Park",
      "Lister Elementary",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach the Eastside on SR-167 and I-5 to the Portland Avenue exit, or through Puyallup on Pioneer Way E. Hills, gulches, and school-campus traffic on East 56th Street change curb and showing logistics, so we schedule each address around its approach.",
    adjacent: [
      {
        name: "McKinley",
        citySlug: "tacoma",
        neighborhoodSlug: "mckinley",
        blurb: "McKinley pocket inside the Eastside district, around McKinley Park — its own guide and its own comps.",
      },
      {
        name: "Lincoln District",
        citySlug: "tacoma",
        neighborhoodSlug: "lincoln-district",
        blurb: "Neighbor across Pacific Avenue around South 38th Street — streetcar-era stock near Lincoln High School.",
      },
      {
        name: "Fern Hill",
        citySlug: "tacoma",
        neighborhoodSlug: "fern-hill",
        blurb: "South-end pocket around South 84th and Park Avenue in 98444 — another Tacoma comparison set south-west of the Eastside.",
      },
      {
        name: "Tacoma (City)",
        citySlug: "tacoma",
        blurb: "Parent hub — North End, Proctor, Stadium, Hilltop, Lincoln, McKinley, and Northeast Tacoma on the same urban desk.",
      },
      {
        name: "Puyallup",
        citySlug: "puyallup",
        blurb: "Valley city to the east via Pioneer Way E — downtown and South Hill inventory when buyers widen the search.",
      },
    ],
    reviews: [],
  },
  {
    slug: "jovita",
    citySlug: "edgewood",
    name: "Jovita",
    // Jovita addresses inside the City of Edgewood commonly use 98372
    // (Interurban trailhead and Hedden Elementary are Edgewood, WA 98372).
    // The same ZIP also covers other Edgewood and valley streets, and some
    // Jovita Boulevard segments are mapped with other mailing ZIPs, so
    // zipCodes is left empty and the listings block shows Edgewood-wide
    // inventory with the existing scope note.
    zipCodes: [],
    // Geo anchor: "Jovita - Interurban Tail Park" place node, OpenStreetMap
    // Nominatim (trailhead area). Not a boundary.
    geo: { lat: 47.2564692, lng: -122.2775942 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67e16372192203004a84a865_We%20Help%20You%20Sell%20Your%20Home%20-%20Pierce%20County.jpg",
    heroEyebrow: "Edgewood · Jovita",
    introCopy:
      "Jovita is the Edgewood plateau pocket along Jovita Boulevard E and Jovita Canyon — the Interurban Trail trailhead at 114th Avenue E, city permits, and split Fife and Puyallup school pathways, where street-level comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "Varies by street — confirm year built with the Pierce County Assessor-Treasurer",
      architecturalStyles: ["Suburban single-family (era and style vary by address)"],
      typicalLotSize: "Varies by street — confirm with the Pierce County Assessor-Treasurer",
      notes:
        "This page covers Jovita streets inside the City of Edgewood. A historic Jovita area also continues north of the King/Pierce county line, outside the city. Zoning, building permits, and critical-areas review for in-city parcels run through the City of Edgewood. Confirm city limits, the county line, water, sewer or septic, and school assignment (Fife Public Schools or Puyallup School District) for each address. Jovita Canyon has steep slopes, so confirm buffer and critical-area status before pricing a remodel story into list price.",
    },
    communityOrgs: [
      {
        name: "City of Edgewood — Interurban Trail",
        url: "https://www.edgewoodwa.gov/Facilities/Facility/Details/Interurban-Trail-3",
        context: "Trailhead at Jovita Boulevard and 114th Avenue E, Edgewood, WA 98372, on the former Puget Sound Electric Railway corridor.",
      },
      {
        name: "City of Edgewood — Parks",
        url: "https://www.edgewoodwa.gov/189/Edgewood-Parks",
        context: "City parks list, including the Interurban Trail as a regional route being developed between Tacoma and Everett.",
      },
      {
        name: "City of Edgewood — Building Permits",
        url: "https://www.edgewoodwa.gov/160/Building-Permits",
        context: "Building permits, zoning, and critical-areas review for Jovita parcels inside the city limits.",
      },
      {
        name: "Alice V. Hedden Elementary — Fife Public Schools",
        url: "https://hedden.fifeschools.com/school-information/our-location",
        context: "Fife Public Schools elementary at 11313 8th Street E — confirm every school assignment by address; some Edgewood streets are in the Puyallup School District.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, year built, assessed value, and property-tax records for Edgewood parcels.",
      },
    ],
    thoroughfares: [
      "Jovita Blvd E",
      "114th Ave E",
      "8th St E",
      "West Valley Hwy",
      "SR-167",
    ],
    landmarks: [
      "Interurban Trail trailhead",
      "Jovita Canyon",
      "Alice V. Hedden Elementary",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Jovita via SR-410 and SR-167 to West Valley Highway and Jovita Boulevard E, or over the plateau on Meridian (SR-161). Arterial traffic on Jovita Boulevard E, school-zone timing near Hedden Elementary, and the grade through Jovita Canyon change showing logistics, so we schedule each address around its approach.",
    adjacent: [
      {
        name: "Edgewood (City)",
        citySlug: "edgewood",
        blurb: "Parent hub — large-lot plateau streets, Meridian corridor services, and the same city permitting desk.",
      },
      {
        name: "Milton",
        citySlug: "milton",
        blurb: "Neighboring city to the west — compact streets and I-5 access that buyers often weigh against Edgewood's Jovita corridor.",
      },
      {
        name: "Puyallup",
        citySlug: "puyallup",
        blurb: "Valley city to the south — downtown, Sounder access, and a common cross-shop off the plateau.",
      },
      {
        name: "North Puyallup",
        citySlug: "puyallup",
        neighborhoodSlug: "north-puyallup",
        blurb: "Valley pocket on the north bank of the Puyallup River — a lower-elevation comparison set just south of the Edgewood plateau.",
      },
      {
        name: "Sumner",
        citySlug: "sumner",
        blurb: "Valley city to the east — Main Street and Sounder access for buyers trading plateau lots for in-town living.",
      },
    ],
    reviews: [],
  },

  {
    slug: "spanaway-lake",
    citySlug: "spanaway",
    name: "Spanaway Lake",
    // ZIP 98387 is the Spanaway CDP ZIP, not Spanaway Lake-only. Listings
    // on this page therefore reflect the wider Spanaway feed; confirm the
    // address, shoreline standing, and utilities on the parcel.
    zipCodes: ["98387"],
    // Geo anchor: "Spanaway Park" place node, OpenStreetMap Nominatim
    // (14904 Gus G. Bresemann Road S). Not a boundary.
    geo: { lat: 47.1173362, lng: -122.4456614 },
    heroImage: "/blog/aerial-pierce-county-suburb-mount-rainier.webp",
    heroEyebrow: "Spanaway · Spanaway Lake",
    introCopy:
      "Spanaway Lake is the feature that defines Spanaway in Pierce County's community plan — a 262-acre lake with Spanaway Park, Sprinker Recreation Center, and Lake Spanaway Golf Course nearby, where street-level comps beat any area-wide average.",
    characteristics: {
      medianHomeYear: "Varies by street — confirm year built with the Pierce County Assessor-Treasurer",
      architecturalStyles: ["Single-family (era and style vary by address)"],
      typicalLotSize: "Varies by street — confirm with the Pierce County Assessor-Treasurer",
      notes:
        "This page covers the Spanaway Lake area in unincorporated Pierce County, as described in the Parkland-Spanaway-Midland Communities Plan. ZIP 98387 covers the wider Spanaway census-designated place, not the lake alone. Confirm shoreline and flood standing, the water purveyor, sewer or septic status, and school assignment for each address.",
    },
    communityOrgs: [
      {
        name: "Pierce County Parks — Spanaway Park",
        url: "https://www.piercecountywa.gov/1336/Spanaway-Park",
        context: "A 135-acre county park at 14904 Gus G. Bresemann Road S, Spanaway, WA 98387, on Spanaway Lake.",
      },
      {
        name: "Pierce County — Parkland-Spanaway-Midland Communities Plan",
        url: "https://www.piercecountywa.gov/944/Parkland-Spanaway-Midland",
        context: "County community plan first adopted June 11, 2002, defining Spanaway by the lake and recording the lake as covering 262 acres.",
      },
      {
        name: "Pierce County — Shoreline Master Program",
        url: "https://www.piercecountywa.gov/956/Shoreline-Master-Program",
        context: "County shoreline policies and regulations under the Shoreline Management Act, which the community plan applies to Spanaway Lake and associated shorelands.",
      },
      {
        name: "Spanaway Lake High School — Bethel School District",
        url: "https://slhs.bethelsd.org/welcome/about-us",
        context: "Bethel School District high school at 1305 168th Street East, Spanaway, WA 98387 — confirm every school assignment by address.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, year built, assessed value, and property-tax records for unincorporated Pierce County, including Spanaway Lake addresses.",
      },
    ],
    thoroughfares: [
      "Pacific Ave (SR-7)",
      "176th St E",
      "Military Road S",
      "Old Military Road",
      "Gus G. Bresemann Road S",
    ],
    landmarks: [
      "Spanaway Lake",
      "Spanaway Park",
      "Sprinker Recreation Center",
      "Lake Spanaway Golf Course",
      "Spanaway Lake High School",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Spanaway Lake via SR-410 and SR-161 or SR-167 to SR-512, then south on Pacific Avenue (SR-7) toward Spanaway Park and Gus G. Bresemann Road S. Traffic on Pacific Avenue, 176th Street East, and Military Road, plus seasonal access changes at Spanaway Park, change showing logistics, so we schedule each address around its approach.",
    adjacent: [
      {
        name: "Spanaway (Community)",
        citySlug: "spanaway",
        blurb: "The unincorporated community that hosts Spanaway Lake — a helpful area-wide view before you zoom into streets around the lake.",
      },
      {
        name: "Frederickson",
        citySlug: "graham",
        neighborhoodSlug: "frederickson",
        blurb: "The industrial and residential area to the east, reached from the lake on 176th Street East, for buyers comparing Spanaway Lake streets with Frederickson.",
      },
      {
        name: "Graham",
        citySlug: "graham",
        blurb: "The larger unincorporated area farther east and south, for buyers comparing lake-area lots with Graham acreage and plateau streets.",
      },
      {
        name: "South Hill",
        citySlug: "puyallup",
        neighborhoodSlug: "south-hill",
        blurb: "The Puyallup plateau community to the east, a common cross-shop off 176th Street East.",
      },
      {
        name: "Tacoma",
        citySlug: "tacoma",
        blurb: "The city to the north, for buyers comparing Spanaway Lake living with Tacoma neighborhoods off Pacific Avenue.",
      },
    ],
    reviews: [],
  },

  {
    slug: "downtown-orting",
    citySlug: "orting",
    name: "Downtown Orting",
    // ZIP 98360 is the City of Orting's ZIP, not Downtown Orting-only. Listings
    // on this page therefore reflect the wider Orting feed; confirm the
    // address, zoning, and utilities on the parcel.
    zipCodes: ["98360"],
    // Geo anchor: "The Orting City Park, Foothills Trail" place node,
    // OpenStreetMap Nominatim (Main City Park / trailhead). Not a boundary.
    geo: { lat: 47.0974677, lng: -122.2046966 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/67e5f1f692b6e8f42f5bf2a0_1.jpg",
    heroEyebrow: "Orting · Downtown Orting",
    introCopy:
      "Downtown Orting is the city's historic center along Washington Avenue — Main City Park and the Foothills Trail, city permits, and Orting School District campuses nearby, where street-level comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "Varies by street — confirm year built with the Pierce County Assessor-Treasurer",
      architecturalStyles: ["Single-family and mixed-use (era and style vary by address)"],
      typicalLotSize: "Varies by street — confirm with the Pierce County Assessor-Treasurer",
      notes:
        "This page covers Downtown Orting inside the city limits. ZIP 98360 covers the whole city, not downtown alone. Confirm zoning, city water and sewer (including any STEP tank), flood and lahar standing, and school assignment for each address.",
    },
    communityOrgs: [
      {
        name: "City of Orting — Planning Department",
        url: "https://www.cityoforting.org/government/community-development-department/planning-department",
        context: "Planning, land-use review, and the 2024 Comprehensive Plan Periodic Update, adopted December 11, 2024.",
      },
      {
        name: "City of Orting — Main City Park",
        url: "https://www.cityoforting.org/recreation-events/orting-parks",
        context: "A community park in the downtown area at 101 and 102 Train St SW, with Foothills Trail access off the main street through town.",
      },
      {
        name: "Pierce County Parks — Foothills Trail (McMillin to Orting)",
        url: "https://www.piercecountywa.gov/2340/McMillin-to-Orting",
        context: "A 2.3-mile paved trail section, mostly beside SR-162, with the Orting trailhead in Orting City Park.",
      },
      {
        name: "Orting School District — District and School Directory",
        url: "https://www.ortingschools.org/district/district-and-school-directory",
        context: "Official campus addresses, including Orting Elementary School at 316 Washington Ave — confirm every school assignment by address.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, year built, assessed value, and property-tax records for Downtown Orting addresses.",
      },
    ],
    thoroughfares: [
      "Washington Ave",
      "Bridge St S",
      "Train St SW",
      "SR-162",
    ],
    landmarks: [
      "Main City Park",
      "Foothills Trail (Orting trailhead)",
      "Orting City Hall",
      "Orting Elementary School",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Downtown Orting via SR-410 to SR-162 south through Sumner and McMillin, then into town on Washington Avenue toward Bridge Street South and Train Street SW at Main City Park. Valley traffic on SR-162 and trail or event parking around the park change showing logistics, so we schedule each address around its approach.",
    adjacent: [
      {
        name: "Orting (City)",
        citySlug: "orting",
        blurb: "The valley city that hosts Downtown Orting — a helpful citywide view before you zoom into Washington Avenue and Train Street.",
      },
      {
        name: "Alderton",
        citySlug: "puyallup",
        neighborhoodSlug: "alderton",
        blurb: "The valley community to the north on SR-162, for buyers comparing downtown lots with Alderton and river-road parcels.",
      },
      {
        name: "Sumner",
        citySlug: "sumner",
        blurb: "The valley city farther north, with Main Street and Sounder access, a common cross-shop off SR-162.",
      },
      {
        name: "Bonney Lake",
        citySlug: "bonney-lake",
        blurb: "The plateau city to the west, for buyers comparing Downtown Orting living with Bonney Lake neighborhoods.",
      },
      {
        name: "Graham",
        citySlug: "graham",
        blurb: "The unincorporated area to the west and south, for buyers comparing in-town Orting lots with Graham acreage.",
      },
    ],
    reviews: [],
  },

  {
    slug: "roy-town-center",
    citySlug: "roy",
    name: "Roy Town Center",
    // ZIP 98580 is the City of Roy's ZIP, not Roy Town Center-only. Listings
    // on this page therefore reflect the wider Roy feed; confirm the
    // address, city limits, water source, and septic status on the parcel.
    zipCodes: ["98580"],
    // Geo anchor: "Roy City Hall" place node, OpenStreetMap Nominatim
    // (216 McNaught Road South). The adopted plan lists city hall among
    // the public uses in the Roy Town Center. Not a boundary.
    geo: { lat: 47.0030235, lng: -122.5431545 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/680fe409428a57e5320586a0_1.jpg",
    heroEyebrow: "Roy · Roy Town Center",
    introCopy:
      "Roy Town Center is the historic core of Roy, centered on SR-507 (McNaught Street South and Water Street South) — City Hall, the fire station, and Roy City Park on Muck Creek, where street-level comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "Varies by street — confirm year built with the Pierce County Assessor-Treasurer",
      architecturalStyles: ["Single-family and small commercial (era and style vary by address)"],
      typicalLotSize: "Varies by street — confirm with the Pierce County Assessor-Treasurer",
      notes:
        "This page covers the Roy Town Center, the historic core designated a Center of Local Importance in the City of Roy's 2024 Comprehensive Plan. ZIP 98580 covers the whole city, not the Town Center alone. Confirm city limits, the water source, septic records, and school assignment for each address.",
    },
    communityOrgs: [
      {
        name: "City of Roy — 2024 Comprehensive Plan (adopted)",
        url: "https://cityofroywa.us/wp-content/uploads/2025/08/2024-12-09RoyComprehensivePlanAdopted.pdf",
        context: "Plan adopted December 9, 2024, designating the Roy town center — the historic core — a Center of Local Importance centered on SR-507.",
      },
      {
        name: "City of Roy — History",
        url: "https://cityofroywa.us/history/",
        context: "Founded in 1884 and incorporated in 1908. City Hall is at 216 McNaught Road South, Roy, WA 98580.",
      },
      {
        name: "South Pierce Fire & Rescue",
        url: "https://www.southpiercefire.org/",
        context: "Fire District 17 serves Roy from its station at 302 McNaught Street.",
      },
      {
        name: "Roy Pioneer Rodeo",
        url: "https://www.roypioneerrodeo.com/",
        context: "Association grounds of 15.5 acres at 8710 Higgins Greig Road, outside city limits but in Roy's urban growth area.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, year built, assessed value, and property-tax records for Roy Town Center addresses.",
      },
    ],
    thoroughfares: [
      "SR-507",
      "McNaught Street South",
      "Water Street South",
      "Warren Street",
    ],
    landmarks: [
      "Roy City Hall",
      "Roy City Park",
      "South Pierce Fire & Rescue station",
      "Historic water tower",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Roy Town Center via SR-410 and SR-512 or I-5 south, then SR-507 through the town center on McNaught Street South and Water Street South toward City Hall. JBLM commute traffic on SR-507, the lack of signalized intersections in town, and event traffic around the rodeo grounds change showing logistics, so we schedule each address around its approach.",
    adjacent: [
      {
        name: "Roy (City)",
        citySlug: "roy",
        blurb: "The small south Pierce County city that hosts Roy Town Center — a helpful citywide view before you zoom into the historic core.",
      },
      {
        name: "Spanaway",
        citySlug: "spanaway",
        blurb: "The unincorporated community to the north, for buyers comparing Roy Town Center lots with Spanaway and Spanaway Lake streets.",
      },
      {
        name: "Graham",
        citySlug: "graham",
        blurb: "The larger unincorporated area to the east, for buyers comparing in-town Roy lots with Graham acreage.",
      },
    ],
    reviews: [],
  },

  {
    slug: "edgewood-town-center",
    citySlug: "edgewood",
    name: "Edgewood Town Center",
    // Edgewood uses both 98371 and 98372 (OpenStreetMap lists Edgewood
    // City Hall in 98372 and the Nyholm Windmill in 98371). Both ZIPs cover
    // streets outside Town Center, so listings reflect the wider Edgewood
    // feed; confirm the parcel is inside the Town Center zone.
    zipCodes: ["98371", "98372"],
    // Geo anchor: "Edgewood City Hall" place node, OpenStreetMap Nominatim
    // (mapped as 2224 104th Avenue East; the city's current address is
    // 10440 Dom Calata Way E). The 2024 plan places City Hall and the Civic
    // Campus at the epicenter of Town Center. Not a boundary.
    geo: { lat: 47.236932, lng: -122.2919208 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67e16372192203004a84a865_We%20Help%20You%20Sell%20Your%20Home%20-%20Pierce%20County.jpg",
    heroEyebrow: "Edgewood · Edgewood Town Center",
    introCopy:
      "Edgewood Town Center is the city's designated mixed-use center around Meridian Avenue E (SR-161) and 24th Street E — City Hall and the Civic Campus, the Nyholm Windmill, and newer apartments beside older shops, where street-level comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "Varies by street — confirm year built with the Pierce County Assessor-Treasurer",
      architecturalStyles: ["Low-rise multi-family and townhomes, single-family homes, and single-story commercial (era and style vary by address)"],
      typicalLotSize: "Varies by street — confirm with the Pierce County Assessor-Treasurer",
      notes:
        "This page covers Edgewood Town Center, the designated mixed-use zone the City of Edgewood's 2024 Comprehensive Plan describes around Meridian Avenue and 24th Street East. ZIPs 98371 and 98372 cover more than Town Center, so listings show Edgewood-wide inventory. Confirm Town Center zoning, HOA documents for condos, sewer or septic, the water provider, and school assignment (Puyallup School District or Fife Public Schools) for each address.",
    },
    communityOrgs: [
      {
        name: "City of Edgewood — 2024 Comprehensive Plan",
        url: "https://www.edgewoodwa.gov/DocumentCenter/View/3206",
        context: "Adopted by Ordinance 24-0669 on December 10, 2024. Town Center is a designated mixed-use zone of about 112 acres around Meridian Avenue and 24th Street East, the \"Heart of Edgewood.\"",
      },
      {
        name: "Edgewood City Hall",
        url: "https://www.edgewoodwa.gov/142/Contact",
        context: "10440 Dom Calata Way E, Edgewood, WA 98372. The plan places City Hall and the Civic Campus at the epicenter of Town Center.",
      },
      {
        name: "City of Edgewood — Edgewood Community Park",
        url: "https://www.edgewoodwa.gov/327/Edgewood-Community-Park",
        context: "Northeast corner of 36th Street East and Meridian Avenue East (SR-161); formally opened in March 2022.",
      },
      {
        name: "City of Edgewood — Building Permits",
        url: "https://www.edgewoodwa.gov/160/Building-Permits",
        context: "Building permits, zoning, and critical-areas review for Town Center parcels inside the city limits.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, year built, assessed value, and property-tax records for Edgewood parcels.",
      },
    ],
    thoroughfares: [
      "Meridian Ave E (SR-161)",
      "24th St E",
      "36th St E",
      "104th Ave E",
    ],
    landmarks: [
      "Edgewood City Hall and Civic Campus",
      "Nyholm Windmill",
      "Edgewood Community Park",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Edgewood Town Center via SR-410 and SR-167, then up to the plateau and Meridian Avenue E (SR-161), or across from the valley on Meridian itself. Traffic volume on Meridian Avenue E and access to newer multi-family buildings off the corridor change showing logistics, so we schedule each address around its approach.",
    adjacent: [
      {
        name: "Edgewood (City)",
        citySlug: "edgewood",
        blurb: "Parent hub — large-lot plateau streets, equestrian acreage, and the same city permitting desk.",
      },
      {
        name: "Jovita",
        citySlug: "edgewood",
        neighborhoodSlug: "jovita",
        blurb: "Historic Edgewood pocket along Jovita Boulevard E and the Interurban Trail trailhead, north of Town Center.",
      },
      {
        name: "Milton",
        citySlug: "milton",
        blurb: "Neighboring city to the west — compact streets and I-5 access that buyers often weigh against Edgewood.",
      },
      {
        name: "Puyallup",
        citySlug: "puyallup",
        blurb: "Valley city to the south — downtown, Sounder access, and a common cross-shop off the plateau.",
      },
    ],
    reviews: [],
  },

  {
    slug: "mountain-highway-towne-center",
    citySlug: "spanaway",
    name: "Mountain Highway Towne Center",
    // ZIP 98387 is the Spanaway CDP ZIP, not Towne Center-only. Listings
    // on this page therefore reflect the wider Spanaway feed; confirm the
    // address, zoning, and utilities on the parcel.
    zipCodes: ["98387"],
    // Geo anchor: "Spanaway Transit Center" place node, OpenStreetMap
    // Nominatim (20712 Mountain Highway East). Pierce Transit places the
    // transit center along Mountain Highway/SR-7 between 204th St. E and
    // 208th St. E, inside the Spanaway CDP (Census TIGERweb). Not a boundary.
    geo: { lat: 47.0693098, lng: -122.4165616 },
    heroImage: "/blog/aerial-pierce-county-suburb-mount-rainier.webp",
    heroEyebrow: "Spanaway · Mountain Highway Towne Center",
    introCopy:
      "Mountain Highway Towne Center is the designated Towne Center around the commercial center on Mountain Highway (SR-7) near 204th Street East in Spanaway — the Spanaway Transit Center, county zoning, and nearby residential streets, where street-level comps beat any area-wide average.",
    characteristics: {
      medianHomeYear: "Varies by street — confirm year built with the Pierce County Assessor-Treasurer",
      architecturalStyles: ["Single-family homes and commercial uses (era and style vary by address)"],
      typicalLotSize: "Varies by street — confirm with the Pierce County Assessor-Treasurer",
      notes:
        "This page covers the Mountain Highway Towne Center, the designated Towne Center that Pierce County's Parkland-Spanaway-Midland Communities Plan locates around the commercial center on Mountain Highway around 204th Street East. ZIP 98387 covers the wider Spanaway census-designated place, not the Towne Center alone. Confirm county zoning, the water purveyor, sewer or septic status, and school assignment for each address.",
    },
    communityOrgs: [
      {
        name: "Pierce County — Parkland-Spanaway-Midland Communities Plan",
        url: "https://www.piercecountywa.gov/DocumentCenter/View/38490/ADOPTED-Parkland-Spanaway-Midland-Communities-Plan",
        context: "Locates the Mountain Highway Towne Center around the existing commercial center on Mountain Highway around 204th Street East, and designates Towne Centers as Centers of Local Importance.",
      },
      {
        name: "Pierce Transit — Spanaway Transit Center",
        url: "https://piercetransit.org/transit-news/pierce-transit-to-open-spanaway-transit-center-implement-service-change-aug-31/",
        context: "Opened August 31, 2025, along the Mountain Highway/SR-7 between 204th St. E and 208th St. E.",
      },
      {
        name: "Pierce County Development Center",
        url: "https://www.piercecountywa.gov/applyforapermit",
        context: "Zoning, building permits, and site development for unincorporated Spanaway parcels.",
      },
      {
        name: "Bethel School District",
        url: "https://bethelsd.org/",
        context: "Headquartered at 516 176th Street East in Spanaway — confirm every school assignment by address.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, year built, assessed value, and property-tax records for unincorporated Pierce County, including Spanaway addresses.",
      },
    ],
    thoroughfares: [
      "Mountain Highway (SR-7)",
      "204th St E",
      "8th Ave E",
      "208th St E",
    ],
    landmarks: [
      "Spanaway Transit Center",
      "Mountain Highway commercial center",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Mountain Highway Towne Center via SR-410 and SR-161 or SR-167 to SR-512, then south on Pacific Avenue and Mountain Highway (SR-7) toward 204th Street East. Traffic on SR-7, turning movements at 204th Street East and 8th Avenue East, and bus activity around the Spanaway Transit Center change showing logistics, so we schedule each address around its approach.",
    adjacent: [
      {
        name: "Spanaway (Community)",
        citySlug: "spanaway",
        blurb: "The unincorporated community that hosts the Mountain Highway Towne Center — a helpful area-wide view before you zoom into streets near 204th Street East.",
      },
      {
        name: "Spanaway Lake",
        citySlug: "spanaway",
        neighborhoodSlug: "spanaway-lake",
        blurb: "The lake area to the north, with Spanaway Park and Sprinker Recreation Center, for buyers comparing Towne Center streets with lake-area homes.",
      },
      {
        name: "Roy",
        citySlug: "roy",
        blurb: "The small south Pierce County city to the southwest on SR-507, for buyers comparing Spanaway streets with Roy's historic core.",
      },
      {
        name: "Graham",
        citySlug: "graham",
        blurb: "The larger unincorporated area to the east and south, for buyers comparing Towne Center streets with Graham acreage and plateau streets.",
      },
    ],
    reviews: [],
  },

  {
    slug: "sprinker-towne-center",
    citySlug: "spanaway",
    name: "Sprinker Towne Center",
    // ZIP 98387 is the Spanaway CDP ZIP, not Towne Center-only. Listings
    // on this page therefore reflect the wider Spanaway feed; confirm the
    // address, zoning, and utilities on the parcel.
    zipCodes: ["98387"],
    // Geo anchor: "Sprinker Recreation Center" way, OpenStreetMap Nominatim.
    // Pierce County's plan names Sprinker Recreation Center among the major
    // nearby amenities of the Sprinker Towne Center. Not a boundary.
    geo: { lat: 47.1241319, lng: -122.4401034 },
    heroImage: "/blog/aerial-pierce-county-suburb-mount-rainier.webp",
    heroEyebrow: "Spanaway · Sprinker Towne Center",
    introCopy:
      "Sprinker Towne Center is the designated Towne Center in Spanaway around Military Road South and 152nd Street East — near Sprinker Recreation Center, Spanaway Park, Lake Spanaway Golf Course, and Marymount, where street-level comps beat any area-wide average.",
    characteristics: {
      medianHomeYear: "Varies by street — confirm year built with the Pierce County Assessor-Treasurer",
      architecturalStyles: ["Single-family homes and commercial uses (era and style vary by address)"],
      typicalLotSize: "Varies by street — confirm with the Pierce County Assessor-Treasurer",
      notes:
        "This page covers the Sprinker Towne Center, the designated Towne Center that Pierce County's Parkland-Spanaway-Midland Communities Plan places along SR-7 around Military Road South/152nd Street East and lists under Spanaway in its commercial revitalization priorities. ZIP 98387 is used for the Spanaway feed, not the Towne Center alone. Confirm county zoning, the water purveyor, sewer or septic status, and school assignment for each address.",
    },
    communityOrgs: [
      {
        name: "Pierce County — Parkland-Spanaway-Midland Communities Plan",
        url: "https://www.piercecountywa.gov/DocumentCenter/View/38490/ADOPTED-Parkland-Spanaway-Midland-Communities-Plan",
        context: "Lists three Towne Centers along SR-7, around Garfield Street South, Military Road South/152nd Street East, and 204th Street East, and lists Sprinker TCTR under Spanaway for commercial revitalization.",
      },
      {
        name: "Pierce County Parks — Sprinker Recreation Center",
        url: "https://www.piercecountywa.gov/1310/Sprinker-Recreation-Center",
        context: "County recreation center at 521 Military Road S., named by the plan among the major nearby amenities of the Sprinker Towne Center.",
      },
      {
        name: "Pierce County Development Center",
        url: "https://www.piercecountywa.gov/applyforapermit",
        context: "Zoning, building permits, and site development for unincorporated Spanaway parcels.",
      },
      {
        name: "Bethel School District",
        url: "https://bethelsd.org/",
        context: "Headquartered at 516 176th Street East in Spanaway — confirm every school assignment by address.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, year built, assessed value, and property-tax records for unincorporated Pierce County, including Spanaway addresses.",
      },
    ],
    thoroughfares: [
      "Pacific Avenue (SR-7)",
      "Military Road South",
      "152nd Street East",
    ],
    landmarks: [
      "Sprinker Recreation Center",
      "Spanaway Park",
      "Lake Spanaway Golf Course",
      "LeMay Collections at Marymount",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Sprinker Towne Center via SR-410 and SR-161 or SR-167 to SR-512, then south on Pacific Avenue (SR-7) toward Military Road South and 152nd Street East. Traffic on Pacific Avenue, turning movements at Military Road South and 152nd Street East, and event traffic around Sprinker Recreation Center and Spanaway Park change showing logistics, so we schedule each address around its approach.",
    adjacent: [
      {
        name: "Spanaway (Community)",
        citySlug: "spanaway",
        blurb: "The unincorporated community that hosts the Sprinker Towne Center — a helpful area-wide view before you zoom into streets near Military Road South and 152nd Street East.",
      },
      {
        name: "Spanaway Lake",
        citySlug: "spanaway",
        neighborhoodSlug: "spanaway-lake",
        blurb: "The lake area nearby, with Spanaway Park and Sprinker Recreation Center, for buyers comparing Towne Center streets with lake-area homes.",
      },
      {
        name: "Mountain Highway Towne Center",
        citySlug: "spanaway",
        neighborhoodSlug: "mountain-highway-towne-center",
        blurb: "The designated Towne Center farther south on Mountain Highway (SR-7) near 204th Street East, for buyers comparing Spanaway's two Towne Centers.",
      },
      {
        name: "Graham",
        citySlug: "graham",
        blurb: "The larger unincorporated area to the east and south, for buyers comparing Towne Center streets with Graham acreage and plateau streets.",
      },
    ],
    reviews: [],
  },
  {
    slug: "elk-plain",
    citySlug: "graham",
    name: "Elk Plain",
    // Elk Plain addresses commonly use Spanaway, WA 98387 mail (Elk Plain
    // School of Choice, 22015 22nd Avenue East, Spanaway, WA 98387, per the
    // Bethel School District). Listings are fetched by the Graham city feed,
    // so the listings block shows Graham-wide inventory with the scope note
    // when no 98387 listing is in that feed.
    zipCodes: ["98387"],
    // Geo anchor: Elk Plain CDP centroid point, OpenStreetMap Nominatim
    // (census boundary). Also inside the Census Elk Plain CDP per TIGERweb.
    // Not a boundary.
    geo: { lat: 47.0378395, lng: -122.3640304 },
    heroImage:
      "https://cdn.prod.website-files.com/67d9e1a205bd4e3c72c4cae0/680fe8304415e6b356d95497_1.jpg",
    heroEyebrow: "Graham · Elk Plain",
    introCopy:
      "Elk Plain is one of the small, distinct communities in Pierce County's Graham Community Plan area, along Mountain Highway (SR-7) near 224th Street East — the Elk Plain Mixed Use District, the historic Elk Plain School, and Bethel School District pathways.",
    characteristics: {
      medianHomeYear: "Varies by parcel — confirm with the Pierce County Assessor-Treasurer",
      architecturalStyles: ["Single-family homes and rural lots (era and style vary by parcel)"],
      typicalLotSize: "Varies by parcel — confirm with the Pierce County Assessor-Treasurer",
      notes:
        "This page covers Elk Plain, one of the communities Pierce County's Graham Community Plan names within the plan area. Elk Plain is unincorporated, so zoning, permits, and site development run through Pierce County Planning & Public Works. The plan places the Elk Plain Mixed Use District and Employment Center at SR-7 and 224th Street E. Confirm sewer or septic, the water source, and school assignment for each address. Mailing addresses commonly use Spanaway, WA 98387, and listings shown are the Graham feed rather than Elk Plain-only inventory.",
    },
    communityOrgs: [
      {
        name: "Pierce County — Graham Community Plan",
        url: "https://www.piercecountywa.gov/939/Graham",
        context: "County community plan, adopted in 2006, that covers Graham, Elk Plain, Kapowsin, Thrift, and Rocky Ridge.",
      },
      {
        name: "Pierce County Register of Historic Places",
        url: "https://www.piercecountywa.gov/DocumentCenter/View/4089/Pierce-County-Register-of-Historic-Places?bidId=",
        context: "Lists Elk Plain School at 22015 22nd Ave East, Spanaway, designated September 9, 1986 under Ordinance 86-84.",
      },
      {
        name: "Elk Plain School of Choice — Bethel School District",
        url: "https://epsoc.bethelsd.org/welcome/welcome",
        context: "Public K-8 school of choice at 22015 22nd Avenue East, Spanaway — confirm every school assignment by address with the district's maps.",
      },
      {
        name: "Pierce County Planning & Public Works",
        url: "https://www.piercecountywa.gov/91/Planning-Public-Works",
        context: "Permits, site development, and zoning for unincorporated Elk Plain parcels.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, assessed value, and property-tax records for Elk Plain parcels.",
      },
    ],
    thoroughfares: [
      "Mountain Hwy E (SR-7)",
      "224th St E",
      "22nd Ave E",
      "Meridian Ave E (SR-161)",
    ],
    landmarks: [
      "Elk Plain School (Pierce County Register of Historic Places)",
      "Elk Plain School of Choice",
      "Elk Plain Mixed Use District",
      "Elk Plain Employment Center",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Elk Plain via SR-167 and SR-512, then south on Mountain Highway (SR-7) toward 224th Street E, or from Meridian (SR-161) west on 224th Street E. Traffic on SR-7 and turning movements near 224th Street E change showing and photography logistics, so we plan each address around its approach and daylight.",
    adjacent: [
      {
        name: "Graham (Area)",
        citySlug: "graham",
        blurb: "Parent hub — acreage, wells and septic, and unincorporated Pierce County permitting across the wider Graham plan area.",
      },
      {
        name: "Spanaway",
        citySlug: "spanaway",
        blurb: "Unincorporated community to the north along SR-7, with Spanaway Lake and the Mountain Highway Towne Center.",
      },
      {
        name: "Kapowsin",
        citySlug: "graham",
        neighborhoodSlug: "kapowsin",
        blurb: "Small rural community beside Lake Kapowsin in the same Graham Community Plan area.",
      },
      {
        name: "Frederickson",
        citySlug: "graham",
        neighborhoodSlug: "frederickson",
        blurb: "Unincorporated urban-growth-area community to the north with its own county plan, near Canyon Road E and 176th Street E.",
      },
      {
        name: "The Country",
        citySlug: "graham",
        neighborhoodSlug: "the-country",
        blurb: "Graham's covenant community of mostly 1+ acre lots east of Meridian — HOA and CC&R rules instead of open rural parcels.",
      },
    ],
    reviews: [],
  },
  {
    slug: "downtown-bonney-lake",
    citySlug: "bonney-lake",
    name: "Downtown Bonney Lake",
    // ZIP 98391 covers all of Bonney Lake and surrounding plateau areas, not
    // Downtown Bonney Lake alone. Listings on this page therefore reflect the
    // wider Bonney Lake feed; confirm the address, zoning, and utilities.
    zipCodes: ["98391"],
    // Geo anchor: "Bonney Lake City Hall" (Justice & Municipal Center, 9002
    // Main Street East), OpenStreetMap Nominatim. Inside Bonney Lake city per
    // Census TIGERweb. Not a boundary.
    geo: { lat: 47.1757054, lng: -122.1836602 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67e16372192203004a84a865_We%20Help%20You%20Sell%20Your%20Home%20-%20Pierce%20County.jpg",
    heroEyebrow: "Bonney Lake · Downtown Bonney Lake",
    introCopy:
      "Downtown Bonney Lake is the city's designated civic and mixed-use center along SR-410 — the Justice & Municipal Center, Bonney Lake Library, and Sound Transit Park-and-Ride, where street-level comps beat any citywide average.",
    characteristics: {
      medianHomeYear: "Varies by street — confirm year built with the Pierce County Assessor-Treasurer",
      architecturalStyles: ["Single-family, multifamily, and mixed-use (era and style vary by address)"],
      typicalLotSize: "Varies by street — confirm with the Pierce County Assessor-Treasurer",
      notes:
        "This page covers Downtown Bonney Lake inside city limits. ZIP 98391 covers all of Bonney Lake, not Downtown alone, and listings shown are the Bonney Lake feed rather than Downtown-only inventory. The Centers Plan shows Downtown mixing Downtown Core (DC), Downtown Mixed (DM), Commercial (C2), Public Facility (PF), and High Density Residential (R3) zones, so confirm zoning, municipal utilities or septic status, and school assignment for each address.",
    },
    communityOrgs: [
      {
        name: "City of Bonney Lake — Centers Plan (Chapter 3: Downtown)",
        url: "https://cdnsm5-hosted.civiclive.com/UserFiles/Servers/Server_15292413/File/Planning/Comprehensive%20Plan/BonneyLake_CentersPlan_FINAL_20171218%20-%20Reduced%20File%20Size.pdf",
        context: "Describes Downtown as the civic, cultural, and social heart of Bonney Lake, with mixed-use core policies, civic campus goals, and Fennel Creek Trail links.",
      },
      {
        name: "City of Bonney Lake — Envision Bonney Lake Comprehensive Plan",
        url: "https://www.bonneylake.gov/285/Comprehensive-Plan",
        context: "City comprehensive plan page covering the 2025 update and long-range land-use policies.",
      },
      {
        name: "Sound Transit — Bonney Lake Park-and-Ride & Route 596",
        url: "https://www.soundtransit.org/ride-with-us/routes-schedules/596",
        context: "356-space park-and-ride at 184th Ave E & SR 410 served by ST Express Route 596 to Sumner Sounder Station.",
      },
      {
        name: "Bonney Lake Pierce County Library",
        url: "https://mypcls.org/visit-the-library/locations-hours/",
        context: "Pierce County Library System branch at 18501 90th St. E., Bonney Lake, WA 98391.",
      },
      {
        name: "City of Bonney Lake — Permit Center",
        url: "https://www.bonneylake.gov/260/Permit-Center",
        context: "Building permits, zoning confirmation, and land-use review for Downtown Bonney Lake addresses.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, year built, assessed value, and property-tax records for Bonney Lake parcels.",
      },
    ],
    thoroughfares: [
      "SR-410",
      "Main St E",
      "184th Ave E",
      "186th Ave E",
      "88th St E",
      "90th St E",
    ],
    landmarks: [
      "Bonney Lake Justice & Municipal Center",
      "Bonney Lake Pierce County Library",
      "Bonney Lake Park-and-Ride (Route 596)",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach Downtown Bonney Lake in minutes via SR-410 and Main Street E or 184th Avenue E. Peak-hour SR-410 traffic and commuter activity around the Park-and-Ride and civic campus change showing logistics, so we plan each address around its street approach.",
    adjacent: [
      {
        name: "Bonney Lake (City)",
        citySlug: "bonney-lake",
        blurb: "The plateau city that hosts Downtown Bonney Lake — a helpful citywide view before zooming into the SR-410 civic core.",
      },
      {
        name: "Sky Island",
        citySlug: "bonney-lake",
        neighborhoodSlug: "sky-island",
        blurb: "Established plateau HOA neighborhood with valley and Mount Rainier views just south of Downtown.",
      },
      {
        name: "Tehaleh",
        citySlug: "bonney-lake",
        neighborhoodSlug: "tehaleh",
        blurb: "Bonney Lake's master-planned community with newer construction, trails, and HOA design standards.",
      },
      {
        name: "Lake Tapps",
        citySlug: "lake-tapps",
        blurb: "Reservoir-side living and Allan Yorke Park a short drive north from the SR-410 corridor.",
      },
      {
        name: "Sumner",
        citySlug: "sumner",
        blurb: "Valley town down SR-410 with historic Main Street and the Sounder rail station served by Route 596.",
      },
    ],
    reviews: [],
  },
  {
    slug: "lake-tapps-center",
    citySlug: "bonney-lake",
    name: "Lake Tapps Center",
    // ZIP 98391 covers all of Bonney Lake and surrounding plateau areas, not
    // the Lake Tapps Center alone. Listings on this page therefore reflect the
    // wider Bonney Lake feed; confirm the address, zoning, and shoreline status.
    zipCodes: ["98391"],
    // Geo anchor: "Allan Yorke Park", OpenStreetMap Nominatim
    // (47.1890547, -122.1652109). Census geocoder places the point in Bonney
    // Lake city; TIGERweb places it in ZCTA 98391. Not a boundary.
    geo: { lat: 47.1890547, lng: -122.1652109 },
    heroImage:
      "https://cdn.prod.website-files.com/67ad0482477bce360af7c269/67e16372192203004a84a865_We%20Help%20You%20Sell%20Your%20Home%20-%20Pierce%20County.jpg",
    heroEyebrow: "Bonney Lake · Lake Tapps Center",
    introCopy:
      "Lake Tapps Center is Bonney Lake's designated waterfront center around Allan Yorke Park, the Senior Center, and West Tapps Highway East, set amidst a residential neighborhood at the south end of Lake Tapps.",
    characteristics: {
      medianHomeYear: "Varies by street — confirm year built with the Pierce County Assessor-Treasurer",
      architecturalStyles: ["Single-family and medium-density residential, with some high-density residential zoning (era and style vary by address)"],
      typicalLotSize: "Varies by street — confirm with the Pierce County Assessor-Treasurer",
      notes:
        "This page covers the Lake Tapps Center designated in Bonney Lake's Centers Plan. ZIP 98391 covers all of Bonney Lake, not this center alone, and listings shown are the Bonney Lake feed. The Centers Plan's zoning summary puts 41% of the land in medium density residential, 20% in single-family residential, 9% in high density residential, and 30% in public facilities, so confirm zoning, shoreline or dock rules, and school assignment for each address.",
    },
    communityOrgs: [
      {
        name: "City of Bonney Lake — Centers Plan (Chapter 2: Lake Tapps)",
        url: "https://cdnsm5-hosted.civiclive.com/UserFiles/Servers/Server_15292413/File/Planning/Comprehensive%20Plan/BonneyLake_CentersPlan_FINAL_20171218%20-%20Reduced%20File%20Size.pdf",
        context: "Describes the Lake Tapps Center as defined by connections to recreational amenities, including Lake Tapps, Allan Yorke Park, and the Senior Center, set amidst a residential neighborhood.",
      },
      {
        name: "City of Bonney Lake — Parks & Trails",
        url: "https://www.bonneylake.gov/293/Parks-Trails",
        context: "Describes Allan Yorke Park as a 45-acre parcel at the intersection of Bonney Lake Boulevard and West Tapps Highway at the south end of Lake Tapps.",
      },
      {
        name: "Bonney Lake Senior Center",
        url: "https://www.bonneylake.gov/178/Senior-Center",
        context: "City senior center described as nestled between Lake Tapps and Lake Debra Jane.",
      },
      {
        name: "City of Bonney Lake — Permit Center",
        url: "https://www.bonneylake.gov/260/Permit-Center",
        context: "Building permits, zoning confirmation, and land-use review for Bonney Lake addresses.",
      },
      {
        name: "Pierce County Assessor-Treasurer",
        url: "https://www.piercecountywa.gov/91/Assessor---Treasurer",
        context: "Parcel data, year built, assessed value, and property-tax records for Bonney Lake parcels.",
      },
    ],
    thoroughfares: [
      "West Tapps Highway E",
      "Bonney Lake Blvd E",
    ],
    landmarks: [
      "Allan Yorke Park",
      "Bonney Lake Senior Center",
      "Lake Tapps",
    ],
    dispatchCopy:
      "From our Lake Tapps base we reach the Lake Tapps Center by West Tapps Highway East and Bonney Lake Boulevard. Summer events and park traffic at Allan Yorke Park change showing logistics, so we plan each address around its street approach.",
    adjacent: [
      {
        name: "Bonney Lake (City)",
        citySlug: "bonney-lake",
        blurb: "The plateau city that designated the Lake Tapps Center — a helpful citywide view before zooming into the south shore of Lake Tapps.",
      },
      {
        name: "Downtown Bonney Lake",
        citySlug: "bonney-lake",
        neighborhoodSlug: "downtown-bonney-lake",
        blurb: "Bonney Lake's civic and mixed-use center along SR-410, linked in city plans toward the Fennel Creek Trail.",
      },
      {
        name: "Quiet Water",
        citySlug: "bonney-lake",
        neighborhoodSlug: "quiet-water",
        blurb: "Established HOA pocket east of 214th Avenue E near Lake Tapps in ZIP 98391.",
      },
      {
        name: "Sky Island",
        citySlug: "bonney-lake",
        neighborhoodSlug: "sky-island",
        blurb: "Established hillside residential pocket above the Sumner Valley in ZIP 98391.",
      },
      {
        name: "Lake Tapps",
        citySlug: "lake-tapps",
        blurb: "The wider Lake Tapps shoreline community, including islands and waterfront neighborhoods around the reservoir.",
      },
    ],
    reviews: [],
  },
];

// Expansion corridor requested for the Seattle commute band.
// These are listing-only stubs on /service-areas (no dedicated pages yet).
export const PLANNED_SERVICE_AREAS: PlannedServiceArea[] = [
  {
    city: "Puyallup",
    stateCode: "WA",
    county: "Pierce County",
    zipCodes: ["98371", "98372", "98373", "98374", "98375"],
    neighborhoods: ["South Hill", "Downtown Puyallup"],
  },
  {
    city: "Tacoma",
    stateCode: "WA",
    county: "Pierce County",
    zipCodes: ["98402", "98405", "98406", "98407", "98409", "98422"],
    neighborhoods: ["North End", "Proctor District", "Stadium District"],
  },
  {
    city: "Federal Way",
    stateCode: "WA",
    county: "King County",
    zipCodes: ["98003", "98023"],
    neighborhoods: ["Twin Lakes", "West Campus", "Lakota"],
  },
  {
    city: "Kent",
    stateCode: "WA",
    county: "King County",
    zipCodes: ["98030", "98031", "98032", "98042"],
    neighborhoods: ["East Hill", "Downtown Kent", "Panther Lake"],
  },
  {
    city: "Seattle",
    stateCode: "WA",
    county: "King County",
    zipCodes: ["98101", "98103", "98105", "98107", "98109", "98115", "98117", "98125"],
    neighborhoods: ["Green Lake", "West Seattle"],
  },
];

// ---------------------------------------------------------------------------
// Lookup helpers (kept in this file so call sites import from one place).
// ---------------------------------------------------------------------------

export function getCityBySlug(slug: string): City | undefined {
  return CITIES.find((c) => c.slug === slug);
}

export function getNeighborhoodBySlug(
  citySlug: string,
  neighborhoodSlug: string
): Neighborhood | undefined {
  return NEIGHBORHOODS.find(
    (n) => n.citySlug === citySlug && n.slug === neighborhoodSlug
  );
}

export function getNeighborhoodsByCity(citySlug: string): Neighborhood[] {
  return NEIGHBORHOODS.filter((n) => n.citySlug === citySlug);
}

export function getAllCitySlugs(): string[] {
  return CITIES.map((c) => c.slug);
}

export function getAllNeighborhoodParams(): { city: string; neighborhood: string }[] {
  return NEIGHBORHOODS.map((n) => ({ city: n.citySlug, neighborhood: n.slug }));
}

export function getCitySlugByName(name: string): string | null {
  const normalized = name.trim().toLowerCase();
  if (!normalized) return null;
  const city = CITIES.find((c) => c.name.toLowerCase() === normalized);
  return city?.slug ?? null;
}
