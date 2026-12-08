$(document).ready(function () {


    if (localStorage.getItem("isAdminLoggedIn") !== "true") {

        window.location.href = "adminlogin.html";
        return;

    }


    $("#logout-btn").on("click", function () {

        localStorage.removeItem("isAdminLoggedIn");

        window.location.href = "adminlogin.html";

    });


    $(".container-counter").show();
    $(".container-record").hide();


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
    function saveRecords(records) {

        try {

            localStorage.setItem(
                "queueRecords",
                JSON.stringify(records)
            );

            renderAdminData();

        } catch (error) {

            console.error("Error saving records:", error);

            alert("Unable to save queue records.");

        }

    }


    $("#recordDate").val(getTodayDate());


    let currentTicketId = null;

function renderAdminData() {

    const records = getRecords();
    const today = getTodayDate();
    const selectedDate = $("#recordDate").val() || today;
    const selectedCounter = $("#counterSelect").val();

    const todayRecords = records.filter(function (record) {
        return record.date === today;
    });


    const activeTicket = todayRecords.find(function (record) {

        return record.status === "Serving" &&
            String(record.counter) === String(selectedCounter);

    });

    if (activeTicket) {

        currentTicketId = activeTicket.id;

        $(".admin-cs-service h1").text(
            activeTicket.queueNumber
        );

        $(".admin-counter h1").text(
            selectedCounter
        );

    } else {

        currentTicketId = null;

        $(".admin-cs-service h1").text("---");

        $(".admin-counter h1").text(
            selectedCounter || "---"
        );

    }

    const dailyRecords = records.filter(function (record) {
        return record.date === selectedDate;
    });

    const completedCustomers = dailyRecords.filter(function (record) {
        return record.status === "Completed";
    }).length;

    $("#completedCount").text(completedCustomers);

    const $tbody = $("#recordTableBody");

    $tbody.empty();

    dailyRecords.slice().reverse().forEach(function (item) {

        const $row = $("<tr>");

        $("<td>").text(item.time || "---").appendTo($row);
        $("<td>").text(item.queueNumber || "---").appendTo($row);
        $("<td>").text(item.service || "---").appendTo($row);
        $("<td>").text(item.status || "---").appendTo($row);

        $("<td>").text(
            item.counter !== "---"
                ? "Counter " + item.counter
                : "---"
        ).appendTo($row);

        $tbody.append($row);

    });

}



    $("#btn-record").on("click", function () {

        $(".container-counter").hide();

        $(".container-record").show();

        renderAdminData();

    });


    $("#btn-counter").on("click", function () {

        $(".container-counter").show();

        $(".container-record").hide();

        renderAdminData();

    });



    $("#counterSelect").on("change", function () {

        renderAdminData();

    });


    
    $("#recordDate").on("change", function () {

        renderAdminData();

    });

$("#call-next").on("click", function () {

    const selectedCounter = $("#counterSelect").val();

    if (!selectedCounter) {
        alert("Please select a counter first.");
        return;
    }

    const records = getRecords();
    const today = getTodayDate();

    const activeTicket = records.find(function (record) {
        return record.date === today &&
            record.status === "Serving" &&
            String(record.counter) === String(selectedCounter);
    });

    const nextTicket = records.find(function (record) {
        return record.date === today &&
            record.status === "Waiting";
    });

    if (activeTicket) {
        activeTicket.status = "Completed";
    }

    if (nextTicket) {

        nextTicket.status = "Serving";
        nextTicket.counter = selectedCounter;

    }

    saveRecords(records);

    if (!nextTicket) {
        alert("No waiting tickets available.");
    }

});


$("#update-status").on("click", function () {

    const selectedCounter = $("#counterSelect").val();

    if (!selectedCounter) {
        alert("Please select a counter first.");
        return;
    }

    const completed = completeServingTicket(selectedCounter);

    if (completed) {
        renderAdminData();
        alert("Queue successfully completed!");
    } else {
        alert("No active ticket on this counter.");
    }

});



    $("#cancel-ticket").on("click", function () {

        const selectedCounter = $("#counterSelect").val();


        if (!selectedCounter) {

            alert("Please select a counter first.");

            return;

        }


        const records = getRecords();

        const today = getTodayDate();


        const activeTicket = records.find(function (record) {

            return record.date === today &&
                record.status === "Serving" &&
                String(record.counter) === String(selectedCounter);

        });


        if (!activeTicket) {

            alert("No active serving ticket to cancel.");

            return;

        }


        activeTicket.status = "Cancelled";


        saveRecords(records);

    });


    $(window).on("storage", function (e) {

        if (e.originalEvent &&
            e.originalEvent.key === "queueRecords") {

            renderAdminData();

        }

    });

    renderAdminData();

    setInterval(function () {

        const today = getTodayDate();

        if ($("#recordDate").val() !== today) {

            $("#recordDate").val(today);

            renderAdminData();

        }

    }, 10000);

    setInterval(function () {

        renderAdminData();

    }, 1000);


function completeServingTicket(selectedCounter) {

    const records = getRecords();
    const today = getTodayDate();

    // Hanapin ang Serving ticket sa napiling counter
    const servingTicket = records.find(function (record) {

        return record.date === today &&
            record.status === "Serving" &&
            String(record.counter) === String(selectedCounter);

    });

    if (!servingTicket) {
        alert("Walang Serving ticket sa Counter " + selectedCounter);
        return false;
    }

    // Kunin ang queue number
    const queueNumber = servingTicket.queueNumber;

    // Palitan ang status
    servingTicket.status = "Completed";

    // I-save sa localStorage
    localStorage.setItem("queueRecords", JSON.stringify(records));

    alert(queueNumber + " ay Completed na.");

    return true;
}


});
