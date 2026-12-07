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
  /*updateDigitalSeconds();*/

});

$(document).ready(function () {

$('#userPage').show();
  $('#queuePage').hide();

  $("#btn2").on('click', function () {

    $("#userPage").show();
    $("#queuePage").hide();
  });

  let selectedPrefix = "";
let selectedService = "";

$('.serviceBox').click(function () {

    $('.serviceBox').removeClass('active');
    $(this).addClass('active');

    selectedPrefix = $(this).data('prefix');
    selectedService = $(this).find('label').text();

});

function generateQueueNumber(prefix) {

    let records = JSON.parse(localStorage.getItem('queueRecords')) || [];

    let serviceRecords = records.filter(function (record) {
        return record.queueNumber.startsWith(prefix + "-");
    });

    let nextNumber = serviceRecords.length + 1;

    return prefix + "-" + String(nextNumber).padStart(3, '0');
}

$('#btn').click(function () {

    if (selectedPrefix === "") {
        alert("Please select a service");
        return;
    }

    let finalQueueNumber = generateQueueNumber(selectedPrefix);

    let queueRecords = JSON.parse(localStorage.getItem('queueRecords')) || [];

    let currentTime = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });

    queueRecords.push({
        id: Date.now(),
        queueNumber: finalQueueNumber,
        service: selectedService.trim(),
        time: currentTime,
        status: "Waiting",
        counter: "---"
    });

    localStorage.setItem('queueRecords', JSON.stringify(queueRecords));

    $('#queueNumber').text(finalQueueNumber);

    $('#userPage').hide();
    $('#queuePage').show();

});

$('#printQueue').on('click', function () {
    const queueNumber = $('#queueNumber').text();

    if (!queueNumber || queueNumber === '-----') {
        alert("No queue number to print.");
        return;
    }

    window.print();
})

});
