# FYTSI website — details still missing

These are the gaps on the Security, Privacy Policy and Terms pages. Each one currently shows as a highlighted “[insert …]” on the live page.
Total: 53 gaps, in 10 groups.

## 1. Grievance contact (urgent, legally required)
| Missing | Page | Why it matters |
|---|---|---|
| Grievance email | Privacy | Under India’s DPDP Act 2023 and the IT Rules 2021, users must have a named grievance contact with an email. Without one, a complaint can go straight to the regulator, with a penalty risk. |
| Response timeline for complaints and data requests | Privacy (2 places) | Indian law expects the policy to say how fast complaints are answered. |

## 2. Payments and refunds (most customer disputes come from here)
| Missing | Page | Why it matters |
|---|---|---|
| Payment methods (UPI, card, bank transfer…) | Terms | Gym owners don’t know how to pay. |
| Invoice / GST invoice process | Terms | Gyms need GST invoices. Without this, expect support calls and tax problems. |
| Grace period when a payment fails | Terms | Without it, there are fights when access is stopped. |
| How to cancel, and how much notice is needed | Terms | Consumer law needs a clear way to cancel. |
| Refund policy | Terms | **The biggest risk.** Without it, consumer-court complaints and chargebacks. Razorpay, Cashfree and similar gateways also ask for a refund policy before they approve a merchant. |
| Prorated refunds (yes or no) | Terms | Stops “I used 10 days, give me back the rest” arguments. |

## 3. Service providers (who handles the data)
| Missing | Page | Why it matters |
|---|---|---|
| Hosting / cloud provider (AWS, Firebase, etc.) | Privacy (2 places) | The DPDP Act needs disclosure of who processes data. |
| Server region and backup region | Privacy | Gyms will ask, “Is our members’ data stored in India?” |
| Cross-border transfers | Privacy | Needed if any data leaves India. |
| Login / authentication provider | Privacy | Disclosure. |
| Email / SMS / OTP provider | Privacy | Disclosure. |
| Payment gateway | Privacy | Disclosure. Card data stays with the gateway. |
| Analytics / monitoring tool | Privacy | Disclosure. |
| Support tools (WhatsApp Business, helpdesk) | Privacy | Disclosure. |
| What each provider does, and whether outside India | Privacy | Disclosure. |

## 4. How long data is kept
| Missing | Page | Why it matters |
|---|---|---|
| Retention period for each type of record: accounts, gym and member records, support tickets, demo leads, transactions and tax, security logs, backups | Privacy (7 lines) | The DPDP Act says data must be deleted when no longer needed. A period is needed for each type. |
| Days to delete data after a subscription ends | Privacy | Gyms that leave will ask about this. |
| Backup retention after termination | Terms | Same as above. |

## 5. What data the app actually collects (the developer must confirm)
| Missing | Page | Why it matters |
|---|---|---|
| The exact member fields stored | Privacy | The policy must match the app. If it says something different, the policy is misleading. |
| Whether FYTSI stores any card or bank details | Privacy | If it does, much stricter security rules apply. |
| Technical data collected (IP, device, analytics) | Privacy | Same as above. |
| Location, biometrics, health/fitness data, children | Privacy | This is sensitive data, so extra rules apply. |
| Can gyms add members under 18? Which age rules? | Privacy | The DPDP Act needs parental consent for under-18s, and the penalty is high. |
| Cookies / SDKs list | Privacy | Which cookies and tools the site uses, for how long, and how to turn them off. |

## 6. Security (the developer must confirm; don’t claim what isn’t done)
| Missing | Page | Why it matters |
|---|---|---|
| TLS / HTTPS setup | Security | Gyms trust what is written here. If it isn’t true and there is a breach, there is legal liability. |
| Encryption at rest | Security | Same as above. |
| Login methods (password, OTP, Google…) | Security | Same as above. |
| Session expiry, account recovery, brute-force protection | Security | Same as above. |
| Backup schedule | Security | Same as above. |
| Logging, alerts, vulnerability testing, breach response | Security | Breaches must be reported to CERT-In within 6 hours, so a written plan is needed. |
| List of safeguards actually in place | Privacy | Same as above. |

## 7. Data export and termination
| Missing | Page | Why it matters |
|---|---|---|
| Export format, process, fee and timing | Terms | Gyms that leave will ask for their data. |
| Notice and cure period before suspending an account | Terms | Stops “you cut us off without warning” complaints. |
| How long data can be exported after termination | Terms | Same as above. |

## 8. Accounts and product
| Missing | Page | Why it matters |
|---|---|---|
| Who can sign up, and how they are verified | Terms | Stops fake or unauthorised gym accounts. |
| Supported devices and dependencies | Terms | Prevents “it doesn’t work on my phone” disputes. |
| How feature changes or retirements are announced | Terms | Users must be told about big changes. |
| Integrations actually available | Terms | Don’t promise integrations that aren’t built. |
| Support hours and response time | Terms | Sets customer expectations. |

## 9. Gym ↔ FYTSI data arrangement (lawyer)
| Missing | Page | Why it matters |
|---|---|---|
| Data-processing agreement (DPA) link | Terms | The gym owns its member data and FYTSI processes it. A DPA defines who is responsible for what. |
| Contract terms for processing gym data | Privacy | Same as above. |

## 10. Legal review (lawyer only)
| Missing | Page | Why it matters |
|---|---|---|
| Legal basis for each type of processing, and the DPDP Act/rules status | Privacy | A lawyer must confirm this. |
| Prorated refund wording | Terms | Same as above. |

---
**Who answers what**
- **Owner / MD:** groups 1, 2, 7, 8
- **Developer:** groups 3, 4, 5, 6
- **Lawyer:** groups 9, 10, and a final check of all three pages
