import { PERIOD_MESSAGES } from "./constants.js";

export function shiftPeriod(store, direction) {
  const { id, isNewPeriod } = store.shiftPeriod(direction);
  const shouldCarryBalance =
    isNewPeriod &&
    direction > 0 &&
    confirm(PERIOD_MESSAGES.carryBalance);

  store.ensurePeriod(id, shouldCarryBalance);
  store.setSelectedPeriod(id);
}

export function bindPeriodNavigation(store, refresh) {
  document
    .querySelector("#previousPeriod")
    .addEventListener("click", () => {
      shiftPeriod(store, -1);
      refresh();
    });
  document.querySelector("#nextPeriod").addEventListener("click", () => {
    shiftPeriod(store, 1);
    refresh();
  });
}