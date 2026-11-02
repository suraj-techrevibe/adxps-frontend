const pricingOptions = {
  individual: [
    {
      title: "Individual Tax Return (ITR)",
      description:
        "Applicable regardless of the number of PAYG summaries for students, non-permanent residents, or non-citizens",
      price: 55,
    },
    {
      title: "ITR",
      description:
        "Applicable regardless of the number of PAYG summaries for permanent residents or citizens",
      price: 70,
    },
    {
      title: "ITR - CU",
      description: "Non-lodgement advice service",
      price: 45,
    },
    {
      title: "ITR",
      description: "If self-education expenses is up to $5,000",
      price: 150,
    },
    {
      title: "ITR",
      description: "If self-education expenses is between $5,000 and $10,000",
      price: 250,
    },
    {
      title: "ITR",
      description: "If self-education expenses is over $10,000",
      price: 350,
    },
    {
      title: "ITR with ABN",
      description: "For non-permanent residents",
      price: 105,
    },
    {
      title: "ITR with ABN",
      description: "For permanent residents",
      price: 120,
    },
    {
      title: "ITR with ABN",
      description:
        "Verification of income and expenses reported in BAS and preparation of ITR (for clients lodging their BAS)",
      price: 150,
    },
    {
      title: "ABN Only",
      description: "Simple registration service",
      price: 50,
    },
    {
      title: "ABN Only",
      description: "Includes worksheets and calculations from bank statements",
      price: 150,
    },
  ],
  share: [
    {
      title: "Shares with ITR",
      description: "If there is up to 5 simple sale transactions",
      price: 150,
    },
    {
      title: "Shares with ITR",
      description: "If there is 5 to 10 sale transactions",
      price: 175,
    },
    {
      title: "Shares with ITR",
      description: "If there is 10 to 20 sale transactions",
      price: 225,
    },
    {
      title: "Shares with ITR",
      description: "If there is 20 to 30 sale transactions",
      price: 275,
    },
    {
      title: "Shares with ITR",
      description: "If there is more than 30 sale transactions",
      price: 325,
    },
    {
      title: "ITR with shares",
      description: "If client provides the tax report",
      price: 110,
    },
    {
      title: "Crypto calculation only",
      description: "Up to 50 transactions",
      price: 125,
    },
    {
      title: "Crypto calculation only",
      description: "Up to 500 transactions",
      price: 175,
    },
    {
      title: "Crypto calculation only",
      description: "Up to 5,000 transactions",
      price: 225,
    },
    {
      title: "Crypto calculation only",
      description: "5,000+ transactions",
      price: 275,
    },
  ],
  uber: [
    {
      title: "BAS lodgement",
      description: "Simple",
      price: 75,
    },
    {
      title: "BAS lodgement",
      description: "If there is more than 2 ride sharing",
      price: 100,
    },
  ],
  others: [
    { title: "ABN application", description: "For sole trader", price: 75 },
    {
      title: "ITR with Rental",
      description: "Worksheet for rental",
      price: 220,
    },
    {
      title: "Partnership Tax Return",
      description: "Simple",
      price: 150,
    },
    {
      title: "Working Holiday ITR",
      description:
        "Simple. The fee is subject to change if we have to do the tax return based on clients payslips if they were half on working holiday and half on student visa.",
      price: 110,
    },
  ],
};

export { pricingOptions };
