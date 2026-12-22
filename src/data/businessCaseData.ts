export type BusinessCaseSlide = {
  id: number;
  title: string;
  subtitle: string;
  keyPoints: string[];
  metrics?: { label: string; value: string }[];
  quote?: { text: string; author: string };
};

export const BUSINESS_CASE_SLIDES: BusinessCaseSlide[] = [
  {
    id: 1,
    title: "1. Campus Insight & Primary Research",
    subtitle: "Understanding high-frequency, price-sensitive student dining friction.",
    keyPoints: [
      "68% of surveyed college students cite delivery fees and small-order charges as the primary barrier to ordering alone.",
      "74% confirmed they would regularly join group meal orders if pickup was conveniently located at hostel gates.",
      "Primary research conducted across 120 students in 3 major residential university campuses (IIT Delhi, Christ University, PES University).",
      "Identified that students often want food from the same local vendors during peak study and project deadlines but coordinate manually through messy WhatsApp groups."
    ],
    metrics: [
      { label: "Students Surveyed", value: "120+" },
      { label: "Campuses Covered", value: "3 Major Hubs" },
      { label: "Delivery Fee Barrier", value: "68%" },
      { label: "Group Intent", value: "74%" }
    ],
    quote: {
      text: "Ordering single meals on delivery apps costs ₹180 with delivery & taxes. With Campus Meal Drops, my friends and I get the exact same lunch for ₹99 delivered right to our hostel gate.",
      author: "Aarav Sharma, IIT Delhi (B.Tech 3rd Year)"
    }
  },
  {
    id: 2,
    title: "2. Proposed Solution Architecture",
    subtitle: "Scheduled campus group meal drops bridging demand and efficient logistics.",
    keyPoints: [
      "Scheduled Group Drops: Students join time-bound meal drops created by peers or automated demand pooling.",
      "Minimum Group Target: Drops activate when participant thresholds (e.g., 20-30 orders) are met, ensuring batch kitchen preparation.",
      "Consolidated Fulfillment: Swiggy dispatches bulk orders to designated on-campus pickup points (Hostel lobbies, Main gates).",
      "Student Drop Creator: Empowers campus ambassadors and student leaders to initiate custom group drops.",
      "Ecosystem Synergy: Seamlessly integrates with Swiggy One memberships and Swiggy Money wallets."
    ],
    metrics: [
      { label: "Average Discount", value: "25% - 35%" },
      { label: "Pickup Time Slots", value: "15-Min Windows" },
      { label: "Fulfillment Type", value: "Consolidated Batch" }
    ]
  },
  {
    id: 3,
    title: "3. Multi-Stakeholder User Journey & Experience",
    subtitle: "Creating mutual value for Students, Restaurant Partners, and Swiggy Operations.",
    keyPoints: [
      "For Students: Affordable group pricing, zero delivery surprise fees, convenient hostel pickup, and gamified reward points.",
      "For Restaurants: Predictable batch demand during off-peak hours, consolidated bulk packaging, and high-volume student acquisition.",
      "For Swiggy Operations: Drastically improved delivery unit economics through consolidated multi-order fulfillment to single campus nodes.",
      "For Delivery Partners: Higher earnings per kilometer with fewer distinct drop locations and zero campus maze navigation."
    ],
    metrics: [
      { label: "Delivery Cost Reduction", value: "65%" },
      { label: "Restaurant Prep Efficiency", value: "+40%" },
      { label: "Student Retention", value: "High Habit Loop" }
    ]
  },
  {
    id: 4,
    title: "4. Business Impact & Unit Economics",
    subtitle: "Projected financial viability and sustainable scale metrics (Simulated Prototype Data).",
    keyPoints: [
      "Order Economics: Consolidated drops reduce last-mile delivery cost per order by up to 65%.",
      "Average Order Value (AOV): Maintained at ₹135+ through multi-quantity hostel grouping.",
      "Repeat Participation: Projected 42% weekly repeat rate driven by exam deadlines and hostel community dining.",
      "Restaurant ROI: Incremental non-peak order volume without cannibalizing existing dine-in or direct channels."
    ],
    metrics: [
      { label: "Simulated AOV", value: "₹135" },
      { label: "Drop Fill Rate", value: "88.5%" },
      { label: "Simulated Savings", value: "₹57,600+" },
      { label: "Repeat Rate", value: "42%" }
    ]
  },
  {
    id: 5,
    title: "5. Execution Plan, Pilot & Scale",
    subtitle: "A disciplined 3-phase rollout strategy with robust risk mitigations.",
    keyPoints: [
      "Phase 1 (Month 1): Single-campus 4-week pilot at IIT Delhi with 10 partner restaurants and 500 student users.",
      "Phase 2 (Months 2-3): Expansion to 3 university clusters in Delhi and Bengaluru with refined 15-minute pickup slots.",
      "Phase 3 (Month 4+): National scale across 10+ top residential campuses powered by student ambassador programs.",
      "Risk Mitigation: Minimum group size thresholds prevent restaurant cancellation; automated push reminders ensure zero no-shows."
    ],
    metrics: [
      { label: "Phase 1 Pilot", value: "1 Campus (4 Wks)" },
      { label: "Phase 2 Scale", value: "3 Campuses" },
      { label: "Phase 3 National", value: "10+ Campuses" }
    ]
  }
];

export const SWIGGY_MCP_CAPABILITIES = [
  {
    name: "Restaurant Discovery & Context Engine",
    description: "Queries Swiggy's local merchant database for restaurants within 3km of university perimeter geofences.",
    status: "Simulated Active"
  },
  {
    name: "Menu & Dietary Semantic Search",
    description: "Filters menu items by student dietary tags (Veg, Non-Veg, Jain, High Protein) and price thresholds.",
    status: "Simulated Active"
  },
  {
    name: "Group Cart & Demand Pooling",
    description: "Aggregates individual student item selections into a unified batch order tracking progress toward drop thresholds.",
    status: "Simulated Active"
  },
  {
    name: "Campus Geofence & Slot Dispatch",
    description: "Assigns batch orders to designated campus pickup points and synchronizes partner delivery routing.",
    status: "Simulated Active"
  }
];
