$(document).ready(function () {

    function updateDateTime() {
        const now = new Date();

        const options = {
            month: "short",
            day: "numeric",
            year: "numeric"
        };

        $("#liveDate").text(
            now.toLocaleDateString("en-US", options)
        );

        $("#liveTime").text(
            now.toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
                second: "2-digit",
                hour12: true
            })
        );
    }

    updateDateTime();
    setInterval(updateDateTime, 1000);

    $("#userPage").show();
    $("#queuePage").hide();

    let selectedPrefix = "";
    let selectedService = "";



    function getTodayDate() {
        const now = new Date();

        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }


    function getRecords() {
        try {
            const records = JSON.parse(
                localStorage.getItem("queueRecords")
            );

            return Array.isArray(records) ? records : [];

        } catch (error) {
            console.error("Error reading queue records:", error);
            return [];
        }
    }


    $(".serviceBox").on("click", function () {

        $(".serviceBox").removeClass("active");

        $(this).addClass("active");

        selectedPrefix = String($(this).data("prefix"));

        selectedService = $(this).find("label").text().trim();

    });

    function generateQueueNumber(prefix) {

        const records = getRecords();
        const today = getTodayDate();

        const serviceRecords = records.filter(function (record) {

            return record.date === today &&
                record.queueNumber &&
                record.queueNumber.startsWith(prefix + "-");

        });

        let highestNumber = 0;

        serviceRecords.forEach(function (record) {

            const number = parseInt(
                record.queueNumber.split("-")[1],
                10
            );

            if (!isNaN(number) && number > highestNumber) {
                highestNumber = number;
            }

        });

        const nextNumber = highestNumber + 1;

        return prefix + "-" + String(nextNumber).padStart(3, "0");
    }

    $("#btn").on("click", function () {

        if (!selectedPrefix || !selectedService) {
            alert("Please select a service.");
            return;
        }

        const queueRecords = getRecords();

        const finalQueueNumber = generateQueueNumber(
            selectedPrefix
        );

        const now = new Date();

        const currentTime = now.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
        });

        const newRecord = {
            id: Date.now(),
            date: getTodayDate(),
            queueNumber: finalQueueNumber,
            service: selectedService,
            time: currentTime,
            status: "Waiting",
            counter: "---"
        };

        queueRecords.push(newRecord);

        try {

            localStorage.setItem(
                "queueRecords",
                JSON.stringify(queueRecords)
            );

        } catch (error) {

            console.error("Error saving queue:", error);

            alert("Unable to save queue number. Please try again.");
            return;

        }

        $("#queueNumber").text(finalQueueNumber);

        $("#userPage").hide();
        $("#queuePage").show();

    });

    $("#btn2").on("click", function () {

        $("#userPage").show();
        $("#queuePage").hide();

        $(".serviceBox").removeClass("active");

        selectedPrefix = "";
        selectedService = "";

        $("#queueNumber").text("-----");

    });


    $("#printQueue").on("click", function () {

        const queueNumber = $("#queueNumber").text().trim();

        if (!queueNumber || queueNumber === "-----") {
            alert("No queue number to print.");
            return;
        }

        window.print();

    });

});
