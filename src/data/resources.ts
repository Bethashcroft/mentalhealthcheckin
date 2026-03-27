interface Resource {
  name: string;
  description: string;
  url: string;
  phone?: string;
}

const resources: Resource[] = [
  {
    name: "Samaritans",
    description:
      "24/7 emotional support for anyone in distress or struggling to cope.",
    url: "https://www.samaritans.org",
    phone: "116 123",
  },
  {
    name: "Mind",
    description:
      "Mental health information, support, and advocacy across England and Wales.",
    url: "https://www.mind.org.uk",
  },
  {
    name: "NHS Mental Health",
    description:
      "Find NHS mental health services, urgent help, and self-help resources.",
    url: "https://www.nhs.uk/mental-health",
    phone: "111",
  },
  {
    name: "CALM",
    description:
      "Campaign Against Living Miserably: Support for anyone struggling with mental health.",
    url: "https://www.thecalmzone.net",
    phone: "0800 58 58 58",
  },
  {
    name: "Papyrus",
    description:
      "Prevention of young suicide. Confidential support for under 35s at risk or concerned about someone.",
    url: "https://www.papyrus-uk.org",
    phone: "0800 068 4141",
  },
];

export default resources;
