// PROTOTYPE - NOT FOR PRODUCTION
// Question: Một ván ba ly úp sấp có thành quyết định thật được không, khi cái thanh giữ bạn sống cũng là cái thanh trả tiền cho bài của bạn?
// Date: 2026-12-30
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- Độ say: trần của người chơi, một con số mỗi đêm (đơn vị: say) --------------------
  playerMaxN1: { value: 15, min: 5, max: 60, step: 1 },
  playerMaxN2: { value: 40, min: 10, max: 160, step: 1 },
  playerMaxN3: { value: 70, min: 20, max: 260, step: 1 },
  playerMaxN4: { value: 110, min: 30, max: 400, step: 1 },

  // Hệ số đêm: mọi ABV nhân với nó, nên đêm sau trần cao hơn mà ván không dài ra (đơn vị: lần)
  scaleN1: { value: 1, min: 1, max: 4, step: 1 },
  scaleN2: { value: 3, min: 1, max: 10, step: 1 },
  scaleN3: { value: 5, min: 1, max: 16, step: 1 },
  scaleN4: { value: 8, min: 1, max: 24, step: 1 },

  // ---- Trần say của khách: 4 đêm × 3 ván (đơn vị: say) ---------------------------------
  guestN1M1: { value: 6, min: 2, max: 40, step: 1 },
  guestN1M2: { value: 12, min: 2, max: 60, step: 1 },
  guestN1M3: { value: 18, min: 2, max: 80, step: 1 },
  guestN2M1: { value: 36, min: 5, max: 140, step: 1 },
  guestN2M2: { value: 42, min: 5, max: 160, step: 1 },
  guestN2M3: { value: 48, min: 5, max: 180, step: 1 },
  guestN3M1: { value: 66, min: 10, max: 240, step: 1 },
  guestN3M2: { value: 72, min: 10, max: 260, step: 1 },
  guestN3M3: { value: 78, min: 10, max: 280, step: 1 },
  guestN4M1: { value: 108, min: 20, max: 400, step: 1 },
  guestN4M2: { value: 138, min: 20, max: 440, step: 1 },
  guestN4M3: { value: 168, min: 20, max: 480, step: 1 },

  // ---- Bài trên tay -------------------------------------------------------------------
  // mở trận luôn là một lá Dò, cố định — không còn số bài chia ngẫu nhiên
  handN1: { value: 3, min: 1, max: 6, step: 1 }, // số bài giữ được, mỗi đêm một con số
  handN2: { value: 3, min: 1, max: 6, step: 1 },
  handN3: { value: 4, min: 1, max: 6, step: 1 },
  handN4: { value: 4, min: 1, max: 6, step: 1 },
  drawPerRound: { value: 1, min: 0, max: 3, step: 1 }, // rút thêm mỗi ván

  // Ngưỡng say của từng lá ở bậc 1; mỗi bậc sau cộng thêm tierStep (đơn vị: say)
  thrBreak: { value: 2, min: 0, max: 40, step: 1 },   // Đập Ly
  thrCoin: { value: 1, min: 0, max: 40, step: 1 },    // Sấp Ngửa
  thrPeek: { value: 0, min: 0, max: 40, step: 1 },    // Dò
  thrBoth: { value: 8, min: 0, max: 40, step: 1 },    // Hai Tay
  thrLiver: { value: 6, min: 0, max: 40, step: 1 },   // Gan
  thrBreath: { value: 8, min: 0, max: 60, step: 1 },   // Hít Thở
  thrStrong: { value: 4, min: 0, max: 40, step: 1 },   // Pha Đậm

  // Mỗi lá lên bậc thì khá hơn về phía người chơi. Bậc = đêm + số bậc đã mua, tối đa 4.
  coinOddsT1: { value: 0.5, min: 0, max: 1, step: 0.01 },  // Sấp Ngửa: phần vòng xu ra Nước
  coinOddsT2: { value: 0.62, min: 0, max: 1, step: 0.01 },
  coinOddsT3: { value: 0.75, min: 0, max: 1, step: 0.01 },
  coinOddsT4: { value: 0.88, min: 0, max: 1, step: 0.01 },
  bothMulT1: { value: 1, min: 1, max: 5, step: 0.5 },      // Hai Tay: ly thừa tính gấp mấy với khách
  bothMulT2: { value: 1.5, min: 1, max: 5, step: 0.5 },
  bothMulT3: { value: 2, min: 1, max: 5, step: 0.5 },
  bothMulT4: { value: 3, min: 1, max: 5, step: 0.5 },
  forceAddT1: { value: 0, min: 0, max: 10, step: 1 },      // Ép Ly: ly bị ép cộng thêm bao nhiêu với khách
  forceAddT2: { value: 2, min: 0, max: 10, step: 1 },
  forceAddT3: { value: 3, min: 0, max: 10, step: 1 },
  forceAddT4: { value: 5, min: 0, max: 10, step: 1 },
  breathLossT1: { value: 1, min: 0, max: 1, step: 0.1 },   // Hít Thở: còn mất bao nhiêu phần trần
  breathLossT2: { value: 0.6, min: 0, max: 1, step: 0.1 },
  breathLossT3: { value: 0.3, min: 0, max: 1, step: 0.1 },
  breathLossT4: { value: 0, min: 0, max: 1, step: 0.1 },
  strongMulT1: { value: 2, min: 1, max: 6, step: 1 },      // Pha Đậm: nhân mấy độ ly chỉ định
  strongMulT2: { value: 3, min: 1, max: 6, step: 1 },
  strongMulT3: { value: 4, min: 1, max: 6, step: 1 },
  strongMulT4: { value: 4, min: 1, max: 6, step: 1 },
  thrForce: { value: 10, min: 0, max: 40, step: 1 },  // Ép Ly
  tierStep: { value: 12, min: 0, max: 30, step: 1 },  // mỗi bậc nâng cấp cộng vào ngưỡng

  liverCutT1: { value: 1, min: 0, max: 6, step: 1 }, // Gan bậc 1-2 giảm bao nhiêu say mỗi ly
  liverCutT3: { value: 2, min: 0, max: 8, step: 1 }, // Gan bậc 3-4
  coinSpinT1: { value: 5.2, min: 0.5, max: 14, step: 0.1 }, // Sấp Ngửa: vòng/giây ở bậc 1
  coinSpinFall: { value: 0.55, min: 0.2, max: 0.95, step: 0.05 }, // mỗi bậc nhân vào tốc độ quay

  // ---- Xu và chi phí (đơn vị: xu) ------------------------------------------------------
  coinWin: { value: 8, min: 0, max: 40, step: 1 },
  coinDraw: { value: 3, min: 0, max: 20, step: 1 },
  coinOverkill: { value: 6, min: 0, max: 30, step: 1 },
  coinDiscard: { value: 2, min: 0, max: 10, step: 1 }, // bỏ một lá bài thừa
  coinAccept: { value: 2, min: 0, max: 20, step: 1 },  // nhận một mẻ ba ly thì được bấy nhiêu xu
  coinStart: { value: 6, min: 0, max: 50, step: 1 },
  changeBase: { value: 3, min: 1, max: 20, step: 1 },  // tráo ly lần 2 (lần 1 miễn phí)
  changeMult: { value: 2, min: 1, max: 4, step: 1 },   // mỗi lần tráo sau nhân lên

  // ---- Hít thở: hạ say ngay, nhưng giảm trần vĩnh viễn (nhân với hệ số đêm) -----------
  unlockBase: { value: 10, min: 0, max: 80, step: 1 },  // mở khóa lá đầu tiên
  unlockStep: { value: 6, min: 0, max: 40, step: 1 },   // mỗi lá mở khóa sau cộng thêm
  upgradeBase: { value: 12, min: 0, max: 80, step: 1 }, // nâng bậc 1
  upgradeStep: { value: 10, min: 0, max: 40, step: 1 }, // mỗi bậc sau cộng thêm
  levelMax: { value: 3, min: 0, max: 3, step: 1 },      // số bậc mua được của một lá
  offerSlots: { value: 3, min: 1, max: 7, step: 1 },    // mỗi lần nghỉ khách chỉ bán bấy nhiêu lá
  coolDrop: { value: 8, min: 1, max: 40, step: 1 },
  coolMaxLoss: { value: 3, min: 0, max: 20, step: 1 },

  // ---- Khách ---------------------------------------------------------------------------
  overkillMargin: { value: 10, min: 1, max: 40, step: 1 }, // vượt trần bấy nhiêu thì tính Dập
  senseN1: { value: 0, min: 0, max: 1, step: 0.05 },    // xác suất khách đoán đúng ly nhẹ hơn
  senseN2: { value: 0.15, min: 0, max: 1, step: 0.05 },
  senseN3: { value: 0.3, min: 0, max: 1, step: 0.05 },
  senseN4: { value: 0.45, min: 0, max: 1, step: 0.05 },
  ruleEvery: { value: 3, min: 1, max: 9, step: 1 },     // cứ bấy nhiêu ván khách ra một luật, sống đúng một ván
  brainFogAdd: { value: 20, min: 0, max: 60, step: 1 }, // Mù Mờ cộng vào mọi ngưỡng bài
  heavyHandAdd: { value: 1, min: 0, max: 6, step: 1 },  // Tay Nặng cộng vào mọi ABV (trước hệ số)
  thirstyCut: { value: 0.5, min: 0, max: 1, step: 0.1 },// Khát: ly thừa chỉ vào bấy nhiêu phần

  // ---- Nến (mạng) ----------------------------------------------------------------------
  candleStart: { value: 0, min: 0, max: 3, step: 1 },
  candleMax: { value: 3, min: 1, max: 5, step: 1 },
  candlePerNight: { value: 1, min: 0, max: 2, step: 1 },

  // ---- Nhịp và hoạt ảnh (đơn vị: giây) ------------------------------------------------
  shuffleTime: { value: 0.85, min: 0.1, max: 3, step: 0.05 },
  reachTime: { value: 0.55, min: 0.1, max: 2, step: 0.05 },
  drinkTime: { value: 0.75, min: 0.1, max: 3, step: 0.05 },
  settleTime: { value: 1.0, min: 0.1, max: 4, step: 0.05 },
  hintTime:    { value: 6.5,  min: 2,    max: 15,   step: 0.5 },
  promptTime:  { value: 5.0,  min: 1,    max: 20,   step: 0.5 },
  promptShows: { value: 3,    min: 0,    max: 20,   step: 1 },
  popTime: { value: 1.6, min: 0.3, max: 6, step: 0.1 }, // dòng chữ nổi lên rồi tắt

  // ---- Nhìn -----------------------------------------------------------------------------
  wobbleAmp: { value: 7, min: 0, max: 24, step: 0.5 },  // mặt rượu sóng sánh ở sát trần (pixel)
  wobbleRate: { value: 2.6, min: 0.2, max: 8, step: 0.1 },
  tiltMax: { value: 0.022, min: 0, max: 0.09, step: 0.002 }, // khung nghiêng ở sát trần (radian)
  grain: { value: 0.05, min: 0, max: 0.25, step: 0.01 },     // hạt nhiễu phim
  scanline: { value: 0.07, min: 0, max: 0.3, step: 0.01 },
  lampFlicker: { value: 0.05, min: 0, max: 0.4, step: 0.01 },
};
