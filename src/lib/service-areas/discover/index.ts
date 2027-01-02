import type { ServiceAreaDiscover } from "./types";
import { lakeTappsDiscover } from "./lake-tapps";
import { bonneyLakeDiscover } from "./bonney-lake";
import { sumnerDiscover } from "./sumner";
import { puyallupDiscover } from "./puyallup";
import { edgewoodDiscover } from "./edgewood";
import { jovitaDiscover } from "./jovita";
import { edgewoodTownCenterDiscover } from "./edgewood-town-center";
import { spanawayLakeDiscover } from "./spanaway-lake";
import { mountainHighwayTowneCenterDiscover } from "./mountain-highway-towne-center";
import { sprinkerTowneCenterDiscover } from "./sprinker-towne-center";
import { royTownCenterDiscover } from "./roy-town-center";
import { downtownOrtingDiscover } from "./downtown-orting";
import { miltonDiscover } from "./milton";
import { auburnDiscover } from "./auburn";
import { buckleyDiscover } from "./buckley";
import { grahamDiscover } from "./graham";
import { tacomaDiscover } from "./tacoma";
import { federalWayDiscover } from "./federal-way";
import { kentDiscover } from "./kent";
import { seattleDiscover } from "./seattle";
import { downtownPuyallupDiscover } from "./downtown-puyallup";
import { clarksCreekDiscover } from "./clarks-creek";
import { rodescoDiscover } from "./rodesco";
import { shawneeRidgeDiscover } from "./shawnee-ridge";
import { gemHeightsDiscover } from "./gem-heights";
import { sunriseDiscover } from "./sunrise";
import { summitDiscover } from "./summit";
import { spanawayDiscover } from "./spanaway";
import { ortingDiscover } from "./orting";
import { royDiscover } from "./roy";
import { northPuyallupDiscover } from "./north-puyallup";
import { aldertonDiscover } from "./alderton";
import { southHillDiscover } from "./south-hill";
import { tehalehDiscover } from "./tehaleh";
import { prairieRidgeDiscover } from "./prairie-ridge";
import { downtownBonneyLakeDiscover } from "./downtown-bonney-lake";
import { lakeTappsCenterDiscover } from "./lake-tapps-center";
import { bridgeHillDiscover } from "./bridge-hill";
import { downtownSumnerDiscover } from "./downtown-sumner";
import { northSumnerDiscover } from "./north-sumner";
import { valleyCorridorDiscover } from "./valley-corridor";
import { eastValleyEdgeDiscover } from "./east-valley-edge";
import { elkRunDiscover } from "./elk-run";
import { elkHeightsDiscover } from "./elk-heights";
import { theCountryDiscover } from "./the-country";
import { kapowsinDiscover } from "./kapowsin";
import { fredericksonDiscover } from "./frederickson";
import { elkPlainDiscover } from "./elk-plain";
import { ballardDiscover } from "./ballard";
import { northEndDiscover } from "./north-end";
import { hilltopDiscover } from "./hilltop";
import { downtownTacomaDiscover } from "./downtown-tacoma";
import { fernHillDiscover } from "./fern-hill";
import { lincolnDistrictDiscover } from "./lincoln-district";
import { stadiumDistrictDiscover } from "./stadium-district";
import { southTacomaDiscover } from "./south-tacoma";
import { westSlopeDiscover } from "./west-slope";
import { tappsIslandDiscover } from "./tapps-island";
import { driftwoodPointDiscover } from "./driftwood-point";
import { tacomaPointDiscover } from "./tacoma-point";
import { snagIslandDiscover } from "./snag-island";
import { inletIslandDiscover } from "./inlet-island";
import { churchLakeWaterfrontDiscover } from "./church-lake-waterfront";
import { westCampusDiscover } from "./west-campus";
import { lakotaDiscover } from "./lakota";
import { dashPointDiscover } from "./dash-point";
import { downtownKentDiscover } from "./downtown-kent";
import { eastHillDiscover } from "./east-hill";
import { pantherLakeDiscover } from "./panther-lake";
import { westHillDiscover } from "./west-hill";
import { lakeMeridianDiscover } from "./lake-meridian";
import { downtownAuburnDiscover } from "./downtown-auburn";
import { westHillAuburnDiscover } from "./west-hill-auburn";
import { lakelandHillsDiscover } from "./lakeland-hills";
import { leaHillDiscover } from "./lea-hill";
import { skyIslandDiscover } from "./sky-island";
import { panoramaWestDiscover } from "./panorama-west";
import { panoramaHeightsDiscover } from "./panorama-heights";
import { quietWaterDiscover } from "./quiet-water";
import { redondoDiscover } from "./redondo";
import { twinLakesDiscover } from "./twin-lakes";
import { proctorDistrictDiscover } from "./proctor-district";
import { northeastTacomaDiscover } from "./northeast-tacoma";
import { eastsideDiscover } from "./eastside";

import { mckinleyDiscover } from "./mckinley";

const DISCOVER: Record<string, ServiceAreaDiscover> = {
  [lakeTappsDiscover.slug]: lakeTappsDiscover,
  [bonneyLakeDiscover.slug]: bonneyLakeDiscover,
  [sumnerDiscover.slug]: sumnerDiscover,
  [puyallupDiscover.slug]: puyallupDiscover,
  [edgewoodDiscover.slug]: edgewoodDiscover,
  [jovitaDiscover.slug]: jovitaDiscover,
  [edgewoodTownCenterDiscover.slug]: edgewoodTownCenterDiscover,
  [spanawayLakeDiscover.slug]: spanawayLakeDiscover,
  [mountainHighwayTowneCenterDiscover.slug]: mountainHighwayTowneCenterDiscover,
  [sprinkerTowneCenterDiscover.slug]: sprinkerTowneCenterDiscover,
  [royTownCenterDiscover.slug]: royTownCenterDiscover,
  [downtownOrtingDiscover.slug]: downtownOrtingDiscover,
  [miltonDiscover.slug]: miltonDiscover,
  [auburnDiscover.slug]: auburnDiscover,
  [buckleyDiscover.slug]: buckleyDiscover,
  [grahamDiscover.slug]: grahamDiscover,
  [tacomaDiscover.slug]: tacomaDiscover,
  [federalWayDiscover.slug]: federalWayDiscover,
  [kentDiscover.slug]: kentDiscover,
  [seattleDiscover.slug]: seattleDiscover,
  [downtownPuyallupDiscover.slug]: downtownPuyallupDiscover,
  [clarksCreekDiscover.slug]: clarksCreekDiscover,
  [rodescoDiscover.slug]: rodescoDiscover,
  [shawneeRidgeDiscover.slug]: shawneeRidgeDiscover,
  [gemHeightsDiscover.slug]: gemHeightsDiscover,
  [sunriseDiscover.slug]: sunriseDiscover,
  [summitDiscover.slug]: summitDiscover,
  [spanawayDiscover.slug]: spanawayDiscover,
  [ortingDiscover.slug]: ortingDiscover,
  [royDiscover.slug]: royDiscover,
  [northPuyallupDiscover.slug]: northPuyallupDiscover,
  [aldertonDiscover.slug]: aldertonDiscover,
  [southHillDiscover.slug]: southHillDiscover,
  [tehalehDiscover.slug]: tehalehDiscover,
  [prairieRidgeDiscover.slug]: prairieRidgeDiscover,
  [downtownBonneyLakeDiscover.slug]: downtownBonneyLakeDiscover,
  [lakeTappsCenterDiscover.slug]: lakeTappsCenterDiscover,
  [bridgeHillDiscover.slug]: bridgeHillDiscover,
  [downtownSumnerDiscover.slug]: downtownSumnerDiscover,
  [northSumnerDiscover.slug]: northSumnerDiscover,
  [valleyCorridorDiscover.slug]: valleyCorridorDiscover,
  [eastValleyEdgeDiscover.slug]: eastValleyEdgeDiscover,
  [elkRunDiscover.slug]: elkRunDiscover,
  [elkHeightsDiscover.slug]: elkHeightsDiscover,
  [theCountryDiscover.slug]: theCountryDiscover,
  [kapowsinDiscover.slug]: kapowsinDiscover,
  [fredericksonDiscover.slug]: fredericksonDiscover,
  [elkPlainDiscover.slug]: elkPlainDiscover,
  [ballardDiscover.slug]: ballardDiscover,
  [northEndDiscover.slug]: northEndDiscover,
  [hilltopDiscover.slug]: hilltopDiscover,
  [downtownTacomaDiscover.slug]: downtownTacomaDiscover,
  [mckinleyDiscover.slug]: mckinleyDiscover,
  [fernHillDiscover.slug]: fernHillDiscover,
  [lincolnDistrictDiscover.slug]: lincolnDistrictDiscover,
  [stadiumDistrictDiscover.slug]: stadiumDistrictDiscover,
  [southTacomaDiscover.slug]: southTacomaDiscover,
  [westSlopeDiscover.slug]: westSlopeDiscover,
  [tappsIslandDiscover.slug]: tappsIslandDiscover,
  [driftwoodPointDiscover.slug]: driftwoodPointDiscover,
  [tacomaPointDiscover.slug]: tacomaPointDiscover,
  [snagIslandDiscover.slug]: snagIslandDiscover,
  [inletIslandDiscover.slug]: inletIslandDiscover,
  [churchLakeWaterfrontDiscover.slug]: churchLakeWaterfrontDiscover,
  [westCampusDiscover.slug]: westCampusDiscover,
  [lakotaDiscover.slug]: lakotaDiscover,
  [dashPointDiscover.slug]: dashPointDiscover,
  [downtownKentDiscover.slug]: downtownKentDiscover,
  [eastHillDiscover.slug]: eastHillDiscover,
  [pantherLakeDiscover.slug]: pantherLakeDiscover,
  [westHillDiscover.slug]: westHillDiscover,
  [lakeMeridianDiscover.slug]: lakeMeridianDiscover,
  [downtownAuburnDiscover.slug]: downtownAuburnDiscover,
  [westHillAuburnDiscover.slug]: westHillAuburnDiscover,
  [lakelandHillsDiscover.slug]: lakelandHillsDiscover,
  [leaHillDiscover.slug]: leaHillDiscover,
  [skyIslandDiscover.slug]: skyIslandDiscover,
  [panoramaWestDiscover.slug]: panoramaWestDiscover,
  [panoramaHeightsDiscover.slug]: panoramaHeightsDiscover,
  [quietWaterDiscover.slug]: quietWaterDiscover,
  [redondoDiscover.slug]: redondoDiscover,
  [twinLakesDiscover.slug]: twinLakesDiscover,
  [proctorDistrictDiscover.slug]: proctorDistrictDiscover,
  [northeastTacomaDiscover.slug]: northeastTacomaDiscover,
  [eastsideDiscover.slug]: eastsideDiscover,
};

export function getServiceAreaDiscover(
  slug: string
): ServiceAreaDiscover | null {
  return DISCOVER[slug] ?? null;
}

export type { ServiceAreaDiscover, LocalAttraction } from "./types";
