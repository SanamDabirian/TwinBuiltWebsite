/**
 * External Google Form URLs for Book Online consultations.
 */
export const formUrls = {
  consultation:
    "https://docs.google.com/forms/d/e/1FAIpQLScLtXzNgg7WRqblqiysIWjU64-tkP3hm9xZABNe8w-bq42QoA/viewform",
  consultations: {
    "decarbonization-strategy-session":
      "https://docs.google.com/forms/d/e/1FAIpQLScLtXzNgg7WRqblqiysIWjU64-tkP3hm9xZABNe8w-bq42QoA/viewform",
    "energy-modeling-consultation":
      "https://docs.google.com/forms/d/e/1FAIpQLSeFUx3WwAO1S5kqibUFGqzjMCh26u3B2JBJxsk9P8kSIm6tSw/viewform",
    "retrofit-strategy-workshop":
      "https://docs.google.com/forms/d/e/1FAIpQLSeYimMyBatEXB40OlyD_rG9ELHClcrz3mKV91nhspoXZJStHA/viewform",
  },
} as const;

/**
 * Web3Forms contact form. Submissions are delivered to the email address
 * registered with this access key (info@twinbuiltstudio.net).
 * The access key is public by design — it only allows sending to that inbox.
 */
export const web3forms = {
  endpoint: "https://api.web3forms.com/submit",
  accessKey: "c0b17e32-6d87-44b9-b1f9-3c27e190c2d1",
} as const;

export const mailto =`mailto:${"info@twinbuiltstudio.net"}`;
