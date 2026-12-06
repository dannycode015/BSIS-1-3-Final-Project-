$(document).ready(function () {
    if (localStorage.getItem("isAdminLoggedIn") !== "true") {
        window.location.href = "adminlogin.html";
    }

    $("#logout-btn").on("click", function () {
        localStorage.removeItem("isAdminLoggedIn");
        window.location.href = "adminlogin.html";
    });

    $('.container-counter').show();
    $('.container-record').hide();

    $("#btn-record").on('click', function () {
        $('.container-counter').hide();
        $('.container-record').show();
        renderAdminData();
    });

    $("#btn-counter").on('click', function () {
        $('.container-counter').show();
        $('.container-record').hide();
    });

    let currentTicketId = null;

    function getRecords() {
        return JSON.parse(localStorage.getItem('queueRecords')) || [];
    }

    function saveRecords(records) {
        localStorage.setItem('queueRecords', JSON.stringify(records));
        renderAdminData();
    }

    function renderAdminData() {
        let records = getRecords();
        let selectedCounter = $('#counterSelect').val();

        let activeTickets = records.find(r => r.status === "Serving" && r.counter === selectedCounter);
        if (activeTickets) {
            currentTicketId = activeTickets.id;
            $(".admin-cs-service h1").text(activeTickets.queueNumber);
            $(".admin-counter h1").text(selectedCounter);
        } else {
            currentTicketId = null;
            $(".admin-cs-service h1").text("---");
            $(".admin-counter h1").text(selectedCounter ? selectedCounter : "---");
        }

        let nextWaiting = records.find(r => r.status === "Waiting");
        $("div.next-queue").text(nextWaiting ? nextWaiting.queueNumber : "---");

        let $tbody = $("#recordTableBody");
        $tbody.empty();

        $.each(records.slice().reverse(), function (index, item) {
            $tbody.append(`
                <tr>
                    <td>${item.time}</td>
                    <td>${item.queueNumber}</td>
                    <td>${item.service}</td>
                    <td>${item.status}</td>
                    <td>${item.counter !== "---" ? "counter " + item.counter : "---"}</td>
                </tr>
           `);
        });
    }

    $('#counterSelect').on('change', function () {
        renderAdminData();
    });
    $("#call-next").on('click', function () {
        let selectedCounter = $('#counterSelect').val();
        if (!selectedCounter) {
            alert("Please select a counter first.");
            return;
        }

        let records = getRecords();

       records.forEach(r => {
            if (r.status === "Serving") {
                r.status = "Completed";
            }
        });

        let nextTicket = records.find(r => r.status === "Waiting");
        if (!nextTicket) {
            alert("No waiting tickets available.");
            saveRecords(records);
            return;
        }


        nextTicket.status = "Serving";
        nextTicket.counter = selectedCounter;
        saveRecords(records);
    });

    $("#update-status").on('click', function () {
        let selectedCounter = $('#counterSelect').val();
        if (!selectedCounter) {
            alert("Please select a counter first.");
            return;
        }

        let records = getRecords();
        let activeTicket = records.find(r => r.status === "Serving" && r.counter === selectedCounter);
        
        if (!activeTicket) {
            alert("No active ticket on this counter.");
            return;
        }

        activeTicket.status = "Completed";
        saveRecords(records);
    });
    $("#cancel-ticket").on('click', function () {
        let selectedCounter = $('#counterSelect').val();
        if (!selectedCounter) {
            alert("Please select a counter first.");
            return;
        }
        
        let records = getRecords();
        let activeTicket = records.find(r => r.status === "Serving" && r.counter === selectedCounter);  

        if (!activeTicket) {
            alert("No active serving ticket to cancel.");
            return;
        }

        activeTicket.status = "Cancelled";
        saveRecords(records);
    });

    $(window).on('storage', function (e) {
        if (e.originalEvent.key === 'queueRecords') {
            renderAdminData();
        }
    });

    renderAdminData();
});
