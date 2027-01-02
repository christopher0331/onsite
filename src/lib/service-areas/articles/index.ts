import type { ServiceAreaArticle } from "./types";
import { lakeTappsArticle } from "./lake-tapps";
import { bonneyLakeArticle } from "./bonney-lake";
import { sumnerArticle } from "./sumner";
import { puyallupArticle } from "./puyallup";
import { edgewoodArticle } from "./edgewood";
import { jovitaArticle } from "./jovita";
import { edgewoodTownCenterArticle } from "./edgewood-town-center";
import { spanawayLakeArticle } from "./spanaway-lake";
import { mountainHighwayTowneCenterArticle } from "./mountain-highway-towne-center";
import { sprinkerTowneCenterArticle } from "./sprinker-towne-center";
import { royTownCenterArticle } from "./roy-town-center";
import { downtownOrtingArticle } from "./downtown-orting";
import { miltonArticle } from "./milton";
import { auburnArticle } from "./auburn";
import { buckleyArticle } from "./buckley";
import { grahamArticle } from "./graham";
import { tacomaArticle } from "./tacoma";
import { federalWayArticle } from "./federal-way";
import { kentArticle } from "./kent";
import { seattleArticle } from "./seattle";
import { downtownPuyallupArticle } from "./downtown-puyallup";
import { clarksCreekArticle } from "./clarks-creek";
import { rodescoArticle } from "./rodesco";
import { shawneeRidgeArticle } from "./shawnee-ridge";
import { gemHeightsArticle } from "./gem-heights";
import { sunriseArticle } from "./sunrise";
import { summitArticle } from "./summit";
import { spanawayArticle } from "./spanaway";
import { ortingArticle } from "./orting";
import { royArticle } from "./roy";
import { northPuyallupArticle } from "./north-puyallup";
import { aldertonArticle } from "./alderton";
import { southHillArticle } from "./south-hill";
import { tehalehArticle } from "./tehaleh";
import { prairieRidgeArticle } from "./prairie-ridge";
import { downtownBonneyLakeArticle } from "./downtown-bonney-lake";
import { lakeTappsCenterArticle } from "./lake-tapps-center";
import { bridgeHillArticle } from "./bridge-hill";
import { downtownSumnerArticle } from "./downtown-sumner";
import { northSumnerArticle } from "./north-sumner";
import { valleyCorridorArticle } from "./valley-corridor";
import { eastValleyEdgeArticle } from "./east-valley-edge";
import { elkRunArticle } from "./elk-run";
import { elkHeightsArticle } from "./elk-heights";
import { theCountryArticle } from "./the-country";
import { kapowsinArticle } from "./kapowsin";
import { fredericksonArticle } from "./frederickson";
import { elkPlainArticle } from "./elk-plain";
import { ballardArticle } from "./ballard";
import { northEndArticle } from "./north-end";
import { hilltopArticle } from "./hilltop";
import { downtownTacomaArticle } from "./downtown-tacoma";
import { fernHillArticle } from "./fern-hill";
import { lincolnDistrictArticle } from "./lincoln-district";
import { stadiumDistrictArticle } from "./stadium-district";
import { southTacomaArticle } from "./south-tacoma";
import { westSlopeArticle } from "./west-slope";
import { tappsIslandArticle } from "./tapps-island";
import { driftwoodPointArticle } from "./driftwood-point";
import { tacomaPointArticle } from "./tacoma-point";
import { snagIslandArticle } from "./snag-island";
import { inletIslandArticle } from "./inlet-island";
import { churchLakeWaterfrontArticle } from "./church-lake-waterfront";
import { westCampusArticle } from "./west-campus";
import { lakotaArticle } from "./lakota";
import { dashPointArticle } from "./dash-point";
import { downtownKentArticle } from "./downtown-kent";
import { eastHillArticle } from "./east-hill";
import { pantherLakeArticle } from "./panther-lake";
import { westHillArticle } from "./west-hill";
import { lakeMeridianArticle } from "./lake-meridian";
import { downtownAuburnArticle } from "./downtown-auburn";
import { westHillAuburnArticle } from "./west-hill-auburn";
import { lakelandHillsArticle } from "./lakeland-hills";
import { leaHillArticle } from "./lea-hill";
import { skyIslandArticle } from "./sky-island";
import { panoramaWestArticle } from "./panorama-west";
import { panoramaHeightsArticle } from "./panorama-heights";
import { quietWaterArticle } from "./quiet-water";
import { redondoArticle } from "./redondo";
import { twinLakesArticle } from "./twin-lakes";
import { proctorDistrictArticle } from "./proctor-district";
import { northeastTacomaArticle } from "./northeast-tacoma";
import { eastsideArticle } from "./eastside";

import { mckinleyArticle } from "./mckinley";

const ARTICLES: Record<string, ServiceAreaArticle> = {
  [lakeTappsArticle.slug]: lakeTappsArticle,
  [bonneyLakeArticle.slug]: bonneyLakeArticle,
  [sumnerArticle.slug]: sumnerArticle,
  [puyallupArticle.slug]: puyallupArticle,
  [edgewoodArticle.slug]: edgewoodArticle,
  [jovitaArticle.slug]: jovitaArticle,
  [edgewoodTownCenterArticle.slug]: edgewoodTownCenterArticle,
  [spanawayLakeArticle.slug]: spanawayLakeArticle,
  [mountainHighwayTowneCenterArticle.slug]: mountainHighwayTowneCenterArticle,
  [sprinkerTowneCenterArticle.slug]: sprinkerTowneCenterArticle,
  [royTownCenterArticle.slug]: royTownCenterArticle,
  [downtownOrtingArticle.slug]: downtownOrtingArticle,
  [miltonArticle.slug]: miltonArticle,
  [auburnArticle.slug]: auburnArticle,
  [buckleyArticle.slug]: buckleyArticle,
  [grahamArticle.slug]: grahamArticle,
  [tacomaArticle.slug]: tacomaArticle,
  [federalWayArticle.slug]: federalWayArticle,
  [kentArticle.slug]: kentArticle,
  [seattleArticle.slug]: seattleArticle,
  [downtownPuyallupArticle.slug]: downtownPuyallupArticle,
  [clarksCreekArticle.slug]: clarksCreekArticle,
  [rodescoArticle.slug]: rodescoArticle,
  [shawneeRidgeArticle.slug]: shawneeRidgeArticle,
  [gemHeightsArticle.slug]: gemHeightsArticle,
  [sunriseArticle.slug]: sunriseArticle,
  [summitArticle.slug]: summitArticle,
  [spanawayArticle.slug]: spanawayArticle,
  [ortingArticle.slug]: ortingArticle,
  [royArticle.slug]: royArticle,
  [northPuyallupArticle.slug]: northPuyallupArticle,
  [aldertonArticle.slug]: aldertonArticle,
  [southHillArticle.slug]: southHillArticle,
  [tehalehArticle.slug]: tehalehArticle,
  [prairieRidgeArticle.slug]: prairieRidgeArticle,
  [downtownBonneyLakeArticle.slug]: downtownBonneyLakeArticle,
  [lakeTappsCenterArticle.slug]: lakeTappsCenterArticle,
  [bridgeHillArticle.slug]: bridgeHillArticle,
  [downtownSumnerArticle.slug]: downtownSumnerArticle,
  [northSumnerArticle.slug]: northSumnerArticle,
  [valleyCorridorArticle.slug]: valleyCorridorArticle,
  [eastValleyEdgeArticle.slug]: eastValleyEdgeArticle,
  [elkRunArticle.slug]: elkRunArticle,
  [elkHeightsArticle.slug]: elkHeightsArticle,
  [theCountryArticle.slug]: theCountryArticle,
  [kapowsinArticle.slug]: kapowsinArticle,
  [fredericksonArticle.slug]: fredericksonArticle,
  [elkPlainArticle.slug]: elkPlainArticle,
  [ballardArticle.slug]: ballardArticle,
  [northEndArticle.slug]: northEndArticle,
  [hilltopArticle.slug]: hilltopArticle,
  [downtownTacomaArticle.slug]: downtownTacomaArticle,
  [mckinleyArticle.slug]: mckinleyArticle,
  [fernHillArticle.slug]: fernHillArticle,
  [lincolnDistrictArticle.slug]: lincolnDistrictArticle,
  [stadiumDistrictArticle.slug]: stadiumDistrictArticle,
  [southTacomaArticle.slug]: southTacomaArticle,
  [westSlopeArticle.slug]: westSlopeArticle,
  [tappsIslandArticle.slug]: tappsIslandArticle,
  [driftwoodPointArticle.slug]: driftwoodPointArticle,
  [tacomaPointArticle.slug]: tacomaPointArticle,
  [snagIslandArticle.slug]: snagIslandArticle,
  [inletIslandArticle.slug]: inletIslandArticle,
  [churchLakeWaterfrontArticle.slug]: churchLakeWaterfrontArticle,
  [westCampusArticle.slug]: westCampusArticle,
  [lakotaArticle.slug]: lakotaArticle,
  [dashPointArticle.slug]: dashPointArticle,
  [downtownKentArticle.slug]: downtownKentArticle,
  [eastHillArticle.slug]: eastHillArticle,
  [pantherLakeArticle.slug]: pantherLakeArticle,
  [westHillArticle.slug]: westHillArticle,
  [lakeMeridianArticle.slug]: lakeMeridianArticle,
  [downtownAuburnArticle.slug]: downtownAuburnArticle,
  [westHillAuburnArticle.slug]: westHillAuburnArticle,
  [lakelandHillsArticle.slug]: lakelandHillsArticle,
  [leaHillArticle.slug]: leaHillArticle,
  [skyIslandArticle.slug]: skyIslandArticle,
  [panoramaWestArticle.slug]: panoramaWestArticle,
  [panoramaHeightsArticle.slug]: panoramaHeightsArticle,
  [quietWaterArticle.slug]: quietWaterArticle,
  [redondoArticle.slug]: redondoArticle,
  [twinLakesArticle.slug]: twinLakesArticle,
  [proctorDistrictArticle.slug]: proctorDistrictArticle,
  [northeastTacomaArticle.slug]: northeastTacomaArticle,
  [eastsideArticle.slug]: eastsideArticle,
};

export function getServiceAreaArticle(
  slug: string
): ServiceAreaArticle | null {
  return ARTICLES[slug] ?? null;
}

export type { ServiceAreaArticle } from "./types";
