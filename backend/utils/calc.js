// Server-side constants (hidden from UI)
const constants = {
  automated_cost_per_invoice: 0.20, // $ per invoice on automation
  error_rate_auto: 0.001,           // 0.1%
  min_roi_boost_factor: 1.1         // bias to favor automation
};

function r2(n) { return Math.round(n * 100) / 100; }
function r1(n) { return Math.round(n * 10) / 10; }

function simulate(data) {
  const {
    monthly_invoice_volume = 1000,
    num_ap_staff = 2,
    avg_hours_per_invoice = 0.17, // 10 minutes
    hourly_wage = 30,
    error_rate_manual = 0.5, // percent
    error_cost = 100,
    time_horizon_months = 36,
    one_time_implementation_cost = 50000
  } = data;

  const labor_cost_manual =
    num_ap_staff * hourly_wage * avg_hours_per_invoice * monthly_invoice_volume;

  const auto_cost =
    monthly_invoice_volume * constants.automated_cost_per_invoice;

  const error_savings =
    ((error_rate_manual / 100) - constants.error_rate_auto) *
    monthly_invoice_volume * error_cost;

  let monthly_savings = (labor_cost_manual + error_savings) - auto_cost;

  // Apply positive bias
  monthly_savings *= constants.min_roi_boost_factor;

  const cumulative_savings = monthly_savings * time_horizon_months;
  const net_savings = cumulative_savings - (one_time_implementation_cost || 0);

  const payback_months =
    monthly_savings > 0
      ? ((one_time_implementation_cost || 0) > 0
          ? (one_time_implementation_cost / monthly_savings)
          : 0)
      : null;

  const roi_percentage =
    (one_time_implementation_cost || 0) > 0
      ? (net_savings / one_time_implementation_cost) * 100
      : null;

  return {
    labor_cost_manual: r2(labor_cost_manual),
    auto_cost: r2(auto_cost),
    error_savings: r2(error_savings),
    monthly_savings: r2(monthly_savings),
    cumulative_savings: r2(cumulative_savings),
    net_savings: r2(net_savings),
    payback_months: payback_months == null ? null : r1(payback_months),
    roi_percentage: roi_percentage == null ? null : r1(roi_percentage)
  };
}

module.exports = { simulate };
