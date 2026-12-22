/**
 * The offer's numbers, in one place so every section agrees. The plan: 100 SYP a month,
 * 10 taxi trips at 10% off (at most 50 SYP off a trip), 10 free food deliveries and 10 free
 * grocery deliveries (each service has its own count).
 */
export const OFFER = {
  /** ل.س a month once the free month is over */
  price: 100,
  taxiDiscount: 0.1,
  /** Cap on the discount of one trip, ل.س */
  maxRideSaving: 50,
  ridesPerMonth: 10,
  foodDeliveries: 10,
  groceryDeliveries: 10,
  /** Example taxi fare, ل.س: the fare at which 10% reaches the cap, so both read the same */
  exampleFare: 500,
} as const;

/** Taken off the example ride */
export const RIDE_SAVING = Math.min(Math.round(OFFER.exampleFare * OFFER.taxiDiscount), OFFER.maxRideSaving);
/** What the example ride costs with the discount */
export const FARE_AFTER = OFFER.exampleFare - RIDE_SAVING;
/** The most a month of rides can save (every discounted trip at the cap), deliveries not counted */
export const MONTHLY_RIDE_SAVING = OFFER.maxRideSaving * OFFER.ridesPerMonth;
/** How many times that pays back the price ("up to N times") */
export const PRICE_MULTIPLE = Math.floor(MONTHLY_RIDE_SAVING / OFFER.price);
/** Free deliveries a month, food and grocery added up */
export const TOTAL_DELIVERIES = OFFER.foodDeliveries + OFFER.groceryDeliveries;
/** «حتى 50 ل.س للمشوار», the amount kept on one line with its currency */
export const RIDE_CAP_TEXT = `حتى ${OFFER.maxRideSaving} ل.س للمشوار`;
