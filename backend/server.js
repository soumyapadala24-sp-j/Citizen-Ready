// =====================================================
// CITIZEN READY BACKEND
// SERVICES + OCR
// =====================================================

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const Tesseract = require("tesseract.js");

const serviceData = require("./serviceData");

const app = express();


// =====================================================
// MIDDLEWARE
// =====================================================

app.use(cors());

app.use(
    express.json({
        limit: "15mb"
    })
);


// =====================================================
// CONFIGURATION
// =====================================================

const PORT = 5001;


// =====================================================
// MULTER
// Keep uploaded files in memory.
// We do NOT permanently save documents yet.
// =====================================================

const upload = multer({

    storage: multer.memoryStorage(),

    limits: {
        fileSize: 10 * 1024 * 1024
    }

});


// =====================================================
// OCR WORKER
// Created lazily when first OCR request arrives.
// =====================================================

let ocrWorker = null;

let ocrWorkerPromise = null;


// =====================================================
// GET /api/ocr-worker
// =====================================================

async function getOCRWorker() {

    if (ocrWorker) {
        return ocrWorker;
    }


    if (!ocrWorkerPromise) {

        ocrWorkerPromise =
            Tesseract.createWorker(
                "eng",
                1,
                {
                    logger: function (message) {

                        if (
                            message &&
                            message.status
                        ) {

                            console.log(
                                `OCR: ${message.status}` +
                                (
                                    typeof message.progress ===
                                    "number"
                                        ? ` ${Math.round(message.progress * 100)}%`
                                        : ""
                                )
                            );

                        }

                    }
                }
            )
            .then(
                function (worker) {

                    ocrWorker =
                        worker;

                    return worker;

                }
            );

    }


    return await ocrWorkerPromise;

}


// =====================================================
// HOME
// =====================================================

app.get(
    "/",
    function (req, res) {

        res.json({

            message:
                "Citizen Ready Backend is running!"

        });

    }
);


// =====================================================
// GET ALL SERVICES
// =====================================================

app.get(
    "/api/services",
    function (req, res) {

        res.json(
            serviceData
        );

    }
);


// =====================================================
// GET ONE SERVICE
// =====================================================

app.get(
    "/api/services/:name",
    function (req, res) {

        const serviceName =
            req.params.name;


        const service =
            serviceData.find(
                function (item) {

                    return (
                        item.service
                            .toLowerCase() ===
                        serviceName
                            .toLowerCase()
                    );

                }
            );


        if (!service) {

            return res
                .status(404)
                .json({

                    message:
                        "Service not found"

                });

        }


        res.json(
            service
        );

    }
);


// =====================================================
// OCR ENDPOINT
//
// POST /api/ocr
//
// Form-data field name:
// document
//
// Optional:
// language = English
// =====================================================

app.post(
    "/api/ocr",
    upload.single("document"),
    async function (req, res) {

        try {

            console.log(
                "================================="
            );

            console.log(
                "OCR request received"
            );


            // -------------------------------------------------
            // CHECK FILE
            // -------------------------------------------------

            if (!req.file) {

                return res
                    .status(400)
                    .json({

                        success: false,

                        message:
                            "No document image was uploaded."

                    });

            }


            console.log(
                "File name:",
                req.file.originalname
            );


            console.log(
                "File type:",
                req.file.mimetype
            );


            console.log(
                "File size:",
                req.file.size,
                "bytes"
            );


            // -------------------------------------------------
            // PDF CHECK
            // -------------------------------------------------

            if (
                req.file.mimetype ===
                "application/pdf"
            ) {

                return res
                    .status(400)
                    .json({

                        success: false,

                        message:
                            "PDF OCR is not supported by this Tesseract.js image OCR endpoint yet. Please upload or scan an image."

                    });

            }


            // -------------------------------------------------
            // IMAGE CHECK
            // -------------------------------------------------

            if (
                !req.file.mimetype.startsWith(
                    "image/"
                )
            ) {

                return res
                    .status(400)
                    .json({

                        success: false,

                        message:
                            "Please upload an image document."

                    });

            }


            // -------------------------------------------------
            // GET OCR WORKER
            // -------------------------------------------------

            console.log(
                "Preparing OCR engine..."
            );


            const worker =
                await getOCRWorker();


            console.log(
                "Running OCR..."
            );


            // -------------------------------------------------
            // RECOGNIZE TEXT
            // -------------------------------------------------

            const result =
                await worker.recognize(
                    req.file.buffer
                );


            const rawText =
                (
                    result &&
                    result.data &&
                    result.data.text
                )
                    ? result.data.text.trim()
                    : "";


            console.log(
                "OCR completed."
            );


            console.log(
                "Extracted text:"
            );

            console.log(
                rawText
            );


            // -------------------------------------------------
            // RESPONSE
            // -------------------------------------------------

            return res.json({

                success: true,

                message:
                    "Document processed successfully.",

                fileName:
                    req.file.originalname,

                fileType:
                    req.file.mimetype,

                text:
                    rawText

            });

        }

        catch (error) {

            console.error(
                "OCR ERROR:"
            );

            console.error(
                error
            );


            return res
                .status(500)
                .json({

                    success: false,

                    message:
                        "OCR processing failed.",

                    error:
                        error.message

                });

        }

    }
);


// =====================================================
// START SERVER
// =====================================================

const server =
    app.listen(
        PORT,
        function () {

            console.log(
                "================================="
            );

            console.log(
                "Citizen Ready Backend Started!"
            );

            console.log(
                `Server running on http://localhost:${PORT}`
            );

            console.log(
                "Services API: /api/services"
            );

            console.log(
                "OCR API: POST /api/ocr"
            );

            console.log(
                "MongoDB temporarily bypassed."
            );

            console.log(
                "================================="

            );

        }
    );


// =====================================================
// CLEAN SHUTDOWN
// =====================================================

async function shutdown() {

    console.log(
        "\nShutting down Citizen Ready backend..."
    );


    try {

        if (ocrWorker) {

            console.log(
                "Closing OCR worker..."
            );

            await ocrWorker.terminate();

            ocrWorker =
                null;

        }

    }

    catch (error) {

        console.error(
            "OCR worker shutdown error:",
            error
        );

    }


    server.close(
        function () {

            console.log(
                "Server closed."
            );

            process.exit(
                0
            );

        }
    );

}


process.on(
    "SIGINT",
    shutdown
);


process.on(
    "SIGTERM",
    shutdown
);