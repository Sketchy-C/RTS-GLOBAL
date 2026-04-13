// src/components/Onboarding/quizData.js

export const quizQuestions = [
  {
    id: 1,
    question: "What does your organization primarily need to track?",
    options: [
      { id: "A", text: "People / Personnel", value: "human" },
      { id: "B", text: "Equipment / Items / Assets", value: "asset" },
      { id: "C", text: "Both people and assets", value: "both" }
    ]
  },
  {
    id: 2,
    question: "How often do these assets move or change location?",
    options: [
      { id: "A", text: "Rarely or never (fixed in place)", value: "fixed" },
      { id: "B", text: "Move freely within our facility", value: "moving" },
      { id: "C", text: "Regularly checked out and returned", value: "circulating" },
      { id: "D", text: "Leave our organization permanently (sales/shipments)", value: "mobile" }
    ],
    condition: (answers) => answers[1]?.includes("asset") || answers[1]?.includes("both")
  },
  {
    id: 3,
    question: "What type of mobile asset tracking do you need?",
    options: [
      { id: "A", text: "Warehouse dispatch with controlled check-out", value: "warehouse" },
      { id: "B", text: "Retail/POS with customer purchase validation", value: "retail" }
    ],
    condition: (answers) => answers[2] === "mobile"
  },
  {
    id: 4,
    question: "What do you need to track for your personnel?",
    options: [
      { id: "A", text: "Real-time location within facility", value: "location" },
      { id: "B", text: "Clock-in and clock-out times", value: "attendance" },
      { id: "C", text: "Both location and attendance", value: "both_human" }
    ],
    condition: (answers) => answers[1]?.includes("human") || answers[1]?.includes("both")
  },
  {
    id: 5,
    question: "Do you need to control access to restricted areas?",
    options: [
      { id: "A", text: "Yes, with different access levels (VIP/VVIP)", value: "access_yes" },
      { id: "B", text: "No, access control is not needed", value: "access_no" }
    ],
    condition: (answers) => answers[4] && (answers[4] === "location" || answers[4] === "both_human")
  },
  {
    id: 6,
    question: "What is the primary purpose of tracking these assets?",
    options: [
      { id: "A", text: "Prevent loss and theft", value: "loss_prevention" },
      { id: "B", text: "Optimize asset utilization", value: "utilization" },
      { id: "C", text: "Simplify audits and compliance", value: "compliance" },
      { id: "D", text: "All of the above", value: "all_purposes" }
    ],
    condition: (answers) => answers[1]?.includes("asset") || answers[1]?.includes("both")
  },
  {
    id: 7,
    question: "How many items/people do you estimate needing to track?",
    options: [
      { id: "A", text: "Less than 100", value: "small" },
      { id: "B", text: "100 - 1,000", value: "medium" },
      { id: "C", text: "1,000 - 10,000", value: "large" },
      { id: "D", text: "More than 10,000", value: "enterprise" }
    ]
  },
  {
    id: 8,
    question: "Do you need to track across multiple locations/sites?",
    options: [
      { id: "A", text: "Yes, multiple sites", value: "multi_site" },
      { id: "B", text: "No, single location only", value: "single_site" }
    ]
  }
];

export const classifyNeeds = (answers) => {
  const needs = {
    human: {
      required: false,
      features: []
    },
    asset: {
      required: false,
      types: [],
      subCategory: null
    },
    scale: null,
    sites: null,
    purpose: null
  };

  // Check if human tracking needed
  if (answers[1] === "human" || answers[1] === "both") {
    needs.human.required = true;
    
    if (answers[4] === "location") {
      needs.human.features.push("Real-time Location Tracking");
    } else if (answers[4] === "attendance") {
      needs.human.features.push("Attendance & Time Tracking");
    } else if (answers[4] === "both_human") {
      needs.human.features.push("Real-time Location Tracking", "Attendance & Time Tracking");
    }
    
    if (answers[5] === "access_yes") {
      needs.human.features.push("Access Control (VIP/VVIP Levels)");
    }
  }

  // Check if asset tracking needed
  if (answers[1] === "asset" || answers[1] === "both") {
    needs.asset.required = true;
    
    const assetType = answers[2];
    
    if (assetType === "fixed") {
      needs.asset.types = ["Fixed Asset Tracking"];
    } else if (assetType === "moving") {
      needs.asset.types = ["Moving Asset Tracking"];
    } else if (assetType === "circulating") {
      needs.asset.types = ["Circulating Asset Tracking (Check-in/Check-out)"];
    } else if (assetType === "mobile") {
      if (answers[3] === "warehouse") {
        needs.asset.types = ["Mobile Asset Tracking"];
        needs.asset.subCategory = "Warehouse/Dispatch";
      } else if (answers[3] === "retail") {
        needs.asset.types = ["Mobile Asset Tracking"];
        needs.asset.subCategory = "Retail/POS";
      }
    }
  }

  // Purpose
  if (answers[6]) {
    const purposeMap = {
      'loss_prevention': 'Loss Prevention',
      'utilization': 'Asset Utilization',
      'compliance': 'Audit & Compliance',
      'all_purposes': 'Complete Asset Management'
    };
    needs.purpose = purposeMap[answers[6]] || answers[6];
  }

  // Scale
  needs.scale = answers[7];
  
  // Sites
  needs.sites = answers[8];

  return needs;
};

export const getRecommendation = (needs) => {
  let package_ = "Essential";
  
  if (needs.scale === "enterprise" || needs.sites === "multi_site") {
    package_ = "Enterprise";
  } else if (needs.scale === "large" || (needs.human.required && needs.asset.required)) {
    package_ = "Professional";
  } else if (needs.scale === "medium") {
    package_ = "Business";
  }
  
  return package_;
};