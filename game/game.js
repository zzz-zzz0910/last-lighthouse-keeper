// The Last Lighthouse Keeper — a complete point-and-click game.
// One shore scene plus a lamp-room view, pure DOM + inline SVG, no network,
// no libraries. Mouse and keyboard play: Tab moves between hotspots,
// Enter uses one, Esc closes dialogue or steps back down the stairs.
//
// The puzzle: Maren's lamp is out and a ship is waiting offshore.
// Talk to Maren, find the brass key in the toolbox, open the lighthouse
// door, take the oil can from the drum, climb to the lamp room, oil the
// great lens and strike a match — and the beam comes back on.

(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };

  // ---------- state ----------
  var state = {
    talked: false,
    hasKey: false,
    doorOpen: false,
    hasOil: false,
    view: 'shore',   // 'shore' | 'lamp'
    oiled: false,
    lit: false,
    won: false
  };

  // ---------- dialogue ----------
  var speakerEl = $('speaker');
  var lineEl = $('line');
  var dialogueEl = $('dialogue');
  var againBtn = $('again');
  var objectiveEl = $('objective');

  function say(speaker, line) {
    speakerEl.textContent = speaker;
    lineEl.textContent = line;
    dialogueEl.classList.remove('hidden');
  }

  function setObjective(text) { objectiveEl.textContent = text; }

  // ---------- inventory ----------
  var KEY_SVG = '<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">'
    + '<circle cx="8" cy="13" r="5" fill="none" stroke="#e8c96a" stroke-width="2.5"/>'
    + '<path d="M12 13 h11 M20 13 v4 M24 13 v3" stroke="#e8c96a" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
    + '</svg>';
  var OIL_SVG = '<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">'
    + '<rect x="4" y="9" width="16" height="13" rx="3" fill="#a83a28" stroke="#6e2318" stroke-width="1.5"/>'
    + '<rect x="9" y="5" width="7" height="5" rx="2" fill="#6b543a"/>'
    + '<path d="M18 8 q5 -1 4 4" stroke="#6b543a" stroke-width="2.5" fill="none"/>'
    + '<path d="M6 14 h12" stroke="#6e2318" stroke-width="1.5"/>'
    + '</svg>';

  function renderInventory() {
    var keySlot = $('slot-key');
    var oilSlot = $('slot-oil');
    if (state.hasKey) {
      keySlot.classList.add('full');
      keySlot.innerHTML = KEY_SVG + '<span>Brass key</span>';
    } else {
      keySlot.classList.remove('full');
      keySlot.innerHTML = '<span>empty slot</span>';
    }
    if (state.hasOil) {
      oilSlot.classList.add('full');
      oilSlot.innerHTML = OIL_SVG + '<span>Oil can</span>';
    } else {
      oilSlot.classList.remove('full');
      oilSlot.innerHTML = '<span>empty slot</span>';
    }
  }

  // ---------- views ----------
  var lampview = $('lampview');
  var shoreHotspots = ['hs-lens-shore', 'hs-door', 'hs-maren', 'hs-cat', 'hs-logbook', 'hs-drum', 'hs-toolbox'];
  var lampHotspots = ['hs-lens', 'hs-match'];

  function setView(view) {
    state.view = view;
    lampview.classList.toggle('show', view === 'lamp');
    var showShore = view === 'shore';
    shoreHotspots.forEach(function (id) { $(id).style.display = showShore ? '' : 'none'; });
    lampHotspots.forEach(function (id) { $(id).style.display = showShore ? 'none' : ''; });
    $('backdown').style.display = showShore ? 'none' : '';
  }

  // ---------- win ----------
  function win() {
    state.lit = true;
    state.won = true;
    $('beam').classList.add('on');
    $('lampglow').classList.add('on');
    $('lampcore').classList.add('on');
    $('lamplens').classList.add('on');
    $('ship').classList.add('safe');
    setView('shore');
    say('Maren', 'There she blows — the beam\u2019s back, and the ship\u2019s turning safe. You did it, keeper.');
    setObjective('The light is back!');
    againBtn.classList.add('show');
  }

  function reset() {
    state.talked = false;
    state.hasKey = false;
    state.doorOpen = false;
    state.hasOil = false;
    state.oiled = false;
    state.lit = false;
    state.won = false;
    $('beam').classList.remove('on');
    $('lampglow').classList.remove('on');
    $('lampcore').classList.remove('on');
    $('lamplens').classList.remove('on');
    $('ship').classList.remove('safe');
    againBtn.classList.remove('show');
    setView('shore');
    renderInventory();
    setObjective('Talk to Maren');
    say('Maren', 'The lamp\u2019s out and the tide won\u2019t wait \u2014 help me bring the light back.');
  }

  // ---------- hotspot actions ----------
  function actMaren() {
    if (!state.talked) {
      state.talked = true;
      say('Maren', 'The lamp\u2019s out and the tide won\u2019t wait \u2014 help me bring the light back. '
        + 'The key\u2019s in the toolbox by the cottage door, and there\u2019s oil in the drum. Mind the logbook too.');
      setObjective('Find the brass key');
    } else if (!state.hasKey) {
      say('Maren', 'The brass key\u2019s in the toolbox by the cottage door. It\u2019s the only one that fits.');
    } else if (!state.doorOpen) {
      say('Maren', 'Key in hand \u2014 good. Now the lighthouse door, and mind the stairs. They creak something awful.');
      setObjective('Open the lighthouse door');
    } else if (!state.hasOil) {
      say('Maren', 'The drum by the cottage holds the lamp oil. Take the can, then climb up to the lens.');
      setObjective('Take the oil can');
    } else if (!state.won) {
      say('Maren', 'Up you go, then. Oil the lens, strike the match \u2014 and don\u2019t look straight into it when it catches.');
      setObjective('Climb to the lamp room');
    } else {
      say('Maren', 'The beam\u2019s sweeping, the ship\u2019s safe, and the kettle\u2019s on. Stay a while, keeper.');
    }
  }

  function actCat() {
    say('Ginger cat', 'The ginger cat purrs and butts its head against your hand. '
      + 'It knows the way up the tower, of course. Cats always do.');
  }

  function actLogbook() {
    say('Logbook', 'Maren\u2019s logbook, in a careful hand: \u201CLamp oil low. Matches in the lamp room. '
      + 'Key in the toolbox by the cottage door. Wind north-east, ship due before dark.\u201D');
  }

  function actToolbox() {
    if (state.hasKey) {
      say('You', 'The toolbox is empty now, bar a rag and a spare wick. The key\u2019s already in your pocket.');
      return;
    }
    state.hasKey = true;
    renderInventory();
    say('You', 'Inside the toolbox: a brass key, still warm from the cottage fire.');
    setObjective('Open the lighthouse door');
  }

  function actDoor() {
    if (!state.doorOpen) {
      if (!state.hasKey) {
        say('You', 'Locked tight. The brass key must be about somewhere \u2014 Maren keeps it in the toolbox.');
        return;
      }
      state.doorOpen = true;
      say('You', 'The key turns with a rusty groan. The lighthouse door swings open, and cold stair-air breathes out.');
      setObjective(state.hasOil ? 'Climb to the lamp room' : 'Take the oil can');
      return;
    }
    setView('lamp');
    say('Maren', state.oiled
      ? 'The lens is oiled and waiting. Strike the match, keeper \u2014 one good flame is all it takes.'
      : 'The lamp room. The great lens hangs dry and dark above you. It needs oil before any flame will catch.');
    setObjective(state.oiled ? 'Strike the match' : 'Oil the great lens');
  }

  function actDrum() {
    if (state.hasOil) {
      say('You', 'The drum\u2019s nearly empty now. What you carry will do \u2014 the lens only needs a little.');
      return;
    }
    state.hasOil = true;
    renderInventory();
    say('You', 'You take the oil can. It\u2019s heavy, and it sloshes. Good.');
    setObjective(state.doorOpen ? 'Climb to the lamp room' : 'Open the lighthouse door');
  }

  function actLensShore() {
    say('You', 'The lamp room is dark as a held breath. You\u2019ll have to climb up to reach the lens \u2014 through the door below.');
  }

  function actLens() {
    if (state.won) {
      say('Maren', 'The beam is lit and sweeping. Best not to stare straight into it now.');
      return;
    }
    if (!state.oiled) {
      if (!state.hasOil) {
        say('You', 'The great lens is dry and dark. It needs lamp oil first \u2014 there\u2019s a can in the drum by the cottage.');
        return;
      }
      state.oiled = true;
      say('You', 'You pour the oil in, slow and steady. The wick drinks it up, and the lens smells faintly of the sea.');
      setObjective('Strike the match');
      return;
    }
    say('You', 'The lens is oiled and ready. All it wants now is a flame \u2014 the matchbox is on the sill.');
  }

  function actMatch() {
    if (state.won) return;
    if (!state.oiled) {
      say('You', 'No oil in the lamp yet. A match would only burn your fingers \u2014 oil the lens first.');
      return;
    }
    say('You', 'The match flares \u2014 the wick catches \u2014 light floods the lens!');
    setTimeout(win, 900);
  }

  // ---------- wiring ----------
  var actions = {
    'hs-maren': actMaren,
    'hs-cat': actCat,
    'hs-logbook': actLogbook,
    'hs-toolbox': actToolbox,
    'hs-door': actDoor,
    'hs-drum': actDrum,
    'hs-lens-shore': actLensShore,
    'hs-lens': actLens,
    'hs-match': actMatch
  };
  Object.keys(actions).forEach(function (id) {
    $(id).addEventListener('click', actions[id]);
  });
  $('backdown').addEventListener('click', function () {
    setView('shore');
    say('Maren', state.won
      ? 'The beam\u2019s sweeping, the ship\u2019s safe, and the kettle\u2019s on. Stay a while, keeper.'
      : 'Down the spiral stair, back to the dusk and the gulls. The lamp room waits above.');
  });
  againBtn.addEventListener('click', reset);

  // Clicking empty sea or sky gets a gentle in-character line, never silence.
  $('scene').addEventListener('click', function () {
    if (state.won) return;
    say('You', 'The ship waits out there in the dark, and the rocks don\u2019t. Best hurry the light along.');
  });

  // ---------- keyboard ----------
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      if (state.view === 'lamp') {
        setView('shore');
        say('Maren', 'Down the spiral stair, back to the dusk and the gulls. The lamp room waits above.');
      } else {
        dialogueEl.classList.add('hidden');
      }
      return;
    }
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    var visible = (state.view === 'shore' ? shoreHotspots : lampHotspots)
      .map(function (id) { return $(id); });
    var index = visible.indexOf(document.activeElement);
    if (index === -1) { visible[0].focus(); event.preventDefault(); return; }
    var next = event.key === 'ArrowRight'
      ? (index + 1) % visible.length
      : (index - 1 + visible.length) % visible.length;
    visible[next].focus();
    event.preventDefault();
  });

  // ---------- screenshot staging ----------
  // ?shot=start|mid|lamp|end plays the real rules forward to a fixed frame,
  // so each screenshot is a real render of the game's own code at that state.
  function stageShot(name) {
    reset();
    if (name === 'start') return;
    actMaren();
    actToolbox();
    actDrum();
    if (name === 'mid') {
      actDoor();
      setView('shore');
      say('Maren', 'The door\u2019s open and the oil\u2019s in hand. Up the stairs, keeper \u2014 the lens is waiting.');
      setObjective('Climb to the lamp room');
      return;
    }
    actDoor(); // opens the door
    actDoor(); // climbs the stairs to the lamp room
    if (name === 'lamp') {
      actLens(); // pours the oil
      say('Maren', 'The lens is oiled and ready. Strike the match \u2014 one good flame is all it takes.');
      setObjective('Strike the match');
      return;
    }
    if (name === 'end') {
      actLens(); // pours the oil
      actMatch(); // strikes the match, then win() runs on its timer
      return;
    }
  }

  // ---------- boot ----------
  renderInventory();
  setView('shore');
  var params = new URLSearchParams(window.location.search);
  var shot = params.get('shot');
  if (shot) {
    stageShot(shot);
  } else {
    say('Maren', 'The lamp\u2019s out and the tide won\u2019t wait \u2014 help me bring the light back.');
  }
})();
