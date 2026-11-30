# Costs in Vantage

Vantage is the replacement tool for cloud cost analysis and reporting, commonly called FinOps. The TAMU IT Backstage Portal provides a summary and link to the Vantage scope for an Environment, Workspace, or supported cloud Resource.

## View Costs from the Portal

1. Open the Environment, Workspace, or cloud Resource.
2. Select the **Costs** tab, or locate the cost card on the entity page.
3. Review:
   - month-to-date spend;
   - comparison with the matching period last month;
   - month-end run-rate;
   - budget state, when a validated budget exists;
   - cloud-service breakdown;
   - daily and multi-month trends on the detailed view.
4. Select a cost card or report link to continue in Vantage.

## Budgets

Any budgets that were created in Kion were not copied to Vantage. Follow the Vantage [documentation](https://docs.vantage.sh/budgets) to create any budgets you need.

## Vantage Sign-In and Access

Open Vantage from the portal and sign in using your Texas A&M identity (`netid@tamu.edu`) if prompted. If the correct portal entity is visible but Vantage reports access denied or shows an unexpected scope, include the following in your request:

- the Environment, Workspace, or Resource name;
- the linked Vantage report or folder;
- the expected provider account, subscription, or project;
- the date and time the issue was seen.

## Troubleshooting Cost Data

### No cost history is available

Cost data may be delayed or the entity may not yet have a report with billed
resources. Check again after the expected provider/Vantage refresh. If the
issue persists, request support.

### The portal and provider console totals differ

Cloud invoices and reports may use different time zones, reporting periods,
currency, amortization, tax, credits, discounts, or service mappings. Compare
the exact report dates and filters before treating the values as a discrepancy.
Use Vantage as the place to investigate the scope.

### A total is shown for the wrong resource

Do not rely on the report. Save the entity and Vantage report URLs and open a
support request describing the expected account scope. A scope error is more
important than a numerical variance.
