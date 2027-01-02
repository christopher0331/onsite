import { CITIES, NEIGHBORHOODS } from "./data";
import type { City, Neighborhood } from "./types";

/**
 * Unique SERP descriptions for city hubs and neighborhood spokes.
 * Google typically shows ~150–160 characters. Never mention "active
 * projects" or a generic brokerage / zip-code pitch.
 *
 * Adding a city or neighborhood without an entry here fails the build.
 */
export const SERVICE_AREA_META_UPDATED_AT = "2027-01-02";

const HUB_META: Record<string, string> = {
  auburn:
    "Auburn homes for sale across Sounder downtown, West Hill, and Lea Hill. Green and White River floodplain checks, Auburn School District, live NWMLS listings.",
  "lake-tapps":
    "Lake Tapps waterfront and island homes — docks, reservoir drawdown, Tapps Island and Driftwood Point. Dieringer and Sumner-Bonney Lake schools, live listings.",
  puyallup:
    "Puyallup homes for sale from historic downtown to South Hill. Street-by-street pricing, Puyallup School District, and live NWMLS listings across 98371–98375.",
  "bonney-lake":
    "Bonney Lake plateau homes — Tehaleh, Sky Island, Panorama West, Panorama Heights, Quiet Water, and Lake Tapps. Local comps, live NWMLS listings.",
  sumner:
    "Sumner homes near Sounder, Main Street, Bridge Hill and East Valley Edge. Floodplain diligence on the White and Stuck Rivers in 98390, live NWMLS listings.",
  edgewood:
    "Edgewood large-lot and equestrian homes minutes from the valley. Lot utility, wells and septic where they apply, Puyallup and Fife schools, live listings.",
  milton:
    "Milton homes on the Pierce–King line with I-5 access. Cross-shop Fife, Edgewood, and Federal Way comps. Fife Public Schools, live NWMLS listings.",
  buckley:
    "Buckley foothills homes — downtown blocks, Elk Run, Elk Heights, and acreage with Rainier views. White River School District, live NWMLS listings.",
  graham:
    "Graham acreage and unincorporated Pierce County homes. Lot size, outbuildings, well and septic standing — parcel-first pricing, live NWMLS listings.",
  tacoma:
    "Tacoma homes by neighborhood: North End, Proctor, Stadium, and West Slope. Micro-location pricing, not a citywide average, live NWMLS listings.",
  "federal-way":
    "Federal Way homes in Twin Lakes, West Campus, and Lakota. Separate price bands and buyer pools across 98003 and 98023, live NWMLS listings.",
  kent:
    "Kent homes from East Hill and West Hill to Lake Meridian and Panther Lake. Submarket pricing, not a city average, live NWMLS listings.",
  spanaway:
    "Spanaway homes near Spanaway Lake and JBLM in 98387. Pierce County permits, water purveyor and sewer-or-septic checks, and Bethel School District pathways.",
  orting:
    "Orting homes between the Puyallup and Carbon rivers in 98360. Foothills Trail, lahar and flood planning, city utilities, Orting schools, live NWMLS listings.",
  roy:
    "Roy homes on the south Pierce County prairie in 98580. City water, on-site septic, SR-507 and the JBLM Roy Gate, and Bethel School District pathways.",
  seattle:
    "Seattle neighborhood homes — Ballard, Green Lake, West Seattle, and more. School catchments, transit, and lot quality first, never a city-wide average.",
};

const NEIGHBORHOOD_META: Record<string, string> = {
  "puyallup/south-hill":
    "South Hill Puyallup homes from 1980s ramblers to 2010s plats. Street-level comps on 98373–98375, Puyallup School District, live NWMLS listings.",
  "puyallup/downtown-puyallup":
    "Downtown Puyallup Craftsman and bungalow homes near Pioneer Park and Sounder. Historic overlay and small-lot diligence in 98371, live NWMLS listings.",
  "puyallup/clarks-creek":
    "Clark's Creek homes west of downtown Puyallup. Creek buffers, critical-area diligence, and established lots toward Summit in 98371, live NWMLS listings.",
  "puyallup/rodesco":
    "Rodesco homes on large, tree-covered lots off Shaw Road in east Puyallup. Acreage logic over subdivision averages in 98374, live NWMLS listings.",
  "puyallup/shawnee-ridge":
    "Shawnee Ridge custom homes and Rainier-view lots above the Orting Valley. HOA timing and view orientation drive value in 98374, live NWMLS listings.",
  "puyallup/gem-heights":
    "Gem Heights homes near 176th and Sunrise on South Hill. HOA plats, Gem Heights Elementary, and Emerald Ridge in 98375, live NWMLS listings.",
  "puyallup/sunrise":
    "Sunrise master-planned community on Puyallup's South Hill. Pierce County plats east of Meridian, parks, and school checks in 98374, live NWMLS listings.",
  "puyallup/summit":
    "Summit homes between Puyallup and Tacoma. Puyallup vs Franklin Pierce schools, sewer vs septic by street in 98373 and 98371, live NWMLS listings.",
  "edgewood/jovita":
    "Jovita, Edgewood homes near Jovita Blvd E and the Interurban Trail. City permits, Fife and Puyallup school checks, live NWMLS listings.",
  "edgewood/edgewood-town-center":
    "Edgewood Town Center homes on Meridian Ave E near City Hall and the civic campus. Sewer vs septic checks, live NWMLS listings.",
  "puyallup/north-puyallup":
    "North Puyallup homes on the Puyallup River's north bank across from downtown. City vs county permits and flood-map checks by parcel, live NWMLS listings.",
  "puyallup/alderton":
    "Alderton homes and acreage on SR-162 in the Puyallup River Valley. Farmland, wells and septic, flood and lahar checks, county permits, live NWMLS listings.",
  "bonney-lake/tehaleh":
    "Tehaleh homes in the 4,000-acre Bonney Lake planned community. Newer construction, trails, and HOA resale certificates in 98391, live NWMLS listings.",
  "bonney-lake/sky-island":
    "Sky Island Bonney Lake homes with Rainier and valley views in 98391. HOA design review and street-level comps, live NWMLS listings.",
  "bonney-lake/panorama-west":
    "Panorama West Bonney Lake homes off Sky Island Drive in 98391. Orting Valley views, HOA diligence, and street-level comps, live NWMLS listings.",
  "bonney-lake/panorama-heights":
    "Panorama Heights Bonney Lake homes on 176th–181st and 109th–111th in 98391. Early-2000s PUD courts, HOA diligence, live NWMLS listings.",
  "bonney-lake/quiet-water":
    "Quiet Water Bonney Lake / Lake Tapps homes east of 214th Ave E in 98391. Dieringer schools, HOA diligence, and street-level comps, live NWMLS listings.",
  "bonney-lake/prairie-ridge":
    "Prairie Ridge homes near Prairie Ridge Dr E and 215th Ave E in unincorporated 98391. HOA, county permits, Sumner-Bonney Lake schools, live NWMLS listings.",
  "bonney-lake/lake-tapps-center":
    "Lake Tapps Center homes near Allan Yorke Park, the Senior Center, and West Tapps Hwy E in Bonney Lake 98391. Zoning, shoreline checks, live listings.",
  "bonney-lake/downtown-bonney-lake":
    "Downtown Bonney Lake homes near Main St E, the Library, and Sound Transit Park-and-Ride in 98391. City permits, Route 596 access, live listings.",
  "sumner/bridge-hill":
    "Bridge Hill homes on the bluff above downtown Sumner. View lots, established trees, and Sounder access with tight inventory in 98390, live NWMLS listings.",
  "sumner/downtown-sumner":
    "Downtown Sumner homes near Main Street and Sounder in 98390. Historic design review, Craftsman streets, and floodplain diligence, live NWMLS listings.",
  "sumner/north-sumner":
    "North Sumner homes near Valley Avenue and SR-167 in 98390. Commute-oriented mid-century streets and floodplain diligence, live NWMLS listings.",
  "sumner/valley-corridor":
    "Valley Corridor Sumner homes along Valley Avenue and SR-167 in 98390. Mid-century streets, floodplain diligence, and commute comps, live NWMLS listings.",
  "sumner/east-valley-edge":
    "East Valley Edge Sumner homes near Sumner-Tapps Highway and SR-410 in 98390. Larger-lot edges, wetland diligence, and Rainier-view comps, live NWMLS listings.",
  "buckley/elk-run":
    "Elk Run Buckley homes at Chinook Meadows along 229th Ave E in 98321. Soundbuilt construction, HOA diligence, and White River schools, live NWMLS listings.",
  "buckley/elk-heights":
    "Elk Heights Buckley homes on the hilltop near Pioneer Way and Lund St in 98321. HOA/ACC diligence, Rainier views, White River schools, live NWMLS listings.",
  "graham/the-country":
    "The Country Graham homes on 1+ acre lots near Country Drive E in 98338. HOA and CC&R diligence, septic records, and Bethel schools, live NWMLS listings.",
  "graham/kapowsin":
    "Kapowsin homes near Lake Kapowsin and Kapowsin Elementary in unincorporated Graham. Well, septic, and shoreline diligence, live NWMLS listings.",
  "graham/frederickson":
    "Frederickson homes near Canyon Road E and Cross Park in unincorporated Pierce County. Bethel schools, sewer vs. septic checks, live NWMLS listings.",
  "graham/elk-plain":
    "Elk Plain homes along Mountain Highway (SR-7) near 224th St E in the Graham plan area. Historic Elk Plain School, county permits, Bethel schools, live listings.",
  "seattle/ballard":
    "Ballard Seattle homes near Market Street, the Locks, and Golden Gardens in 98107–98117. Street-level comps, Seattle Public Schools, live NWMLS listings.",
  "tacoma/north-end":
    "Tacoma North End homes near Point Defiance, Ruston Way, and Proctor. Historic and mid-century stock in 98403, 98406, and 98407, live NWMLS listings.",
  "tacoma/hilltop":
    "Hilltop Tacoma homes along M.L.K. Jr. Way in 98405. T Line streetcar access, Victorian and Craftsman stock, and landmark diligence, live NWMLS listings.",
  "tacoma/mckinley":
    "Explore McKinley in Tacoma: wooded park paths, property due diligence, and neighborhood-level home buying and selling guidance from OnSite.",
  "tacoma/eastside":
    "Eastside Tacoma homes near Swan Creek Park, New Salishan, and Portland Ave in 98404. City permits, slope and HOA checks, live NWMLS listings.",
  "tacoma/fern-hill":
    "Fern Hill Tacoma homes near S 84th St, Fern Hill Park, and Park Ave in 98444. Street-level comps and school diligence, live NWMLS listings.",
  "tacoma/lincoln-district":
    "Lincoln District Tacoma homes near S 38th St, Lincoln High, and Lincoln Park in 98418 and 98408. Streetcar-era stock and zoning diligence, live NWMLS listings.",
  "tacoma/downtown-tacoma":
    "Downtown Tacoma condos near Pacific Ave, Union Station, and the T Line in 98402. Historic-district, HOA resale, and BIA checks, live NWMLS listings.",
  "tacoma/stadium-district":
    "Stadium District Tacoma homes around Stadium High and Wright Park. Period houses, downtown-edge density, and school-pathway demand in 98403, live listings.",
  "lake-tapps/tapps-island":
    "Tapps Island homes on Lake Tapps. Waterfront access, dock condition, and HOA standing priced off island comps, not a reservoir average.",
  "lake-tapps/driftwood-point":
    "Driftwood Point Lake Tapps homes. Shoreline rules, community waterfront, and launch-from-home living priced off local comps, live NWMLS listings.",
  "lake-tapps/tacoma-point":
    "Tacoma Point Lake Tapps homes with dock-friendly waterfront and plateau access. Shoreline comps near Allan Yorke Park, live NWMLS listings.",
  "lake-tapps/snag-island":
    "Snag Island Lake Tapps homes on quieter coves near Church Lake. Shoreline planning, HOA expectations, and calm-water comps, live NWMLS listings.",
  "lake-tapps/inlet-island":
    "Inlet Island homes on Lake Tapps where waterfront lifestyle and shoreline planning set the price. Island comps, not a reservoir average, live listings.",
  "lake-tapps/church-lake-waterfront":
    "Church Lake waterfront homes on Lake Tapps. Dock access, shoreline condition, and quieter-pocket comps near Snag Island, live NWMLS listings.",
  "federal-way/west-campus":
    "West Campus Federal Way homes near Celebration Park and the trail system. Greenbelt plats west of I-5 in 98003 and 98023, live NWMLS listings.",
  "federal-way/lakota":
    "Lakota Federal Way homes in 98023 near Lakota Park, Adelaide, and Dash Point. Mid-century stock and street-level comps, live NWMLS listings.",
  "federal-way/dash-point":
    "Dash Point Federal Way homes on the Sound edge in 98023. State Park access, marine-bluff diligence, and shoreline comps, live NWMLS listings.",
  "federal-way/redondo":
    "Redondo Federal Way homes on the Sound edge in 98003. Pier and boardwalk access, marine-edge diligence, and shoreline comps, live NWMLS listings.",
  "kent/downtown-kent":
    "Downtown Kent homes near Kent Station and Sounder in 98032. Floodplain diligence, compact lots, and street-level comps, live NWMLS listings.",
  "kent/east-hill":
    "East Hill Kent homes above the valley in 98030–98031. Lake Meridian access, ADU lot diligence, and street-level comps, live NWMLS listings.",
  "kent/panther-lake":
    "Panther Lake Kent homes on the west corridor near I-5 and Federal Way. Lake-adjacent comps and street-level pricing, live NWMLS listings.",
  "kent/west-hill":
    "West Hill Kent homes west of the Green River valley near I-5 and Federal Way. Established plats and street-level comps, live NWMLS listings.",
  "kent/lake-meridian":
    "Lake Meridian Kent homes near Lake Meridian Park on the East Hill bench. Shoreline comps and street-level pricing, live NWMLS listings.",
  "auburn/downtown-auburn":
    "Downtown Auburn homes near Auburn Station, Main Street, and Les Gove Park. Sounder access plus zoning, flood, and school diligence, with Auburn listings.",
  "auburn/west-hill-auburn":
    "West Hill Auburn homes near Lewis Lake Nature Park, Jornada Park, and Centennial Viewpoint. Street-level comps and school diligence, live NWMLS listings.",
  "auburn/lakeland-hills":
    "Lakeland Hills Auburn homes near Lakeland Hills Park, Evergreen Way SE, and Lake Tapps in 98092. HOA and school-district diligence, live NWMLS listings.",
  "auburn/lea-hill":
    "Lea Hill Auburn homes near Green River College in 98092. Annexation-title diligence and street-level comps, live NWMLS listings.",
  "federal-way/twin-lakes":
    "Twin Lakes Federal Way homes in 98023 near Lake Lorene, Lake Jeane, and the golf club. HOA timing and street-level comps, live NWMLS listings.",
  "tacoma/south-tacoma":
    "South Tacoma homes around South Tacoma Way and Wapato Park in 98409. Mid-century stock and street-level comps, live NWMLS listings.",
  "tacoma/west-slope":
    "West Slope Tacoma homes near Narrowmoor and Titlow in 98465–98466. Narrows view lots and street-level comps, live NWMLS listings.",
  "tacoma/proctor-district":
    "Proctor District Tacoma homes around N Proctor and N 26th in 98406–98407. Craftsman streets and street-level comps, live NWMLS listings.",
  "tacoma/northeast-tacoma":
    "Northeast Tacoma homes in ZIP 98422 near Norpoint Park and Browns Point Lighthouse Park. Street-level comps and school diligence, live NWMLS listings.",
  "spanaway/spanaway-lake":
    "Spanaway Lake homes by Spanaway Park in unincorporated 98387. County permits, Bethel schools, live NWMLS listings.",
  "spanaway/mountain-highway-towne-center":
    "Mountain Highway Towne Center homes near 204th St E and the Spanaway Transit Center in 98387. County permits, Bethel schools, live listings.",
  "spanaway/sprinker-towne-center":
    "Sprinker Towne Center homes near Military Rd S, 152nd St E, and Sprinker Recreation Center in Spanaway. County permits, Bethel schools, live listings.",
  "roy/roy-town-center":
    "Roy Town Center homes on SR-507 near City Hall and Roy City Park in 98580. City water, septic checks, live NWMLS listings.",
  "orting/downtown-orting":
    "Downtown Orting homes near Main City Park and the Foothills Trail in 98360. City permits, Orting schools, live NWMLS listings.",
};

function neighborhoodKey(citySlug: string, neighborhoodSlug: string): string {
  return `${citySlug}/${neighborhoodSlug}`;
}

function assertCoverage(): void {
  const missingHubs = CITIES.filter((city) => !HUB_META[city.slug]).map(
    (city) => city.slug
  );
  const missingSpokes = NEIGHBORHOODS.filter(
    (n) => !NEIGHBORHOOD_META[neighborhoodKey(n.citySlug, n.slug)]
  ).map((n) => neighborhoodKey(n.citySlug, n.slug));

  if (missingHubs.length || missingSpokes.length) {
    throw new Error(
      `Missing unique service-area meta descriptions: hubs=${missingHubs.join(", ") || "none"} spokes=${missingSpokes.join(", ") || "none"}`
    );
  }
}

assertCoverage();

export function hubMetaDescription(city: Pick<City, "slug">): string {
  const description = HUB_META[city.slug];
  if (!description) {
    throw new Error(`Missing unique hub meta description for ${city.slug}`);
  }
  return description;
}

export function neighborhoodMetaDescription(
  city: Pick<City, "slug">,
  neighborhood: Pick<Neighborhood, "slug">
): string {
  const key = neighborhoodKey(city.slug, neighborhood.slug);
  const description = NEIGHBORHOOD_META[key];
  if (!description) {
    throw new Error(`Missing unique neighborhood meta description for ${key}`);
  }
  return description;
}
