$(document).ready(function () {


  function updateDateTime() {

    const now = new Date();

    $("#liveDate").text(
      now.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      })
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

      console.error("Error reading records:", error);
      return [];

    }

  }

function updateDisplay() {

    const today = getTodayDate();
    const records = getRecords();

    const todayRecords = records.filter(function (record) {
        return record.date === today;
    });

    const servingList = todayRecords.filter(function (record) {

        return record.status === "Serving" &&
            record.counter &&
            record.counter !== "---";

    });

    const latestServing = servingList.length > 0
        ? servingList[servingList.length - 1]
        : null;

    if (latestServing) {

        $("#display-queueNum").text(latestServing.queueNumber);
        $(".display-counter h1").text(latestServing.counter);

    } else {

        $("#display-queueNum").text("---");
        $(".display-counter h1").text("---");

    }

  
    const waitingList = todayRecords.filter(function (record) {
        return record.status === "Waiting";
    });

    $(".display-next .next").each(function (index) {
        $(this).text(
            waitingList[index]
                ? waitingList[index].queueNumber
                : "---"
        );
    });

    $(".display-waiting .waiting").each(function (index) {
        const ticket = waitingList[index + 3];

        $(this).text(
            ticket ? ticket.queueNumber : "---"
        );
    });

}




    $("#close-btn").on("click", function (e) {

      e.preventDefault();

      window.location.href = "admin.html";

    });

    $(window).on("storage", function (e) {

      if (e.originalEvent &&
        e.originalEvent.key === "queueRecords") {

        updateDisplay();

      }

    });


    updateDisplay();

    setInterval(updateDisplay, 1000);

  });
