function getBathValue() {
  var uiBathrooms = document.getElementsByName("uiBathrooms");
  for (var i = 0; i < uiBathrooms.length; i++) {
    if (uiBathrooms[i].checked) {
      return parseInt(uiBathrooms[i].value);
    }
  }
  return -1; // Invalid Value
}

function getBHKValue() {
  var uiBHK = document.getElementsByName("uiBHK");
  for (var i = 0; i < uiBHK.length; i++) {
    if (uiBHK[i].checked) {
      return parseInt(uiBHK[i].value);
    }
  }
  return -1; // Invalid Value
}

function onClickedEstimatePrice() {
  console.log("Estimate price button clicked");

  var sqft = document.getElementById("uiSqft");
  var bhk = getBHKValue();
  var bathrooms = getBathValue();
  var location = document.getElementById("uiLocations");
  var estPrice = document.getElementById("uiEstimatedPrice");

  // 🔴 IMPORTANT: NO /api, NO localhost — relative URL only
  var url = "/predict_home_price";

  $.post(url, {
      total_sqft: parseFloat(sqft.value),
      bhk: bhk,
      bath: bathrooms,
      location: location.value
  }, function(data, status) {
      console.log("Response:", data);

      if (data.estimated_price !== undefined) {
          estPrice.innerHTML = "<h2>" + data.estimated_price.toString() + " Lakh</h2>";
      } else {
          estPrice.innerHTML = "<h2>Error predicting price</h2>";
          console.error("Error:", data);
      }
  }).fail(function(err) {
      console.error("Request failed:", err);
      estPrice.innerHTML = "<h2>Request failed</h2>";
  });
}

function onPageLoad() {
  console.log("document loaded");

  // 🔴 IMPORTANT: NO /api, NO localhost — relative URL only
  var url = "/get_location_names";

  $.get(url, function(data, status) {
      console.log("got response for get_location_names request");

      if (data && data.locations) {
          var locations = data.locations;
          var uiLocations = document.getElementById("uiLocations");

          $('#uiLocations').empty();
          var opt = new Option("Choose a Location", "");
          $('#uiLocations').append(opt);

          for (var i = 0; i < locations.length; i++) {
              var opt = new Option(locations[i]);
              $('#uiLocations').append(opt);
          }
      }
  }).fail(function(err) {
      console.error("Failed to load locations:", err);
  });
}

window.onload = onPageLoad;
