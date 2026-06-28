document.addEventListener("DOMContentLoaded", function () {

  var toggle = document.getElementById("disclaimerToggle");
  var body   = document.getElementById("disclaimerBody");
  var chevron = document.getElementById("discChevron");

  toggle.addEventListener("click", function () {
    var isOpen = body.classList.contains("open");
    if (isOpen) {
      body.classList.remove("open");
      chevron.classList.remove("open");
    } else {
      body.classList.add("open");
      chevron.classList.add("open");
    }
  });

  var selectAll  = document.getElementById("selectAll");
  var checkboxes = document.querySelectorAll("#holdingsBody input[type='checkbox']");

  selectAll.addEventListener("change", function () {
    checkboxes.forEach(function (cb) {
      cb.checked = selectAll.checked;
      toggleRow(cb);
    });
  });

  checkboxes.forEach(function (cb) {
    cb.addEventListener("change", function () {
      toggleRow(cb);
      var allChecked = Array.from(checkboxes).every(function (c) { return c.checked; });
      selectAll.checked = allChecked;
    });
  });

  function toggleRow(cb) {
    var row = cb.closest("tr");
    if (cb.checked) {
      row.classList.add("row-checked");
    } else {
      row.classList.remove("row-checked");
    }
  }

});