// Number formatting for StatAtlas. One job: turn raw figures into the
// strings the pages show, with consistent rounding and units.

// Format a number with thousands separators, e.g. 134908.4 -> "134,908.4".
export function fmt(n, decimals = 0) {
  return n.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

// Per-capita GDP of a province from its GDP (trillion yuan) and population
// (millions): GDP * 1e12 / (pop * 1e6) = GDP / pop * 1e6 yuan.
export function perCapitaYuan(gdpTrillion, popMillion) {
  return Math.round((gdpTrillion / popMillion) * 1e6);
}

// A short axis label for a year, e.g. 2015 -> "'15".
export function shortYear(year) {
  return "'" + String(year).slice(2);
}
