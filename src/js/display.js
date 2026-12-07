$(document).ready(function () {
  function updateDateTime() {
    const now = new Date();

    const months = ["Jan", "feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    let month = months[now.getMonth()];
    let day = now.getDate();
    let year = now.getFullYear();
    let finalDate = `${month} ${day},${year}`;

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let ampm = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12;
    hours = hours ? hours : 12;

    minutes = String(minutes).padStart(2, '0');
    seconds = String(seconds).padStart(2, '0');

    let finalTime = `${hours}:${minutes}:${seconds} ${ampm}`;

    $('#liveDate').text(finalDate)
    $('#liveTime').text(finalTime);
  }

  updateDateTime();

  setInterval(updateDateTime, 1000);

  $("#close-btn").on('click', function (e) {
    e.preventDefault();
    window.close();

    window.location.href = "admin.html";
  });

  function updateDisplay() {
    let records = JSON.parse(localStorage.getItem('queueRecords')) || [];
    let servingList = records.filter(r => r.status === "Serving");
    let latestServing = servingList[servingList.length - 1];

    if (latestServing) {
      $(".display-serving h1").text(latestServing.queueNumber);
      $(".display-counter h1").text(latestServing.counter);
    } else {
      $(".display-serving h1").text("---");
      $(".display-counter h1").text("---");
    }

    let waitingList = records.filter(r => r.status === "Waiting");

    $(".display-next .next").each(function (index) {
      $(this).text(waitingList[index] ? waitingList[index].queueNumber : "---");
    });

    $(".display-waiting .waiting").each(function (index) {
      let nextIndex = index + 3;
      $(this).text(waitingList[nextIndex] ? waitingList[nextIndex].queueNumber : "---");
    });
  }

  $(window).on('storage', function (e) {
    if (e.originalEvent.key === 'queueRecords') {
      updateDisplay();
    } 
  });

  updateDisplay();
});
