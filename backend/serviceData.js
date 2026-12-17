const services = [
    {
        office: "MeeSeva",
        service: "Income Certificate",
        documents: [
            "Aadhaar Card",
            "Ration Card",
            "Income Proof"
        ],
        timing: "10 AM - 5 PM",
        fee: "₹35",
        processingDays: "7 Days",
        steps: [
            "Collect required documents",
            "Visit the service center",
            "Fill the application form",
            "Submit the documents",
            "Track the application"
        ],
        mistakes: [
            "Missing required documents",
            "Entering incorrect information",
            "Not carrying original documents"
        ]
    },

    {
        office: "RTO",
        service: "Driving License",
        documents: [
            "Aadhaar Card",
            "Learner License",
            "Passport Photo"
        ],
        timing: "10 AM - 5 PM",
        fee: "₹500",
        processingDays: "15 Days",
        steps: [
            "Prepare required documents",
            "Apply for the service",
            "Submit the documents",
            "Attend the required test",
            "Track the application"
        ],
        mistakes: [
            "Missing documents",
            "Incorrect personal details",
            "Not carrying original documents"
        ]
    },

    {
        office: "Bank",
        service: "Open Bank Account",
        documents: [
            "Aadhaar Card",
            "PAN Card",
            "Passport Photo"
        ],
        timing: "10 AM - 4 PM",
        fee: "Free",
        processingDays: "Same Day",
        steps: [
            "Choose the bank account type",
            "Carry required documents",
            "Fill the account opening form",
            "Submit the documents",
            "Complete verification"
        ],
        mistakes: [
            "Incorrect personal information",
            "Missing PAN or Aadhaar",
            "Incorrect signature"
        ]
    },

    {
        office: "Municipality",
        service: "Birth Certificate",
        documents: [
            "Hospital Certificate",
            "Parents' Aadhaar",
            "Application Form"
        ],
        timing: "10 AM - 5 PM",
        fee: "₹50",
        processingDays: "10 Days",
        steps: [
            "Collect hospital records",
            "Fill the application form",
            "Submit required documents",
            "Complete verification",
            "Collect the certificate"
        ],
        mistakes: [
            "Incorrect name or date of birth",
            "Missing hospital records",
            "Missing parent documents"
        ]
    }
];

module.exports = services;