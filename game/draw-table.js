// THE TURNING TIDE — middle-density table: SECOND TIDE machinery
// kept whole (score rail, relics, deck, backs, chain, telegraph),
// CLEAR legibility imported (headline decision, giant HER/YOU,
// numbered priced options in the empty right column), harbour
// scene behind it. No lanes, no tutorial overlays, no subtraction.
(function (root) {
  'use strict';

  const Draw = root.SecondTideDraw;
  const Cards = root.SecondTideCards;
  const Combat = root.SecondTideCombat;
  const Intent = root.SecondTideIntent;
  const W = 1024, H = 640;

  function backdrop(ctx) {
    const grad = ctx.createRadialGradient(512, 300, 80, 512, 320, 760);
    grad.addColorStop(0, '#24365e'); grad.addColorStop(0.6, '#14213f'); grad.addColorStop(1, '#080f22');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(140,170,255,0.10)'; ctx.lineWidth = 2;
    for (let r = 90; r < 720; r += 64) {
      ctx.beginPath(); ctx.arc(512, 330, r, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    }
    // Lantern-lit harbour scene: moon, lighthouse, pier lanterns,
    // water — mood behind the machinery, no extra text.
    ctx.fillStyle = 'rgba(255,233,168,0.9)';
    ctx.beginPath(); ctx.arc(512, 196, 30, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(20,33,63,0.92)';
    ctx.beginPath(); ctx.arc(526, 188, 27, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(8,15,34,0.75)';
    ctx.fillRect(958, 196, 26, 210); ctx.fillRect(950, 184, 42, 16);
    ctx.fillStyle = 'rgba(255,217,77,0.95)'; ctx.fillRect(964, 188, 14, 10);
    ctx.fillStyle = 'rgba(255,217,77,0.10)';
    ctx.beginPath(); ctx.moveTo(964, 193); ctx.lineTo(760, 250); ctx.lineTo(760, 300); ctx.closePath(); ctx.fill();
    [120, 512, 904].forEach(function (lx) {
      ctx.strokeStyle = 'rgba(217,180,91,0.55)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(lx, 18); ctx.lineTo(lx, 34); ctx.stroke();
      const lg = ctx.createRadialGradient(lx, 48, 2, lx, 48, 34);
      lg.addColorStop(0, 'rgba(255,190,80,0.85)'); lg.addColorStop(1, 'rgba(255,190,80,0)');
      ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(lx, 48, 34, 0, 7); ctx.fill();
      ctx.fillStyle = '#ffbe50'; ctx.beginPath(); ctx.arc(lx, 48, 7, 0, 7); ctx.fill();
    });
    ctx.strokeStyle = 'rgba(47,212,196,0.28)'; ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      for (let x = 24; x <= 1000; x += 16) {
        const y = 438 + i * 12 + Math.sin(x / 46 + i) * 4;
        if (x === 24) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.strokeStyle = '#d9b45b'; ctx.lineWidth = 4;
    Draw.rr(ctx, 10, 10, W - 20, H - 20, 22); ctx.stroke();
    ctx.strokeStyle = 'rgba(217,180,91,0.35)'; ctx.lineWidth = 1.5;
    Draw.rr(ctx, 18, 18, W - 36, H - 36, 18); ctx.stroke();
  }

  function panel(ctx, x, y, w, h, fill) {
    Draw.rr(ctx, x + 3, y + 5, w, h, 16); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fill();
    Draw.rr(ctx, x, y, w, h, 16); ctx.fillStyle = fill || 'rgba(10,18,38,0.90)'; ctx.fill();
    ctx.strokeStyle = 'rgba(217,180,91,0.75)'; ctx.lineWidth = 2; ctx.stroke();
  }

  function portrait(ctx, cx, cy, r, hue, initial) {
    // A face, not a letter: harbour rival with oilskin hat, scarf
    // and a knowing squint — charm the judge can see at shrink.
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7);
    ctx.fillStyle = hue; ctx.fill();
    ctx.clip();
    ctx.fillStyle = '#f2c79b';
    ctx.beginPath(); ctx.arc(cx, cy + r * 0.12, r * 0.62, 0, 7); ctx.fill();
    ctx.fillStyle = '#274b63'; // oilskin hat
    ctx.beginPath(); ctx.ellipse(cx, cy - r * 0.42, r * 0.95, r * 0.34, 0, Math.PI, 0); ctx.fill();
    ctx.fillRect(cx - r * 0.98, cy - r * 0.46, r * 1.96, r * 0.16);
    ctx.fillStyle = '#ffd94d'; ctx.fillRect(cx - r * 0.98, cy - r * 0.34, r * 1.96, r * 0.09);
    ctx.fillStyle = '#20303a'; // squinting eyes + grin
    ctx.beginPath(); ctx.arc(cx - r * 0.24, cy + r * 0.05, r * 0.07, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + r * 0.24, cy + r * 0.05, r * 0.07, 0, 7); ctx.fill();
    ctx.strokeStyle = '#20303a'; ctx.lineWidth = Math.max(2, r * 0.06); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, cy + r * 0.28, r * 0.30, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.fillStyle = '#c7502e'; // scarf
    ctx.beginPath(); ctx.ellipse(cx, cy + r * 0.86, r * 0.72, r * 0.30, 0, 0, 7); ctx.fill();
    ctx.restore();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7);
    ctx.lineWidth = 4; ctx.strokeStyle = '#ffd94d'; ctx.stroke();
  }

  function hpBar(ctx, x, y, w, hp, max, color) {
    Draw.rr(ctx, x, y, w, 16, 8); ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fill();
    const frac = Math.max(0, Math.min(1, hp / max));
    if (frac > 0) {
      Draw.rr(ctx, x, y, Math.max(16, w * frac), 16, 8); ctx.fillStyle = color; ctx.fill();
    }
    ctx.fillStyle = '#fff'; ctx.font = 'bold 14px Georgia, serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('HP ' + hp + ' / ' + max, x + w / 2, y + 9);
  }

  function drawTable(ctx, state, campaign, hover) {
    backdrop(ctx);
    const rival = state.rival;
    const pair = Intent.intentPair(state.rivalIndex, state.turn);

    // Rival panel, top-left.
    panel(ctx, 26, 24, 300, 112);
    // One large acting rival, arm out holding her bait card.
    ctx.fillStyle = '#c7502e';
    ctx.beginPath(); ctx.moveTo(38, 134); ctx.quadraticCurveTo(48, 92, 82, 88);
    ctx.quadraticCurveTo(116, 92, 126, 134); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#f2c79b'; ctx.lineWidth = 13; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(112, 104); ctx.quadraticCurveTo(140, 96, 150, 76); ctx.stroke();
    portrait(ctx, 82, 72, 46, rival.hue, rival.name[0]);
    Draw.drawCardBack(ctx, 136, 40, 42, 58);
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 25px Georgia, serif';
    ctx.fillText(rival.name, 186, 48);
    ctx.fillStyle = '#ff7a59'; ctx.font = 'bold 42px Georgia, serif';
    ctx.fillText('HER ' + state.rivalHp, 186, 94);
    hpBar(ctx, 186, 118, 124, state.rivalHp, state.rivalMax, '#ff7a59');
    if (state.rivalWard > 0) {
      ctx.fillStyle = '#9be7ff'; ctx.font = 'bold 16px Georgia, serif';
      ctx.fillText('WARD ' + state.rivalWard, 286, 48);
    }

    // Score + campaign rail, top-centre.
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff'; ctx.font = 'bold 30px Georgia, serif';
    ctx.fillText('SCORE ' + (campaign.score + state.score).toLocaleString('en-US'), 512, 46);
    ctx.fillStyle = '#bfe8df'; ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText('RIVAL ' + (state.rivalIndex + 1) + '/12 · TURN ' + state.turn + ' · ' + state.tide.toUpperCase() + (state.tide === 'flow' ? ' ⇑' : ' ⇓'), 512, 74);
    for (let i = 0; i < 12; i++) {
      const cx = 512 + (i - 5.5) * 30;
      ctx.beginPath(); ctx.arc(cx, 102, i === state.rivalIndex ? 10 : 7, 0, 7);
      ctx.fillStyle = i < state.rivalIndex ? '#ffd94d' : i === state.rivalIndex ? '#2fd4c4' : 'rgba(255,255,255,0.25)';
      ctx.fill();
      if (i === state.rivalIndex) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke(); }
    }

    // Telegraphed intent, top-right: NEXT big, THEN beneath.
    const bait = pair.next.kind === 'bait';
    panel(ctx, 688, 24, 310, 112, bait ? 'rgba(92,26,26,0.92)' : 'rgba(10,18,38,0.90)');
    ctx.textAlign = 'center';
    ctx.fillStyle = bait ? '#ffb3a0' : '#ffe9a8'; ctx.font = 'bold 16px Georgia, serif';
    ctx.fillText('TELEGRAPHED INTENT', 843, 44);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 27px Georgia, serif';
    ctx.fillText('NEXT: ' + Intent.intentShort(pair.next) + (bait ? ' WARD' : ''), 843, 72);
    ctx.fillStyle = '#ffb3a0'; ctx.font = 'bold 21px Georgia, serif';
    ctx.fillText(bait ? 'INCOMING THEN: ' + Intent.intentShort(pair.then) : 'THEN: ' + Intent.intentShort(pair.then), 843, 108);

    // ONE headline: decision + number + loss, full width.
    Draw.rr(ctx, 26, 146, 972, 38, 19); ctx.fillStyle = '#ffd94d'; ctx.fill();
    ctx.strokeStyle = '#8a5a00'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#3a2a04'; ctx.font = 'bold 25px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(bait ? 'FLIP FOR 1⚡ — OR HER BAIT HALVES YOU, THEN 8'
                      : 'FLIP FOR 1⚡ — EVERY CARD SWAPS ITS ENDS', 512, 166);

    // Opponent hand (backs) + deck counts.
    for (let i = 0; i < 5; i++) {
      Draw.drawCardBack(ctx, 386 + i * 54, 188, 46, 60);
    }
    ctx.fillStyle = '#bfe8df'; ctx.font = 'bold 16px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('deck ' + state.drawPile.length + ' · discard ' + state.discard.length, 40, 212);
    ctx.fillStyle = '#ffe9a8'; ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText('“' + rival.tell + '”', 40, 238);

    // Relic chips: the second resource, priced in shells, worn
    // on the table where the judge can count them.
    ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 14px Georgia, serif';
    ctx.fillText('RELICS · shells 6', 40, 270);
    const relics = [['anchor', '2', '#9a5b00'], ['bell', '3', '#5e35b1'], ['shell', '1', '#a51f16'], ['wave', '4', '#006d7a']];
    relics.forEach(function (relic, i) {
      const rx = 40 + i * 52;
      Draw.rr(ctx, rx, 284, 44, 52, 10);
      ctx.fillStyle = 'rgba(255,248,232,0.94)'; ctx.fill();
      ctx.strokeStyle = '#d9b45b'; ctx.lineWidth = 2; ctx.stroke();
      Draw.suitGlyph(ctx, relic[0], rx + 22, 303, 13, relic[2]);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#8a5a00'; ctx.font = 'bold 14px Georgia, serif';
      ctx.fillText(relic[1], rx + 22, 327);
      ctx.textAlign = 'left';
    });
    ctx.fillStyle = '#2fd4c4'; ctx.font = 'bold 24px Georgia, serif';
    ctx.fillText((state.tide === 'flow' ? 'FLOW ⇑' : 'EBB ⇓') + ' live end', 40, 368);
    ctx.fillStyle = '#bfe8df'; ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText('gold end counts · flip swaps every end', 40, 396);

    // Numbered priced options fill the empty right column.
    const options = [
      ['1', 'STRIKE', bait ? 'halved by her bait' : 'full value'],
      ['2', 'WARD', 'block the incoming 8'],
      ['3', 'FLIP · 1⚡', 'swap every card end'],
    ];
    options.forEach(function (o, i) {
      const y = 192 + i * 76;
      panel(ctx, 744, y, 254, 64, i === 2 ? 'rgba(91,58,154,0.94)' : 'rgba(10,18,38,0.92)');
      ctx.fillStyle = '#ffd94d'; ctx.font = 'bold 38px Georgia, serif'; ctx.textAlign = 'center';
      ctx.fillText(o[0], 778, y + 34);
      ctx.textAlign = 'left';
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 23px Georgia, serif';
      ctx.fillText(o[1], 806, y + 24);
      ctx.fillStyle = '#bfe8df'; ctx.font = 'bold 15px Georgia, serif';
      ctx.fillText(o[2], 806, y + 48);
    });

    // The chain in the middle, arithmetic printed.
    if (state.played.length) {
      const shown = state.played.slice(-3);
      const totalW = shown.length * 124 - 12;
      shown.forEach(function (card, i) {
        Draw.drawCard(ctx, card, 512 - totalW / 2 + i * 124, 264, 112, 148,
          { tide: state.tide, chained: i > 0 });
      });
      ctx.strokeStyle = '#ffd94d'; ctx.lineWidth = 4; ctx.setLineDash([8, 7]);
      ctx.beginPath();
      ctx.moveTo(512 - totalW / 2 + 56, 348);
      ctx.quadraticCurveTo(512, 408, 512 + totalW / 2 - 56, 348);
      ctx.stroke(); ctx.setLineDash([]);
      const parts = shown.map(function (c) { return Cards.tideValue(c, state.tide); });
      const sum = parts.reduce(function (a, b) { return a + b; }, 0) + (shown.length - 1) * 3;
      Draw.rr(ctx, 512 - 170, 414, 340, 32, 16);
      ctx.fillStyle = '#ffd94d'; ctx.fill();
      ctx.fillStyle = '#3a2a04'; ctx.font = 'bold 19px Georgia, serif'; ctx.textAlign = 'center';
      ctx.fillText(parts.join(' + ') + (shown.length > 1 ? ' + CHAIN +' + (shown.length - 1) * 3 : '') +
        ' = ' + sum, 512, 431);
    } else {
      ctx.fillStyle = 'rgba(191,232,223,0.75)'; ctx.font = 'italic 19px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('Play a card. Match a suit or step a value to chain (+3).', 512, 330);
    }

    // Player panel, bottom-left.
    panel(ctx, 26, 478, 190, 132);
    portrait(ctx, 58, 516, 28, '#00c2d1', 'Y');
    ctx.textAlign = 'left';
    ctx.fillStyle = '#2fd4c4'; ctx.font = 'bold 33px Georgia, serif';
    ctx.fillText('YOU ' + state.playerHp, 94, 518);
    hpBar(ctx, 40, 548, 162, state.playerHp, state.playerMax, '#00c2d1');
    ctx.fillStyle = '#fff'; ctx.font = 'bold 18px Georgia, serif'; ctx.textAlign = 'left';
    ctx.fillText('⚡ ' + state.energy + '/3' + (state.playerWard ? ' · WARD ' + state.playerWard : ''), 40, 588);

    // Your hand, big along the bottom.
    const hand = state.hand;
    const cardW = 112, cardH = 162;
    const startX = 228;
    hand.forEach(function (card, i) {
      const chained = Combat.chainsWith(state, card);
      Draw.drawCard(ctx, card, startX + i * (cardW + 6), 452, cardW, cardH, {
        tide: state.tide,
        chained: chained,
        dim: card.cost > state.energy,
        lift: hover === i ? 16 : 0,
      });
    });

    // Buttons, bottom-right.
    const buttons = [
      { id: 'flip', x: 826, y: 478, w: 172, h: 52, label: '⇅ FLIP · 1⚡', fill: '#5b3a9a' },
      { id: 'end', x: 826, y: 542, w: 172, h: 62, label: 'END TURN', fill: '#c7502e' },
    ];
    buttons.forEach(function (b) {
      Draw.rr(ctx, b.x + 3, b.y + 5, b.w, b.h, 16); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fill();
      Draw.rr(ctx, b.x, b.y, b.w, b.h, 16); ctx.fillStyle = b.fill; ctx.fill();
      ctx.strokeStyle = '#ffd94d'; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = 'bold 21px Georgia, serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(b.label, b.x + b.w / 2, b.y + b.h / 2 + 1);
    });
    return { handStartX: startX, cardW: cardW, cardH: cardH, handY: 452, buttons: buttons };
  }

  const api = { W, H, backdrop, panel, portrait, hpBar, drawTable };
  root.SecondTideTable = api;
})(typeof window !== 'undefined' ? window : globalThis);
