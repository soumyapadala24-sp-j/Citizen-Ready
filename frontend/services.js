const officeSelect = document.getElementById("office");

const serviceSelect = document.getElementById("service");

const details = document.getElementById("details");

const nextButton = document.getElementById("nextButton");


const API_URL =
    "http://localhost:5001/api/services";


let allServices = [];

let selectedService = null;


// ==========================================
// LOAD SERVICES
// ==========================================

async function loadServices() {

    try {

        const response =
            await fetch(API_URL);


        if (!response.ok) {

            throw new Error(
                "Unable to connect to backend"
            );

        }


        allServices =
            await response.json();


        console.log(
            "Services loaded:",
            allServices
        );


    } catch (error) {

        console.error(error);


        details.innerHTML = `

            <p style="color:red;">

                Unable to connect to Citizen Ready
                server.

                Please make sure backend is running.

            </p>

        `;

    }

}


// ==========================================
// OFFICE SELECTION
// ==========================================

officeSelect.addEventListener(
    "change",
    function () {


        const selectedOffice =
            officeSelect.value;


        serviceSelect.innerHTML = `

            <option value="">
                Select Service
            </option>

        `;


        details.innerHTML = "";


        nextButton.disabled = true;


        selectedService = null;


        if (!selectedOffice) {

            return;

        }


        const filteredServices =
            allServices.filter(
                service =>
                    service.office ===
                    selectedOffice
            );


        filteredServices.forEach(
            service => {


                const option =
                    document.createElement(
                        "option"
                    );


                option.value =
                    service.service;


                option.textContent =
                    service.service;


                serviceSelect.appendChild(
                    option
                );

            }
        );

    }
);


// ==========================================
// SERVICE SELECTION
// ==========================================

serviceSelect.addEventListener(
    "change",
    function () {


        const serviceName =
            serviceSelect.value;


        details.innerHTML = "";


        nextButton.disabled = true;


        if (!serviceName) {

            return;

        }


        selectedService =
            allServices.find(
                service =>
                    service.service ===
                    serviceName
            );


        if (!selectedService) {

            return;

        }


        const documents =
            selectedService.documents
                .map(
                    document =>
                        `<li>${document}</li>`
                )
                .join("");


        const steps =
            selectedService.steps
                .map(
                    step =>
                        `<li>${step}</li>`
                )
                .join("");


        const mistakes =
            selectedService.mistakes
                .map(
                    mistake =>
                        `<li>${mistake}</li>`
                )
                .join("");


        details.innerHTML = `

            <h3>
                ${selectedService.service}
            </h3>


            <h4>
                📄 Required Documents
            </h4>

            <ul>
                ${documents}
            </ul>


            <h4>
                ⏰ Office Timing
            </h4>

            <p>
                ${selectedService.timing}
            </p>


            <h4>
                💰 Estimated Fee
            </h4>

            <p>
                ${selectedService.fee}
            </p>


            <h4>
                📅 Processing Time
            </h4>

            <p>
                ${selectedService.processingDays}
            </p>


            <h4>
                📋 Process
            </h4>

            <ol>
                ${steps}
            </ol>


            <h4>
                ⚠️ Common Mistakes
            </h4>

            <ul>
                ${mistakes}
            </ul>

        `;


        nextButton.disabled = false;

    }
);


// ==========================================
// NEXT BUTTON
// ==========================================

nextButton.addEventListener(
    "click",
    function () {


        if (!selectedService) {

            return;

        }


        // Save selected service

        localStorage.setItem(
            "selectedService",
            JSON.stringify(
                selectedService
            )
        );


        // Save selected office

        localStorage.setItem(
            "selectedOffice",
            officeSelect.value
        );


        // Go to next page

        window.location.href =
            "service-details.html";

    }
);


// ==========================================
// START
// ==========================================

loadServices();