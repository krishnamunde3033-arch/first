/* WEB-110: Display the next departure using Indian Standard Time and HH:MM. */
(function () {
  'use strict';

  var townOutput = document.getElementById('nf-r1');
  var islandOutput = document.getElementById('nf-r2');
  if (!townOutput || !islandOutput) return;

  function getIndiaClock() {
    var parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(new Date());
    var result = {};
    parts.forEach(function (part) {
      result[part.type] = part.value;
    });
    return result;
  }

  function pad2(value) {
    return String(value).padStart(2, '0');
  }

  function nextDeparture(times, nowMinutes) {
    for (var i = 0; i < times.length; i += 1) {
      var pieces = times[i].split(':');
      var departureMinutes = Number(pieces[0]) * 60 + Number(pieces[1]);
      if (departureMinutes >= nowMinutes)
        return pad2(pieces[0]) + ':' + pad2(pieces[1]);
    }
    return '--:--';
  }

  function updateNextBoats() {
    var clock = getIndiaClock();
    var day = clock.weekday;
    var nowMinutes = Number(clock.hour) * 60 + Number(clock.minute);

    // Timetable is Monday to Saturday. Sunday departures are posted at the jetties.
    if (day === 'Sun') {
      townOutput.textContent = '--:--';
      islandOutput.textContent = '--:--';
      return;
    }

    var townTimes = [];
    for (var minutes = 5 * 60 + 30; minutes <= 21 * 60 + 30; minutes += 30) {
      townTimes.push(pad2(Math.floor(minutes / 60)) + ':' + pad2(minutes % 60));
    }

    var islandTimes = [];
    // The 05:40 Island Line boat runs Monday-Thursday and Saturday, not Friday.
    if (day !== 'Fri') islandTimes.push('05:40');
    for (var hour = 6; hour <= 18; hour += 1) {
      islandTimes.push(pad2(hour) + ':40');
    }

    townOutput.textContent = nextDeparture(townTimes, nowMinutes);
    islandOutput.textContent = nextDeparture(islandTimes, nowMinutes);
  }

  updateNextBoats();
  window.setInterval(updateNextBoats, 30000);
})();
