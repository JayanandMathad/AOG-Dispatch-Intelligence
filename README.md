# AOG Dispatch Intelligence

**Is the nearest warehouse the fastest?**

Jayanand Mathad · Independent Lean Six Sigma study · Hamburg, Germany

[Read the paper (PDF)](AOG-Warehouse-Selection.pdf) · 10 pages · December 2026

An aircraft is grounded. Three warehouses have the spare. Consider the two closest options. The nearest warehouse is 700 km away, but its first flight closes for cargo in 60 minutes. The dispatch rule only considers flights with at least 90 minutes left before the cargo cutoff. The warehouse 1,600 km away has a flight with enough time and cargo space.

For simulated order **F0010**, the warehouse 1,600 km away delivers in **6 h 53 min**. The nearest one takes **11 h 04 min**. With an eight-hour deadline, the choice changes whether the customer receives the part on time.

## What changed across 1,200 orders?

The study follows the Lean Six Sigma DMAIC method. Each strategy handled the same orders. The clock starts when the order is ready for release and stops when the customer receives the part. All orders, stock records, processing times, flights and capacity data are synthetic.

| Dispatch strategy | Mean delivery time | On time | Missed cargo cutoffs |
| --- | ---: | ---: | ---: |
| Nearest warehouse with stock | 629.2 min | 64.25% | 45 |
| Select by expected delivery time | 569.9 min | 72.25% | 51 |
| Nearest warehouse with a shorter queue | 619.9 min | 65.42% | **25** |
| Select by expected delivery time and shorten the queue | **558.1 min** | **73.75%** | 32 |

The combined strategy saved **71.1 minutes per order on average** and delivered **114 more orders on time**. Shortening the queue alone produced the fewest missed cargo cutoffs. The two measures answer different questions. A shipment can catch its planned flight and still arrive late.

## Where the model can fail

Under the combined strategy, 74 orders took longer and four went from on time to late. The simulation assumes dispatchers know which flights have cargo space and that an alert can remove up to ten minutes of waiting before picking starts. A field pilot would need to test both assumptions. The study does not measure aircraft downtime or financial savings.
