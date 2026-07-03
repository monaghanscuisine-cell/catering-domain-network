import bbq from "./bbq.js";
import brazilian from "./brazilian.js";
import general from "./general.js";
import mobileBar from "./mobile-bar.js";
import tacoBar from "./taco-bar.js";
import wedding from "./wedding.js";

export const builders = {
  [general.id]: general,
  [wedding.id]: wedding,
  [tacoBar.id]: tacoBar,
  [bbq.id]: bbq,
  [brazilian.id]: brazilian,
  [mobileBar.id]: mobileBar,
};

export function getBuilder(builderId) {
  const builder = builders[builderId];
  if (!builder) throw new Error(`Unknown builder config: ${builderId}`);
  return builder;
}
