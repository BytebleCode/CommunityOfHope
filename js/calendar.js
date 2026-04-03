/* ========================================
   Calendar — Community of Hope
   ======================================== */

(function () {
  'use strict';

  var MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // --- Events Data ---
  // Recurring events generated dynamically + specific one-off events
  var specificEvents = [
    // April 2026
    { date: '2026-04-11', title: 'Community Hot Chocolate & Warmth Drive', time: '10:00 AM – 1:00 PM', type: 'community', desc: 'Free hot chocolate and warm clothing distribution for community members.' },
    { date: '2026-04-18', title: 'Volunteer Orientation', time: '9:00 AM – 11:00 AM', type: 'volunteer', desc: 'New volunteer orientation and training session. Learn how to get involved.' },
    { date: '2026-04-22', title: 'Earth Day Community Cleanup', time: '8:00 AM – 12:00 PM', type: 'community', desc: 'Join us for a neighborhood cleanup around the facility and surrounding blocks.' },
    { date: '2026-04-25', title: 'Spring Fundraiser Dinner', time: '6:00 PM – 9:00 PM', type: 'fundraiser', desc: 'Annual spring fundraiser dinner. Tickets available at the front desk or by phone.' },

    // May 2026
    { date: '2026-05-03', title: 'Community Meal — First Saturday', time: '11:00 AM – 1:00 PM', type: 'community', desc: 'Open community meal prepared by local church volunteers.' },
    { date: '2026-05-10', title: 'Mother\'s Day Brunch', time: '9:00 AM – 12:00 PM', type: 'community', desc: 'Special Mother\'s Day brunch for guests and community members.' },
    { date: '2026-05-16', title: 'Volunteer Appreciation Day', time: '2:00 PM – 4:00 PM', type: 'volunteer', desc: 'Celebrating our 100+ weekly volunteers with refreshments and awards.' },
    { date: '2026-05-20', title: 'Job Skills Workshop', time: '10:00 AM – 12:00 PM', type: 'program', desc: 'Resume building and interview skills workshop at Welcome Central.' },
    { date: '2026-05-30', title: 'Memorial Day Cookout', time: '11:00 AM – 2:00 PM', type: 'community', desc: 'Community cookout celebrating Memorial Day. All are welcome.' },

    // June 2026
    { date: '2026-06-06', title: 'Community Meal — First Saturday', time: '11:00 AM – 1:00 PM', type: 'community', desc: 'Open community meal prepared by local church volunteers.' },
    { date: '2026-06-13', title: 'Health & Wellness Fair', time: '9:00 AM – 2:00 PM', type: 'program', desc: 'Free health screenings, dental checkups, and wellness resources.' },
    { date: '2026-06-20', title: 'Volunteer Orientation', time: '9:00 AM – 11:00 AM', type: 'volunteer', desc: 'New volunteer orientation and training session.' },
    { date: '2026-06-27', title: 'Summer Supply Drive', time: '10:00 AM – 3:00 PM', type: 'fundraiser', desc: 'Collecting sunscreen, water bottles, hats, and summer essentials.' },

    // July 2026
    { date: '2026-07-04', title: 'Independence Day Celebration', time: '11:00 AM – 3:00 PM', type: 'community', desc: 'Fourth of July celebration with a special lunch and activities.' },
    { date: '2026-07-11', title: 'Community Meal — Second Saturday', time: '11:00 AM – 1:00 PM', type: 'community', desc: 'Open community meal prepared by local volunteers.' },
    { date: '2026-07-15', title: 'Financial Literacy Class', time: '10:00 AM – 12:00 PM', type: 'program', desc: 'Budgeting and financial planning class at Welcome Central.' },
    { date: '2026-07-25', title: 'Back-to-School Supply Drive', time: '9:00 AM – 4:00 PM', type: 'fundraiser', desc: 'Collecting backpacks and school supplies for families in need.' },

    // August 2026
    { date: '2026-08-01', title: 'Community Meal — First Saturday', time: '11:00 AM – 1:00 PM', type: 'community', desc: 'Open community meal prepared by local church volunteers.' },
    { date: '2026-08-08', title: 'Volunteer Orientation', time: '9:00 AM – 11:00 AM', type: 'volunteer', desc: 'New volunteer orientation and training session.' },
    { date: '2026-08-15', title: 'Document Assistance Day', time: '10:00 AM – 2:00 PM', type: 'program', desc: 'Help obtaining personal IDs, birth certificates, and other documents.' },
    { date: '2026-08-22', title: 'End of Summer Bash', time: '11:00 AM – 3:00 PM', type: 'community', desc: 'End of summer celebration with games, food, and music.' },
  ];

  // Generate recurring daily events for Day Center
  function getEventsForDate(dateStr) {
    var events = [];
    var d = new Date(dateStr + 'T12:00:00');
    var dayOfWeek = d.getDay();

    // Day Center — every day
    events.push({
      date: dateStr,
      title: 'Day Center Open',
      time: '6:30 AM – 3:00 PM',
      type: 'program',
      desc: 'Breakfast 6:45–9:00 AM, Lunch 11:30 AM–12:30 PM.'
    });

    // Welcome Central — Mon-Thu (1-4)
    if (dayOfWeek >= 1 && dayOfWeek <= 4) {
      events.push({
        date: dateStr,
        title: 'Welcome Central Open',
        time: '10:00 AM – 3:00 PM',
        type: 'program',
        desc: 'Intake services, job skills assistance, document help.'
      });
    }

    // Night Shelter — every day
    events.push({
      date: dateStr,
      title: 'Night Shelter',
      time: 'Overnight',
      type: 'program',
      desc: 'Emergency overnight shelter. Contact for availability.'
    });

    // Add specific events for this date
    for (var i = 0; i < specificEvents.length; i++) {
      if (specificEvents[i].date === dateStr) {
        events.push(specificEvents[i]);
      }
    }

    return events;
  }

  function hasSpecificEvent(dateStr) {
    for (var i = 0; i < specificEvents.length; i++) {
      if (specificEvents[i].date === dateStr) return true;
    }
    return false;
  }

  // --- State ---
  var today = new Date();
  var currentMonth = today.getMonth();
  var currentYear = today.getFullYear();

  // --- DOM ---
  var calBody = document.getElementById('cal-body');
  var calTitle = document.getElementById('cal-title');
  var prevBtn = document.getElementById('prev-month');
  var nextBtn = document.getElementById('next-month');
  var eventPanel = document.getElementById('event-panel');
  var eventPanelDate = document.getElementById('event-panel-date');
  var eventPanelList = document.getElementById('event-panel-list');
  var upcomingList = document.getElementById('upcoming-list');

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function formatDateStr(y, m, d) {
    return y + '-' + pad(m + 1) + '-' + pad(d);
  }

  function renderCalendar() {
    calTitle.textContent = MONTHS[currentMonth] + ' ' + currentYear;

    var firstDay = new Date(currentYear, currentMonth, 1).getDay();
    var daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    var html = '';

    // Empty cells before first day
    for (var i = 0; i < firstDay; i++) {
      html += '<div class="cal__cell cal__cell--empty"></div>';
    }

    // Day cells
    for (var d = 1; d <= daysInMonth; d++) {
      var dateStr = formatDateStr(currentYear, currentMonth, d);
      var isToday = (d === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear());
      var hasEvent = hasSpecificEvent(dateStr);

      var classes = 'cal__cell';
      if (isToday) classes += ' cal__cell--today';
      if (hasEvent) classes += ' cal__cell--has-event';

      html += '<div class="' + classes + '" data-date="' + dateStr + '">';
      html += '<div class="cal__cell-number">' + d + '</div>';

      if (hasEvent) {
        html += '<div class="cal__cell-events">';
        var dayEvents = [];
        for (var j = 0; j < specificEvents.length; j++) {
          if (specificEvents[j].date === dateStr) dayEvents.push(specificEvents[j]);
        }
        for (var k = 0; k < Math.min(dayEvents.length, 2); k++) {
          html += '<span class="cal__event-dot cal__event-dot--' + dayEvents[k].type + '">' + dayEvents[k].title + '</span>';
        }
        if (dayEvents.length > 2) {
          html += '<span class="cal__event-dot" style="color:#999;">+' + (dayEvents.length - 2) + ' more</span>';
        }
        html += '</div>';
      }

      html += '</div>';
    }

    calBody.innerHTML = html;

    // Attach click handlers
    var cells = calBody.querySelectorAll('.cal__cell[data-date]');
    cells.forEach(function (cell) {
      cell.addEventListener('click', function () {
        showEventPanel(cell.getAttribute('data-date'));
      });
    });
  }

  function showEventPanel(dateStr) {
    var events = getEventsForDate(dateStr);
    var d = new Date(dateStr + 'T12:00:00');
    var dayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][d.getDay()];
    eventPanelDate.textContent = dayName + ', ' + MONTHS[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();

    var html = '';
    for (var i = 0; i < events.length; i++) {
      var e = events[i];
      var cardClass = 'event-card';
      if (e.type !== 'program') cardClass += ' event-card--' + e.type;
      html += '<div class="' + cardClass + '">';
      html += '<h4>' + e.title + '</h4>';
      html += '<div class="event-card__time">' + e.time + '</div>';
      html += '<div class="event-card__desc">' + e.desc + '</div>';
      html += '</div>';
    }

    eventPanelList.innerHTML = html;
    eventPanel.classList.add('active');
    eventPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function renderUpcoming() {
    // Show next 5 specific events from today
    var todayStr = formatDateStr(today.getFullYear(), today.getMonth(), today.getDate());
    var upcoming = specificEvents
      .filter(function (e) { return e.date >= todayStr; })
      .sort(function (a, b) { return a.date < b.date ? -1 : 1; })
      .slice(0, 5);

    var html = '';
    for (var i = 0; i < upcoming.length; i++) {
      var e = upcoming[i];
      var d = new Date(e.date + 'T12:00:00');
      var monthShort = MONTHS[d.getMonth()].substring(0, 3).toUpperCase();
      var day = d.getDate();

      html += '<div class="upcoming__item">';
      html += '<div class="upcoming__date-box"><div class="month">' + monthShort + '</div><div class="day">' + day + '</div></div>';
      html += '<div class="upcoming__details">';
      html += '<h4>' + e.title + '</h4>';
      html += '<div class="time">' + e.time + '</div>';
      html += '<div class="desc">' + e.desc + '</div>';
      html += '</div></div>';
    }

    if (upcoming.length === 0) {
      html = '<p style="text-align:center; color:#666;">No upcoming events at this time. Check back soon!</p>';
    }

    upcomingList.innerHTML = html;
  }

  // --- Navigation ---
  prevBtn.addEventListener('click', function () {
    currentMonth--;
    if (currentMonth < 0) { currentMonth = 11; currentYear--; }
    eventPanel.classList.remove('active');
    renderCalendar();
  });

  nextBtn.addEventListener('click', function () {
    currentMonth++;
    if (currentMonth > 11) { currentMonth = 0; currentYear++; }
    eventPanel.classList.remove('active');
    renderCalendar();
  });

  // --- Init ---
  renderCalendar();
  renderUpcoming();

})();
