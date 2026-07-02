# TODO

## Payment page “not working” fix (based on location.state missing on refresh)

- [x] Read and harden `src/pages/User/Payment.jsx` so it handles missing `location.state`.

- [ ] Load Razorpay checkout script safely and prevent click before script is ready.
- [ ] Disable/guard Pay Now button when required fields are missing.
- [ ] Add friendly UI message + redirect fallback when `type` is invalid.
- [ ] Test flows: navigate from cart/single → payment; refresh payment page; console/network errors.

