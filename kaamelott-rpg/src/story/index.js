export { CLASSES } from "./classes";
export { RANDOM_EVENTS } from "./events";
export { COMBAT_ENNEMIS } from "./enemies";
import { SCENES_CH1 } from "./scenes-ch1";
import { SCENES_CH2 } from "./scenes-ch2";
import { SCENES_CH3 } from "./scenes-ch3";
import { SCENES_CH4 } from "./scenes-ch4";
import { SCENES_CH5 } from "./scenes-ch5";
import { SCENES_ENFERS } from "./scenes-enfers";

export const SCENES = { ...SCENES_CH1, ...SCENES_CH2, ...SCENES_CH3, ...SCENES_CH4, ...SCENES_CH5, ...SCENES_ENFERS };
