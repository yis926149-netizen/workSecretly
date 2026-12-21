System.register("chunks:///_virtual/BattleHUD.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy, Node, Layers, UITransform, UIOpacity, Graphics, Color, Sprite, Label, resources, Texture2D, SpriteFrame;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      Node = module.Node;
      Layers = module.Layers;
      UITransform = module.UITransform;
      UIOpacity = module.UIOpacity;
      Graphics = module.Graphics;
      Color = module.Color;
      Sprite = module.Sprite;
      Label = module.Label;
      resources = module.resources;
      Texture2D = module.Texture2D;
      SpriteFrame = module.SpriteFrame;
    }],
    execute: function () {
      cclegacy._RF.push({}, "ab5d7JJ+x1GRa1m++U/SJaM", "BattleHUD", undefined);
      // Coordinates are measured from top left on the 720 x 1280 design canvas.
      var BattleHUD = exports('BattleHUD', /*#__PURE__*/function () {
        function BattleHUD(parent) {
          var _this = this;
          this.frames = new Map();
          this.items = new Map();
          this.active = new Set();
          this.root = new Node('BattleHUD');
          this.ready = false;
          this.root.layer = Layers.Enum.UI_2D;
          parent.addChild(this.root);
          this.root.addComponent(UITransform).setContentSize(720, 1280);
          var names = 'exit title supply score counter troops castle fast crate zombie enemy clock helmet shield track green red badge campBar coin logs mission confirmExit incoming battleStart'.split(' ');
          var _loop = function _loop() {
            var name = _step.value;
            resources.load('BattleHUD/' + name + '/texture', Texture2D, function (err, texture) {
              if (!_this.root.isValid) return;
              if (err) {
                console.error(name, err);
                return;
              }
              var frame = new SpriteFrame();
              frame.texture = texture;
              _this.frames.set(name, frame);
              _this.ready = _this.frames.size === names.length;
            });
          };
          for (var _iterator = _createForOfIteratorHelperLoose(names), _step; !(_step = _iterator()).done;) {
            _loop();
          }
        }
        var _proto = BattleHUD.prototype;
        _proto.destroy = function destroy() {
          for (var _iterator2 = _createForOfIteratorHelperLoose(this.frames.values()), _step2; !(_step2 = _iterator2()).done;) {
            var frame = _step2.value;
            frame.destroy();
          }
        };
        _proto.part = function part(id, x, y, w, h) {
          var n = this.items.get(id);
          if (!n) {
            n = new Node(id);
            n.layer = Layers.Enum.UI_2D;
            this.root.addChild(n);
            n.addComponent(UITransform);
            n.addComponent(UIOpacity);
            this.items.set(id, n);
          }
          this.active.add(id);
          n.active = true;
          n.setPosition(x - 360, 640 - y);
          n.getComponent(UITransform).setContentSize(w, h);
          return n;
        };
        _proto.layout = function layout() {
          var _this2 = this;
          this.active.clear();
          this.root.active = true;
          var image = function image(id, key, x, y, w, h) {
            if (h === void 0) {
              h = w;
            }
            var n = _this2.part(id, x, y, w, h);
            var s = n.getComponent(Sprite) || n.addComponent(Sprite);
            s.sizeMode = Sprite.SizeMode.CUSTOM;
            s.spriteFrame = _this2.frames.get(key);
          };
          var text = function text(id, x, y, value, size, color) {
            if (color === void 0) {
              color = '#40271b';
            }
            var n = _this2.part(id, x, y, size * (value.length + 1), size + 5);
            var l = n.getComponent(Label) || n.addComponent(Label);
            l.isBold = true;
            l.fontSize = size;
            l.lineHeight = size + 4;
            l.color = new Color().fromHEX(color);
            l.string = value;
          };
          var plate = function plate(id, key, left, top, width) {
            return image(id, key, left + width / 2, top + 41, width + 16, 84);
          };
          return {
            image: image,
            text: text,
            plate: plate
          };
        };
        _proto.drawCamp = function drawCamp(stage, gold, wood, troops, prompt) {
          if (!this.ready) return false;
          var _this$layout = this.layout(),
            image = _this$layout.image,
            text = _this$layout.text,
            plate = _this$layout.plate;
          plate('campBar', 'campBar', 36, 28, 648);
          text('chapterNo', 87, 64, 'N-' + String(stage).padStart(2, '0'), 29, '#008fcc');
          text('campName', 191, 64, '内城 · 营地', 21);
          var icons = ['coin', 'logs', 'helmet'];
          [gold, wood, troops].forEach(function (value, i) {
            var x = 276 + i * 140;
            image('icon' + i, icons[i], x + 32, 64, 44);
            text('amount' + i, x + 89, 64, String(value), 26);
          });
          if (prompt) {
            image('objective', 'mission', 360, 1174, 664, 138);
            text('chapterName', 134, 1148, stage === 3 ? '序章 · 撤离' : '营地 · 任务', 24, '#008fcc');
            text('objectiveText', 360, 1200, prompt, 27, '#674629');
          }
          for (var _iterator3 = _createForOfIteratorHelperLoose(this.items), _step3; !(_step3 = _iterator3()).done;) {
            var _step3$value = _step3.value,
              id = _step3$value[0],
              node = _step3$value[1];
            node.active = this.active.has(id);
          }
          return true;
        };
        _proto.confirmExit = function confirmExit() {
          if (!this.ready) return false;
          var _this$layout2 = this.layout(),
            image = _this$layout2.image;
          image('confirmExit', 'confirmExit', 360, 620, 540, 331.25);
          for (var _iterator4 = _createForOfIteratorHelperLoose(this.items), _step4; !(_step4 = _iterator4()).done;) {
            var _step4$value = _step4.value,
              id = _step4$value[0],
              node = _step4$value[1];
            node.active = this.active.has(id);
          }
          return true;
        };
        _proto.draw = function draw(f, speed) {
          if (!this.ready) return false;
          var _this$layout3 = this.layout(),
            image = _this$layout3.image,
            text = _this$layout3.text,
            plate = _this$layout3.plate;
          var second = f.assault,
            white = '#fff9e7';
          // Shared 68px height and 16px gutters. Both rows run from x=36 to x=684.
          plate('exit', 'exit', 36, 28, 72);
          plate('title', 'title', 124, 28, 330);
          plate('supply', 'supply', 470, 28, 214);
          plate('score', 'score', 36, 112, 264);
          plate('time', 'counter', 316, 112, 176);
          plate('troops', 'troops', 508, 112, 176);
          text('close', 72, 62, '×', 48, white);
          image('numberBg', 'badge', 170, 64, 62, 36);
          text('level', 170, 64, second ? '02' : '01', 26, white);
          text('titleText', 326, 64, second ? '突破包围' : '营地防线', 31);
          image('crate', 'crate', 512, 63, 72);
          text('stock', 606, 53, String(f.stock), 28);
          image('rateBg', 'badge', 606, 78, 78, 20);
          text('rate', 606, 78, '+' + f.rate + '/s', 17, white);
          image('foe', second ? 'enemy' : 'zombie', 72, 147, second ? 64 : 78);
          var meter = function meter(id, x, y, width, progress, fill) {
            image(id + 'Bed', 'track', x + width / 2, y, width + 4, 34);
            var w = Math.max(.01, width * Math.min(1, progress));
            image(id + 'Value', fill, x + w / 2, y, w, 30);
          };
          var percent = second ? f.base.hp / f.base.max : f.kills / f.total;
          meter('target', 110, 148, 174, percent, 'red');
          text('count', 197, 148, second ? '敌营 ' + Math.ceil(percent * 100) + '%' : f.kills + ' / ' + f.total, 22, white);
          image('clock', 'clock', 348, 148, 64);
          var sec = second ? Math.floor(f.frame / 30) : Math.max(0, 90 - Math.floor(f.frame / 30));
          var time = [Math.floor(sec / 60), sec % 60].map(function (v) {
            return String(v).padStart(2, '0');
          }).join(':');
          text('timeText', 430, 148, time, 26, !second && sec <= 10 ? '#b52c18' : '#40271b');
          image('helmet', 'helmet', 545, 147, 48);
          text('troopCount', 625, 148, String(f.soldiers) + (second ? '' : ' / 5'), 25);
          if (!f.teaching && !f.locked) {
            image('castle', 'castle', 297, 1203, 382, 96);
            image('shield', 'shield', 150, 1213, 66);
            text('home', 210, 1214, '主堡', 23);
            var hpNode = this.part('hpFlat', 356.5, 1214, 209, 30);
            var hp = hpNode.getComponent(Graphics) || hpNode.addComponent(Graphics);
            var remaining = 209 * Math.max(0, Math.min(1, f.hq.hp / f.hq.max));
            hp.clear();
            hp.fillColor = new Color().fromHEX('#72c91b');
            hp.rect(-104.5, -15, remaining, 30);
            hp.fill();
            if (remaining < 209) {
              hp.fillColor = new Color().fromHEX('#77533a');
              hp.rect(remaining - 104.5, -15, 209 - remaining, 30);
              hp.fill();
            }
            text('hpText', 356, 1214, f.hq.hp + ' / ' + f.hq.max, 22, white);
            image('speed', 'fast', 551, 1203, 126, 96);
            text('speedArrows', 530, 1214, '▶▶', 20, white);
            text('multiplier', 572, 1214, '×' + speed, 28, white);
          }
          if (!f.teaching && !f.locked) {
            var elapsed = f.frame - (second ? 0 : 450);
            if (f.preparing) {
              image('incoming', 'incoming', 360, 250, 456, 98.4);
              image('warning', 'zombie', 204, 243, 60);
              text('before', 284, 243, '敌军将在', 27, '#55381d');
              text('seconds', 369, 243, String(f.countdown), 38, '#d63820');
              text('after', 455, 243, '秒后抵达', 27, '#55381d');
              image('timerBed', 'track', 360, 282, 360, 6);
              var width = 360 * (450 - f.frame) / 450;
              image('timerFill', 'red', 180 + width / 2, 282, width, 6);
            } else if (elapsed >= 0 && elapsed < 36) {
              image('battleStart', 'battleStart', 360, 250, 415.2, 109.2);
            }
          }
          var focus = f.teaching && f.lesson === 1;
          for (var _iterator5 = _createForOfIteratorHelperLoose(this.items), _step5; !(_step5 = _iterator5()).done;) {
            var _step5$value = _step5.value,
              id = _step5$value[0],
              n = _step5$value[1];
            n.active = this.active.has(id);
            n.getComponent(UIOpacity).opacity = (f.teaching || f.locked) && !(focus && ['supply', 'crate', 'stock', 'rate', 'rateBg'].includes(id)) ? 125 : 255;
          }
          return true;
        };
        return BattleHUD;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Board.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './FirstView.ts', './Campaign.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy, hitLight, dialogue, drawFirst, fireLight, Campaign, text, UNIT_SCALE, wait;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      hitLight = module.hitLight;
      dialogue = module.dialogue;
      drawFirst = module.drawFirst;
      fireLight = module.fireLight;
    }, function (module) {
      Campaign = module.Campaign;
      text = module.text;
      UNIT_SCALE = module.UNIT_SCALE;
      wait = module.wait;
    }],
    execute: function () {
      cclegacy._RF.push({}, "b1712dtcNtGX4tDZWJNMv2m", "Board", undefined);
      // Break at phrase boundaries without changing the campaign text or typewriter timing.
      function storyLine(n) {
        var msg = text[n].split('　')[1];
        var split = {
          10: '物资来',
          13: '我们来',
          18: '失散',
          19: '我们得',
          20: '找回',
          23: '我们必须'
        };
        var i = split[n] ? msg.indexOf(split[n]) : -1;
        return i > 0 ? msg.slice(0, i) + '\n' + msg.slice(i) : msg;
      }
      var gmRows = [['第一关之前的动画', 1, 4], ['第一关', 4, 9], ['第二关之前的动画', 9, 16], ['第二关', 16, 0], ['第二关胜利后', 17, 0], ['返城升级', 25, 0]];
      var Board = exports('Board', /*#__PURE__*/function () {
        function Board(g) {
          this.volleySize = 0;
          this.hitPlayed = false;
          this.c = new Campaign();
          this.cx = 0;
          this.cy = 0;
          this.clock = 0;
          this.hits = [];
          this.rev = false;
          this.full = false;
          this.g = void 0;
          this.speed = 1;
          this.exitOpen = false;
          this.gmOpen = false;
          this.g = g;
        }
        var _proto = Board.prototype;
        _proto.tap = function tap(x, y) {
          if (this.exitOpen) {
            if (y >= 677 && y <= 756) {
              if (x >= 115 && x <= 350) this.exitOpen = false;
              if (x >= 370 && x <= 605) {
                this.c.fight === 2 ? this.c.enter(16) : this.c.enter(3);
                this.c.fight = 0;
                this.exitOpen = false;
                this.speed = 1;
                this.hits = [];
              }
            }
            return;
          }
          if (this.gmOpen) {
            if (y < 515 || y > 1250 || x < 36 || x > 684) {
              this.gmOpen = false;
              return;
            }
            for (var i = 0; i < gmRows.length; i++) if (Math.abs(y - 568 - 110 * i) <= 38) {
              var _gmRows$i = gmRows[i],
                start = _gmRows$i[1],
                skip = _gmRows$i[2];
              if (x >= 334 && x <= (skip ? 477 : 642)) this.jump(start);else if (skip && x >= 492 && x <= 642) this.jump(skip);
            }
            return;
          }
          if (this.c.panel !== 'unlocked' && x >= 620 && x <= 716 && y >= 392 && y <= 467) {
            this.gmOpen = true;
            return;
          }
          var c = this.c;
          for (var _iterator = _createForOfIteratorHelperLoose(this.hits), _step; !(_step = _iterator()).done;) {
            var _step$value = _step.value,
              a = _step$value[0],
              b = _step$value[1],
              w = _step$value[2],
              h = _step$value[3],
              fn = _step$value[4],
              hexagonal = _step$value[5];
            if (Math.abs(x - a) <= w / 2 && Math.abs(y - b) <= h / 2 && (!hexagonal || 2 * Math.abs(x - a) / w + Math.abs(y - b) / h <= 1)) {
              fn();
              this.rev = true;
              this.full = false;
              return;
            }
          }
          if (c.n === 4) return;else this.full = true;
        };
        _proto.jump = function jump(target) {
          this.speed = 1;
          var tone = this.c.tone;
          this.c = new Campaign();
          this.c.tone = tone;
          this.cx = 0;
          this.cy = 0;
          this.clock = 0;
          this.volleySize = 0;
          this.hitPlayed = false;
          this.full = false;
          this.rev = true;
          this.hits = [];
          this.gmOpen = false;
          if (target === 25) {
            this.c.built = 4;
            this.c.enter(24);
            this.c.returnHome();
            return;
          }
          if (target !== 1) this.c.enter(4);
          if (target === 16 || target === 17) {
            this.c.built = 4;
            this.c.enter(16);
            this.c.advance();
            if (target === 17) {
              if (this.g.combatSound) this.c.assault.sfx = this.g.combatSound;
              this.c.assault.base.hp = 0;
              this.c.assault.won = true;
              this.c.advance();
            }
          }
          if (target === 9) {
            this.c.level.lesson = 8;
            this.c.level.won = true;
            this.c.level.kills = this.c.level.total;
            this.c.advance();
          }
        };
        _proto.gmPanel = function gmPanel() {
          var g = this.g;
          g.clear();
          g.rect(0, 0, 720, 1280, '#081c25bb', 0);
          g.rect(36, 408, 648, 842, '#112c30', 26);
          g.label(155, 463, 'GM  跳转', 32, '#ffe2a3');
          g.label(618, 463, '关闭', 24, '#d4ebe0');
          for (var _iterator2 = _createForOfIteratorHelperLoose(gmRows.entries()), _step2; !(_step2 = _iterator2()).done;) {
            var _step2$value = _step2.value,
              i = _step2$value[0],
              _step2$value$ = _step2$value[1],
              label = _step2$value$[0],
              start = _step2$value$[1],
              skip = _step2$value$[2];
            var y = 568 + i * 110;
            g.rect(60, y - 46, 600, 92, '#224247', 14);
            g.label(194, y, label, 25, '#fff7dc');
            g.rect(334, y - 32, skip ? 143 : 308, 64, '#f7bf60', 12);
            g.label(skip ? 406 : 488, y, start === 1 || start === 9 || start === 17 ? '播放' : '进入', 25, '#392513');
            if (!skip) continue;
            g.rect(492, y - 32, 150, 64, '#37615b', 12);
            g.label(567, y, '跳过', 25, '#fff9df');
          }
          g.label(360, 1222, '选择后将重置本次试玩进度', 21, '#b2ccc1');
        };
        _proto.draw = function draw(dt) {
          var _this = this;
          if (this.gmOpen) {
            this.gmPanel();
            return;
          }
          if (this.exitOpen) {
            var _g$hud;
            var _g = this.g;
            _g.clear();
            _g.rect(0, 0, 720, 1280, '#09141da8', 0);
            if ((_g$hud = _g.hud) != null && _g$hud.confirmExit()) {
              _g.hudVisible = true;
              return;
            }
            _g.rect(112, 510, 496, 252, '#ffedc3', 6);
            _g.label(360, 562, '退出当前战斗？', 32, '#40271b');
            _g.label(360, 614, '将返回营地，本局进度会重置', 23, '#67492b');
            _g.rect(152, 677, 196, 80, '#529635', 5);
            _g.rect(372, 677, 196, 80, '#ce4723', 5);
            _g.label(250, 717, '继续战斗', 25, '#ffffff');
            _g.label(470, 717, '退出', 25, '#ffffff');
            return;
          }
          var f = this.c.fight === 2 ? this.c.assault : this.c.n === 4 ? this.c.level : null;
          if (!f || f.won || f.lost || f.teaching || f.locked) this.speed = 1;
          this.g.speed = this.speed;
          this.drawGame(dt * this.speed);
          if (f && (f.won || f.lost)) return;
          if (f && this.g.hudVisible === true && !f.won) {
            this.hits.unshift([360, 104, 648, 152, function () {}]);
            if (!f.teaching && !f.locked) this.hits.unshift([297, 1205, 366, 74, function () {}]);
            this.hits.unshift([72, 62, 72, 68, function () {
              _this.exitOpen = true;
            }]);
            if (!f.teaching && !f.locked) this.hits.unshift([551, 1205, 110, 74, function () {
              _this.speed = 3 - _this.speed;
            }]);
          }
          if (this.c.panel === 'unlocked') return;
          var g = this.g;
          g.rect(627, 400, 81, 59, '#172f38de', 15);
          g.label(668, 430, 'GM', 25, '#ffda85');
        };
        _proto.skipStory = function skipStory(next, y) {
          if (y === void 0) {
            y = 93;
          }
          var g = this.g,
            x = 627;
          if (!(g.skipPanel != null && g.skipPanel(x, y))) {
            g.rect(x - 69, y - 28, 138, 56, '#ffedcd', 5);
            g.label(x + 36, y, '❯', 23, '#674629');
          }
          g.label(x - 11, y, '跳过', 26, '#674629', .5, true);
          this.hits.unshift([x, y - 4, 140, 84, next]);
        };
        _proto.rescueScene = function rescueScene(dt) {
          var c = this.c,
            g = this.g,
            n = c.n,
            t = c.time,
            a = c.rescue;
          var world = typeof g.stage === 'object' && g.stage ? g.stage.rescueScene(c, dt) : {
            base: [360, 600],
            hero: [240, 560],
            officer: [460, 600],
            guard: [360, 600]
          };
          var _world$base = world.base,
            x = _world$base[0],
            ground = _world$base[1],
            y = ground - 45;
          var R = function R(x, y, w, h, color, r) {
            if (r === void 0) {
              r = 0;
            }
            return g.rect(x, y, w, h, color, r);
          };
          var L = function L(x, y, str, size, color) {
            if (size === void 0) {
              size = 26;
            }
            if (color === void 0) {
              color = '#243133';
            }
            return g.label(x, y, str, size, color);
          };
          var disk = function disk(x, y, r, col) {
            return g.poly(Array.from({
              length: 24
            }, function (_, i) {
              return [x + r * Math.cos(i * Math.PI / 12), y + r * Math.sin(i * Math.PI / 12)];
            }), col);
          };
          var clamp = function clamp(v) {
            return Math.min(1, Math.max(0, v));
          };
          var bubble = function bubble(_ref, str) {
            var bx = _ref[0],
              by = _ref[1];
            var w = 42 + str.length * 25,
              h = by - (n === 22 ? 158 : 226);
            bx = Math.max(w / 2 + 10, Math.min(710 - w / 2, bx));
            R(bx - w / 2 - 2, h - 2, w + 4, 65, '#30342f88', 14);
            R(bx - w / 2, h, w, 59, '#fffef4', 13);
            g.poly([[bx - 13, h + 56], [bx + 13, h + 56], [bx, h + 75]], '#fffef4');
            L(bx, h + 29, str, 24);
          };
          if (n === 17 && a < 0) {
            if (t < 1.15) return;
            var pulse = .5 + .5 * Math.sin(t * 7),
              r = 123 + 6 * pulse;
            for (var i = 0; i < 48; i++) {
              var p = i * Math.PI / 24,
                q = (i + 1) * Math.PI / 24;
              var pt = function pt(a, d) {
                return [x + d * Math.cos(a), y + d * Math.sin(a)];
              };
              g.poly([pt(p, r), pt(q, r), pt(q, 1500), pt(p, 1500)], '#10172c92');
              g.line.apply(g, pt(p, r).concat(pt(q, r), [4, '#ffde70']));
            }
            var h = y - 101 - 8 * pulse;
            disk(x, h, 49, '#ffb12444');
            disk(x, h, 39, '#ffdb61');
            disk(x, h, 33, '#dc5117');
            g.poly([[-21, 8], [-16, -13], [-10, -4], [1, -29], [17, -8], [21, 10], [11, 21], [-10, 21]].map(function (_ref2) {
              var u = _ref2[0],
                v = _ref2[1];
              return [x + u, h + v];
            }), '#fff7ac');
            disk(x, h + 11, 10, '#ffa129');
            R(x - 176, h - 148, 352, 94, '#fffef5', 13);
            g.poly([[x - 13, h - 56], [x + 13, h - 56], [x, h - 41]], '#fffef5');
            L(x, h - 117, '点击摧毁敌方基地', 29);
            L(x, h - 79, '解救被俘的英雄 A', 24, '#ab461d');
            var hx = x - 11 - 18 * pulse,
              hy = h + 21 + 18 * pulse;
            var hand = [[0, 0], [7, -3], [28, 17], [32, 10], [42, 11], [47, 16], [56, 17], [68, 32], [65, 48], [50, 63], [31, 59], [6, 42], [5, 34], [11, 30], [25, 35], [-3, 7]].map(function (_ref3) {
              var u = _ref3[0],
                v = _ref3[1];
              return [hx - u * 1.22, hy + v * 1.22];
            });
            g.poly(hand, '#fffdf4');
            hand.forEach(function (_ref4, i) {
              var u = _ref4[0],
                v = _ref4[1];
              var b = hand[(i + 1) % hand.length];
              g.line(u, v, b[0], b[1], 3, '#334039');
            });
            g.line(hx - 62, hy + 78, hx - 83, hy + 58, 14, '#79a742');
            this.hits.push([x, y - 25, 250, 283, function () {
              return c.demolish();
            }]);
            return;
          }
          if (n === 17) {
            if (a < .18) R(0, 0, 720, 1280, '#fff6cc' + Math.round(172 * (1 - a / .18)).toString(16).padStart(2, '0'));
            if (a < 1.55) {
              for (var _i = 0; _i < 12; _i++) {
                var u = clamp((a - _i * .029) / 1.15),
                  angle = _i * 2.4;
                if (u <= 0 || u >= 1) continue;
                var px = x + Math.cos(angle) * 110 * u,
                  py = y - 175 * u + Math.sin(angle) * 69 * u;
                disk(px, py, (47 + 42 * u) * Math.sin(Math.PI * u), u < .28 ? '#f78c24c0' : u < .65 ? '#372d2aba' : '#54423c52');
              }
              for (var _i2 = 0; _i2 < 5; _i2++) hitLight(g, x + Math.sin(_i2 * 4) * 58, y + Math.cos(_i2 * 4) * 37, (a - .058 * _i2) / .66, 2.55 - _i2 * .26, true, 7 * _i2);
              for (var _i3 = 0; _i3 < 34; _i3++) {
                var _u = clamp(a / (.6 + _i3 % 8 * .11)),
                  dir = _i3 * 2.4,
                  d = (90 + _i3 % 6 * 38) * _u;
                if (_u === 1) continue;
                var _px = x + Math.cos(dir) * d,
                  _py = y + Math.sin(dir) * d - 370 * _u * (1 - _u);
                g.line(_px, _py, _px - 18 * Math.cos(dir), _py - 18 * Math.sin(dir), 6 * (1 - _u), '#ffe788');
              }
            }
            for (var _i4 = 0; _i4 < 22; _i4++) {
              var age = a - .37 - .023 * _i4;
              if (age < 0) continue;
              var _p = clamp(age / .77),
                fly = Math.pow(clamp((age - 1.02) / .65), 2);
              if (fly >= 1) continue;
              var _px2 = (x + Math.cos(2.4 * _i4) * _p * (84 + _i4 % 6 * 28)) * (1 - fly) + (_i4 % 2 ? 601 : 96) * fly;
              var _py2 = (y + Math.sin(2.4 * _i4) * _p * 90 - (480 + _i4 % 4 * 50) * _p * (1 - _p)) * (1 - fly) - 45 * fly;
              var _r = (13 + _i4 % 4) * Math.min(1, age * 10);
              if (_i4 % 2) {
                g.poly([[_px2 - _r, _py2], [_px2, _py2 - _r * 1.24], [_px2 + _r, _py2], [_px2, _py2 + _r * 1.24]], '#8427af');
                g.poly([[_px2 - _r, _py2], [_px2, _py2 - _r * 1.24], [_px2 + _r, _py2], [_px2, _py2 + 4]], '#ef74ff');
              } else {
                disk(_px2, _py2, _r, '#ba6514');
                disk(_px2, _py2 - 2, _r * .87, '#ffde39');
                disk(_px2 - 3, _py2 - 6, _r * .39, '#fff8ad');
              }
            }
            if (a > 2.35 && a < 4.3) dialogue(g, '英雄 A', '救救我！');
            if (a > 4.42 && a < 5.24) {
              var _p2 = (a - 4.42) / .82;
              for (var _i5 = 0; _i5 < 10; _i5++) {
                var dx = Math.sin(_i5 * 2.4),
                  dy = Math.cos(_i5 * 2.4),
                  _d = 36 + _p2 * 82;
                g.line(world.hero[0] + dx * _d, world.hero[1] - 66 + dy * _d, world.hero[0] + dx * (_d + 26), world.hero[1] - 66 + dy * (_d + 26), 6 * (1 - _p2), '#fff3a4');
              }
            }
            if (a > 5.12) dialogue(g, '英雄 A', '得救了！');
          }
          if (n === 22 && t > 3.6) {
            R(228, 92, 264, 64, '#481d16dd', 12);
            L(360, 124, '北方据点', 30, '#ffe2a3');
            dialogue(g, '据点守卫', t < 6.5 ? '西边的据点失守了！' : '召集增援，准备反击！');
          }
          if (n >= 18 && n <= 21 || n === 23) {
            var officer = n === 20;
            var _text$n$split = text[n].split('　'),
              name = _text$n$split[0],
              msg = _text$n$split[1];
            if (n !== 23) bubble(officer ? world.officer : world.hero, '· '.repeat(1 + Math.floor(t * 4) % 3).trim());
            var letters = this.full ? msg.length : Math.floor(t * 17);
            dialogue(g, name, storyLine(n), letters >= msg.length ? '点击继续 ▶' : '', 384, letters);
            this.hits.push([360, 640, 720, 1280, function () {
              if (c.n !== n) return;
              if (letters < msg.length) {
                c.time = msg.length / 17 + .1;
                return;
              }
              c.advance();
            }]);
          }
          if (n >= 17 && n < 24 && (n > 17 || a >= 0)) {
            this.skipStory(function () {
              if (c.n === n) {
                c.enter(24);
                c.time = 8.9;
              }
            });
          }
          if (n === 24 && t >= 3.6 && t < 8.7) {
            dialogue(g, '军官', '快速打扫战场，\n这些家伙的物资都归我们了');
          }
          if (n === 24 && t >= 8.9) R(0, 0, 720, 1280, '#fffcf2' + Math.min(255, Math.round((t - 8.9) * 300)).toString(16).padStart(2, '0'));
        };
        _proto.rifleReveal = function rifleReveal(dt) {
          var _this2 = this;
          var c = this.c,
            g = this.g,
            a = c.time - c.finishedAt - 3.1;
          var smooth = function smooth(v) {
            v = Math.min(1, Math.max(0, v));
            return v * v * (3 - 2 * v);
          };
          var poly = function poly(pts, k) {
            return g.poly(pts, k);
          };
          var disk = function disk(x, y, r, k) {
            return poly(Array.from({
              length: 48
            }, function (_, i) {
              return [x + r * Math.cos(i * Math.PI / 24), y + r * Math.sin(i * Math.PI / 24)];
            }), k);
          };
          var alpha = function alpha(v) {
            return Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0');
          };
          var label = function label(y, str, size, opacity) {
            if (opacity === void 0) {
              opacity = 1;
            }
            g.label(360, y + 4, str, size, '#27331e' + alpha(opacity * .86));
            g.label(360, y, str, size, '#ffffef' + alpha(opacity));
          };
          if (typeof g.stage === 'object' && g.stage) g.stage.rifleReveal(a, dt);else g.rect(0, 0, 720, 1280, '#9dde96');
          // Leave the moving model clear in the centre; fade out to jade at the edges.
          var pos = function pos(angle, r) {
            return [360 + r * Math.cos(angle), 568 + 1.11 * r * Math.sin(angle)];
          };
          for (var i = 0; i < 48; i++) {
            var u = i * Math.PI / 24,
              v = (i + 1) * Math.PI / 24;
            poly([pos(u, 465), pos(v, 465), pos(v, 1000), pos(u, 1000)], '#438e77');
          }
          for (var j = 0; j < 22; j++) {
            var r = 465 - j * 15;
            var ring = [];
            for (var _i6 = 0; _i6 <= 48; _i6++) ring.push(pos(_i6 * Math.PI / 24, r));
            for (var _i7 = 48; _i7 >= 0; _i7--) ring.push(pos(_i7 * Math.PI / 24, r - 15.4));
            poly(ring, '#438e77' + alpha(smooth((r - 140) / 323)));
          }
          for (var _i8 = 0; _i8 < 15; _i8++) {
            var d = _i8 * Math.PI * 2 / 15 + .09 * Math.sin(_i8 * 73) + .018 * a;
            poly([pos(d, 177), pos(d - .061, 950), pos(d + .089, 950)], '#faffc81d');
          }
          var bloom = smooth((a - .86) / .14) * (1 - smooth((a - 1.02) / .29));
          if (bloom > 0) {
            for (var _i9 = 0; _i9 < 8; _i9++) disk(360, 570, (205 + 25 * _i9) * Math.sqrt(bloom), '#fff998' + alpha(.18 * bloom));
          }
          for (var _j = 0; _j < 16; _j++) {
            var q = (a * 1.15 + _j * .618) % 1,
              _d2 = _j * 2.4,
              _r2 = 97 + 171 * q;
            var x = 360 + _r2 * Math.cos(_d2),
              y = 563 + _r2 * .71 * Math.sin(_d2);
            var k = Math.sin(Math.PI * q);
            if (a > .88) g.line(x, y, x + Math.cos(_d2) * 53 * k, y + Math.sin(_d2) * 36 * k, 3, '#fff5a3' + alpha(.72 * k));
            if (_j % 3 === 0) {
              g.line(x - 7 * k, y, x + 7 * k, y, 2, '#fffbe1');
              g.line(x, y - 9 * k, x, y + 9 * k, 2, '#fffbe1');
            }
          }
          var h = smooth((a - .17) / .29);
          if (h > 0) {
            var s = .68 + .32 * h + .08 * Math.sin(Math.PI * h),
              _y = 320 - 35 * (1 - h);
            var banner = function banner(pts, k) {
              return poly(pts.map(function (_ref5) {
                var u = _ref5[0],
                  v = _ref5[1];
                return [360 + u * s, _y + v * s];
              }), k + alpha(h));
            };
            for (var _i10 = 0, _arr = [-1, 1]; _i10 < _arr.length; _i10++) {
              var _d3 = _arr[_i10];
              banner([[_d3 * 202, 1], [_d3 * 306, 3], [_d3 * 277, 39], [_d3 * 306, 74], [_d3 * 209, 70]], '#e99f24');
              banner([[_d3 * 208, 69], [_d3 * 256, 46], [_d3 * 209, 21]], '#9f5518');
            }
            for (var _i11 = 0; _i11 < 48; _i11++) {
              var _u2 = -256 + _i11 * 512 / 48,
                _v = _u2 + 10.9,
                b = 12 * Math.pow(_u2 / 256, 2),
                e = 12 * Math.pow(_v / 256, 2);
              var m = .5 + .5 * Math.cos(_i11 * .75);
              banner([[_u2, b - 47], [_v, e - 47], [_v, e + 37], [_u2, b + 37]], '#ff' + (193 + Math.round(27 * m)).toString(16) + (54 + Math.round(44 * m)).toString(16));
            }
            label(_y - 5, '装备升级', Math.round(49 * s), h);
          }
          if (a > .88) {
            var f = smooth((a - .88) / .29);
            label(752 + 22 * (1 - f), 'Lv.2', Math.round(45 + 17 * (1 - f)), f);
            g.rect(208, 815, 304, 66, '#183f35' + alpha(.59 * f), 15);
            disk(308, 848, 25, '#297975' + alpha(f));
            disk(308, 848, 21, '#65d7be' + alpha(f));
            disk(308, 846, 13, '#fafff7' + alpha(f));
            g.rect(291, 848, 34, 6, '#227c71' + alpha(f), 2);
            g.rect(291, 855, 34, 4, '#ffffff' + alpha(f), 2);
            g.label(393, 848, '步枪手', 30, '#ffffff' + alpha(f));
          }
          for (var _i12 = 0; _i12 < 32; _i12++) {
            var _q = (a - .91 - _i12 % 7 * .054) / 2.2;
            if (_q <= 0 || _q >= 1) continue;
            var _x = (_i12 * 173 + 51) % 720 + 25 * Math.sin(_i12 + 9 * _q),
              _y2 = _q * Math.pow(520 + 210 * Math.cos(_i12), 1.01);
            g.line(_x, _y2, _x + 10 * Math.cos(_i12 + _q * 8), _y2 + 9 * Math.sin(_i12 + _q * 9), 5, ['#ff5679', '#ffdf49', '#69dcff', '#c7f586'][_i12 % 4] + alpha(1 - _q));
          }
          if (a >= 2.65) {
            label(1120, '点击空白处继续', 25, .84 + .14 * Math.sin(a * 4));
            this.hits.push([360, 640, 720, 1280, function () {
              if (c.panel === 'unlocked') {
                c.panel = 'return';
                c.finishedAt = c.time;
                _this2.hits = [];
              }
            }]);
          }
        };
        _proto.homeUI = function homeUI(dt) {
          var _this3 = this;
          var g = this.g,
            c = this.c,
            t = c.time,
            p = c.panel;
          if (p === 'unlocked' && c.buildingTarget === 'barracks') {
            this.rifleReveal(dt);
            return;
          }
          var world = typeof g.stage === 'object' && g.stage ? g.stage.home(c, dt) : {
            castle: [495, 701],
            barracks: [346, 506]
          };
          var R = function R(x, y, w, h, k, r) {
            if (r === void 0) {
              r = 0;
            }
            return g.rect(x, y, w, h, k, r);
          };
          var L = function L(x, y, s, size, k) {
            if (size === void 0) {
              size = 26;
            }
            if (k === void 0) {
              k = '#213b37';
            }
            return g.label(x, y, s, size, k);
          };
          var P = function P(pts, k) {
            return g.poly(pts, k);
          };
          var D = function D(x, y, r, k) {
            return P(Array.from({
              length: 20
            }, function (_, i) {
              return [x + r * Math.sin(i * .314159), y + r * Math.cos(i * .314159)];
            }), k);
          };
          var hit = function hit(x, y, w, h, fn) {
            return _this3.hits.push([x, y, w, h, function () {
              if (c.panel === p) {
                fn();
                _this3.hits = [];
              }
            }]);
          };
          var ink = '#183832',
            gold = '#ffd16a',
            white = '#fffefa',
            green = '#187058';
          var click = function click(x, y, w, str, fn, col) {
            if (col === void 0) {
              col = green;
            }
            R(x - w / 2, y - 33, w, 76, '#152b2940', 15);
            R(x - w / 2, y - 38, w, 74, col, 15);
            L(x, y, str, 28, col === gold ? ink : white);
            hit(x, y, w, 80, fn);
          };
          var pointer = function pointer(x, y) {
            var a = 7 * Math.sin(t * 6);
            var pts = [[0, 0], [8, -4], [31, 16], [38, 10], [51, 13], [69, 26], [72, 45], [54, 66], [31, 61], [4, 41], [7, 31], [23, 34]].map(function (_ref6) {
              var u = _ref6[0],
                v = _ref6[1];
              return [x + u + a, y + v + a];
            });
            P(pts, white);
            pts.forEach(function (_ref7, i) {
              var x = _ref7[0],
                y = _ref7[1];
              var q = pts[(i + 1) % pts.length];
              g.line(x, y, q[0], q[1], 3, ink);
            });
            g.line(x + 52 + a, y + 69 + a, x + 76 + a, y + 45 + a, 14, '#64c968');
          };
          var icon = function icon(id, x, y, s) {
            if (s === void 0) {
              s = 1;
            }
            var shape = function shape(pts, col) {
              return P(pts.map(function (_ref8) {
                var u = _ref8[0],
                  v = _ref8[1];
                return [x + u * s, y + v * s];
              }), col);
            };
            if (id === 0) {
              for (var _i13 = 0, _arr2 = [-9, 6]; _i13 < _arr2.length; _i13++) {
                var v = _arr2[_i13];
                R(x - 17 * s, y + v * s, 34 * s, 14 * s, '#a45e2e', 4 * s);
                D(x - 14 * s, y + (v + 6) * s, 7 * s, '#ffd68c');
                D(x - 14 * s, y + (v + 6) * s, 3 * s, '#c88646');
              }
            } else if (id === 1) {
              shape([[-20, 7], [-10, -14], [8, -17], [20, 4], [7, 16], [-14, 15]], '#758497');
              shape([[-20, 7], [-10, -14], [8, -17], [1, 4]], '#e2e6eb');
              shape([[1, 4], [8, -17], [20, 4], [7, 16]], '#aebcca');
            } else if (id === 2) {
              R(x - 17 * s, y - 15 * s, 34 * s, 32 * s, '#d79542', 4 * s);
              R(x - 20 * s, y - 16 * s, 40 * s, 10 * s, '#ffca66', 2 * s);
              R(x - 4 * s, y - 16 * s, 8 * s, 33 * s, '#92572e');
              R(x - 6 * s, y - 5 * s, 12 * s, 10 * s, '#fff1ba', 2 * s);
            } else if (id === 3) {
              shape([[-23, -5], [-12, -17], [12, -17], [23, -5], [0, 20]], '#1673d8');
              shape([[-23, -5], [-12, -17], [12, -17], [23, -5]], '#95faff');
              shape([[-12, -5], [0, 20], [12, -5]], '#39d5ff');
              shape([[-12, -5], [0, -17], [12, -5]], white);
            } else {
              shape([[-24, -9], [18, -20], [25, 10], [-17, 21]], '#783dbe');
              shape([[-22, -8], [17, -17], [22, 6], [-16, 16]], '#c493ff');
              var _star = Array.from({
                length: 10
              }, function (_, i) {
                return [Math.sin(i * .628) * (i % 2 ? 5 : 11), -Math.cos(i * .628) * (i % 2 ? 5 : 11)];
              });
              shape(_star, '#fff2a6');
            }
          };
          var horde = function horde(x, y, s) {
            for (var _i14 = 0, _arr3 = [-2, 2, -1, 1, 0]; _i14 < _arr3.length; _i14++) {
              var i = _arr3[_i14];
              var u = x + i * 73 * s,
                v = y + Math.abs(i) * (-11 * s),
                r = s * (1 - .09 * Math.abs(i));
              var col = i === 0 ? '#ab3326' : '#782c28';
              for (var _i15 = 0, _arr4 = [-1, 1]; _i15 < _arr4.length; _i15++) {
                var d = _arr4[_i15];
                g.line(u + d * 11 * r, v + 30 * r, u + d * 29 * r, v + 78 * r, 19 * r, col);
                g.line(u + d * 24 * r, v, u + d * 48 * r, v - 30 * r, 16 * r, col);
                D(u + d * 48 * r, v - 30 * r, 10 * r, '#e76642');
              }
              R(u - 28 * r, v - 13 * r, 56 * r, 55 * r, col, 9 * r);
              D(u, v - 37 * r, 29 * r, '#511924');
              D(u, v - 53 * r, 32 * r, '#db4930');
              R(u - 35 * r, v - 46 * r, 70 * r, 10 * r, '#ff7846', 4 * r);
              for (var _i16 = 0, _arr5 = [-1, 1]; _i16 < _arr5.length; _i16++) {
                var _d4 = _arr5[_i16];
                D(u + _d4 * 12 * r, v - 25 * r, 4 * r, '#ffe76d');
                g.line(u + _d4 * 9 * r, v + 4 * r, u + _d4 * 16 * r, v + 34 * r, 6 * r, '#e05e37');
                R(u + (_d4 * 26 - 11) * r, v + 61 * r, 24 * r, 17 * r, '#491e26', 3 * r);
              }
              R(u - 26 * r, v + 23 * r, 52 * r, 8 * r, '#492029');
              R(u - 5 * r, v + 23 * r, 10 * r, 8 * r, '#ffac5f');
              g.line(u - 15 * r, v - 69 * r, u - 4 * r, v - 78 * r, 5 * r, '#ff9a58');
              g.line(u - 9 * r, v - 11 * r, u + 8 * r, v - 12 * r, 3 * r, '#ee9853');
            }
          };
          if (p === 'hero') {
            if (t < .72) {
              R(0, 0, 720, 1280, '#fffcf2' + Math.round(255 * (1 - t / .72)).toString(16).padStart(2, '0'));
              return;
            }
            R(115, 148, 490, 238, '#263835', 22);
            R(119, 152, 482, 230, white, 20);
            P([[446, 379], [506, 379], [502, 425]], white);
            R(125, 158, 470, 218, '#442932', 15);
            D(362, 266, 102, '#e56537');
            D(362, 266, 81, '#ffa649');
            horde(360, 267, 1.14);
            dialogue(g, '英雄 A', '僵尸军团已呼叫增援，他们即将发动\n大规模攻击，我们必须升级武器', '点击继续 ▶', 576);
            hit(360, 640, 720, 1280, function () {
              c.panel = 'incoming';
              c.alertAt = t;
              c.tone(410);
            });
            return;
          }
          var smooth = function smooth(q) {
            q = Math.min(1, Math.max(0, q));
            return q * q * (3 - 2 * q);
          };
          var star = function star(x, y, r, col) {
            return P(Array.from({
              length: 8
            }, function (_, j) {
              return [x + Math.cos(j * Math.PI / 4) * r * (j % 2 ? .26 : 1), y + Math.sin(j * Math.PI / 4) * r * (j % 2 ? .26 : 1)];
            }), col);
          };
          var confetti = function confetti(time) {
            for (var i = 0; i < 62; i++) {
              var a = (time - i % 13 * .055) / 2.7;
              if (a <= 0 || a >= 1) continue;
              var x = i * 131 % 720 + 36 * Math.sin(i + 7 * a),
                y = a * 1380 - 45;
              g.line(x, y, x + 10 * Math.cos(i + 17 * a), y + 12 * Math.sin(i + 14 * a), 5, ['#f04b48', gold, '#57c9ff', '#78ed9b'][i % 4]);
            }
          };
          if (p === 'focus') return;
          // Draw the same animated unit in the incoming warning, docked button and mission header.
          var mech = function mech(x, y, s, dark) {
            if (dark === void 0) {
              dark = false;
            }
            var color = function color(k) {
              return dark ? '#200f19' : k;
            };
            var poly = function poly(a, k) {
              return P(a.map(function (_ref9) {
                var u = _ref9[0],
                  v = _ref9[1];
                return [x + u * s, y + v * s];
              }), color(k));
            };
            var stroke = function stroke(a, b, u, v, w, k) {
              return g.line(x + a * s, y + b * s, x + u * s, y + v * s, w * s, color(k));
            };
            var dot = function dot(a, b, r, k) {
              return D(x + a * s, y + b * s, r * s, color(k));
            };
            for (var _i17 = 0, _arr6 = [-1, 1]; _i17 < _arr6.length; _i17++) {
              var d = _arr6[_i17];
              stroke(45 * d, 63, 65 * d, 134, 57, '#20263a');
              stroke(54 * d, 91, 80 * d, 110, 37, '#a83432');
              stroke(37 * d, 76, 62 * d, 123, 16, '#e95840');
              stroke(76 * d, 3, 178 * d, 29, 76, '#27334f');
              dot(145 * d, 23, 54, '#151e34');
              dot(145 * d, 18, 47, '#526485');
            }
            poly([[-201, -65], [-143, -43], [-126, 50], [-171, 79], [-221, 32], [-235, -37]], '#922639');
            poly([[-229, -40], [-189, -30], [-169, 53], [-211, 27]], '#e75b3e');
            stroke(-171, 3, -211, -160, 61, '#263654');
            stroke(-184, -8, -221, -160, 24, '#657393');
            dot(-211, -160, 32, '#93a3c0');
            dot(-211, -160, 24, '#212a47');
            dot(-211, -160, 15, '#141929');
            stroke(-213, -7, -179, 2, 13, '#ffbd57');
            dot(172, 21, 59, '#952d3c');
            dot(181, 15, 49, '#263450');
            for (var _i18 = 0, _arr7 = [[0, -24], [20, 1], [-12, 19], [17, 30]]; _i18 < _arr7.length; _i18++) {
              var _arr7$_i = _arr7[_i18],
                u = _arr7$_i[0],
                v = _arr7$_i[1];
              stroke(172 + u, 12 + v, 241 + u, -23 + v, 28, '#171c36');
              stroke(172 + u, 5 + v, 241 + u, -30 + v, 11, '#647595');
              dot(241 + u, -23 + v, 15, '#b1b2c5');
              dot(241 + u, -23 + v, 10, '#17172f');
            }
            stroke(-54, -76, -43, -140, 8, '#616e83');
            dot(-43, -140, 11, '#ffbd56');
            poly([[-99, -63], [-58, -99], [108, -70], [87, 92], [-86, 78], [-114, 55]], '#732433');
            poly([[-99, -63], [-58, -99], [-78, 59], [-114, 55]], '#3b3950');
            poly([[-58, -99], [108, -70], [88, 74], [-78, 59]], '#c83632');
            poly([[-58, -99], [108, -70], [105, -58], [-48, -83], [-67, 55], [-78, 59]], '#fc7651');
            poly([[27, -79], [106, -66], [97, -5], [12, -16]], '#e5523e');
            stroke(26, -76, 7, 55, 10, '#772331');
            for (var _i19 = 0, _arr8 = [31, 46]; _i19 < _arr8.length; _i19++) {
              var _v2 = _arr8[_i19];
              stroke(43, _v2, 70, _v2 + 4, 7, '#782032');
            }
            dot(17, -8, 36, '#fe7622');
            dot(17, -8, 25, '#ffcd6a');
            if (!dark) {
              D(x + 17 * s, y - 8 * s, (15 + 3 * Math.sin(t * 12)) * s, '#fffad2');
              if (s > .42) {
                for (var j = 0; j < 7; j++) {
                  var a = (t * 1.3 + j / 7) % 1;
                  D(x + (-211 - 39 * a + 12 * Math.sin(a * 9)) * s, y - (190 + a * 116) * s, (8 + 13 * a) * s, '#ecfaff60');
                }
                if (Math.sin(t * 12) > .2) for (var _i20 = 0, _arr9 = [[-46, -124, -10, -112], [-10, -112, -31, -91], [-31, -91, 5, -64]]; _i20 < _arr9.length; _i20++) {
                  var _arr9$_i = _arr9[_i20],
                    _u3 = _arr9$_i[0],
                    _v3 = _arr9$_i[1],
                    _a = _arr9$_i[2],
                    b = _arr9$_i[3];
                  stroke(_u3, _v3, _a, b, 5, '#aefaff');
                }
              }
            }
          };
          var countdown = function countdown() {
            var total = Math.max(0, Math.ceil(865 - (t - c.alertAt)));
            return [Math.floor(total / 60), total % 60].map(function (v) {
              return String(v).padStart(2, '0');
            }).join(':');
          };
          if (p === 'incoming') {
            var a = t - c.alertAt,
              f = smooth((a - .86) / .66);
            var x = 360 - 283 * f,
              y = 626 - 432 * f - 126 * Math.sin(f * Math.PI),
              s = (.78 - .55 * f) * (.52 + .48 * smooth(a / .23) + .11 * Math.sin(Math.PI * smooth(a / .36)));
            D(x, y, 201 * s, '#ff3e201f');
            D(x, y, 172 * s, '#ff931834');
            for (var i = 0; i < 14; i++) {
              var d = i * Math.PI / 7 + t * .32;
              P([[x, y], [x + 242 * s * Math.cos(d), y + 242 * s * Math.sin(d)], [x + 220 * s * Math.cos(d + .14), y + 220 * s * Math.sin(d + .14)]], '#ffdd754b');
            }
            mech(x, y, s);
            if (f < .65) {
              R(x - 110, y + 124, 220, 53, '#1f2229c9', 11);
              L(x, y + 150, '敌军来袭', 30, white);
            }
            return;
          }
          if (p === 'pin') {
            var _ref10 = c.focusTo === 1 ? world.castle : world.barracks,
              _x2 = _ref10[0],
              _y3 = _ref10[1];
            var h = _y3 + 66,
              b = h - 119 + 11 * Math.sin(t * 6);
            D(_x2, h, 57 + 6 * Math.sin(t * 6), '#d0ff7c75');
            D(_x2, h, 49, '#295a38');
            D(_x2, h, 44, '#81d74b');
            D(_x2, h, 37, '#50b744');
            P([[-26, 0], [0, -26], [26, 0], [12, 0], [12, 20], [-12, 20], [-12, 0]].map(function (_ref11) {
              var a = _ref11[0],
                d = _ref11[1];
              return [_x2 + a, h + d];
            }), white);
            var _loop = function _loop() {
              var _step3$value = _step3.value,
                s = _step3$value[0],
                k = _step3$value[1];
              P([[-25, -49], [25, -49], [25, 0], [48, 0], [0, 48], [-48, 0], [-25, 0]].map(function (_ref12) {
                var u = _ref12[0],
                  v = _ref12[1];
                return [_x2 + s * u, b + s * v];
              }), k);
            };
            for (var _iterator3 = _createForOfIteratorHelperLoose([[1.13, '#ac5a16'], [1.06, white], [1, '#ffb614']]), _step3; !(_step3 = _iterator3()).done;) {
              _loop();
            }
            R(_x2 - 20, b - 41, 40, 11, '#ffdc5f', 4);
            hit(_x2, h - 56, 171, 267, function () {
              c.panel = c.focusTo === 1 ? 'castle' : 'barracks';
              c.tone(560);
            });
            return;
          }
          if (p === 'mission') {
            var _a2 = t - c.missionAt,
              enter = smooth(_a2 / .28),
              _y4 = 84 * (1 - enter);
            var done = c.castleLevel === 2;
            R(0, 0, 720, 1280, '#07101a' + Math.round(211 * smooth(_a2 / .17)).toString(16).padStart(2, '0'));
            if (_a2 < .045) return;
            R(39, 323 + _y4, 642, 788, '#0a162779', 27);
            R(39, 310 + _y4, 642, 792, '#dcecf1', 24);
            R(39, 310 + _y4, 642, 360, '#4468a2', 23);
            for (var _i21 = 0; _i21 < 12; _i21++) R(39, 495 + _y4 + _i21 * 15, 642, 16, '#dcecf1' + Math.round(255 * (_i21 + 1) / 12).toString(16).padStart(2, '0'));
            D(361, 411 + _y4, 282, '#ff36322b');
            D(361, 411 + _y4, 244, '#ff353530');
            for (var j = 0; j < 26; j++) {
              var _d5 = j * 2.4,
                r = 110 + 45 * Math.sin(j * 41 + t * 3);
              P([[490, 374 + _y4], [490 + Math.cos(_d5) * r, 374 + _y4 + Math.sin(_d5) * r], [490 + Math.cos(_d5 + .27) * r * .8, 374 + _y4 + Math.sin(_d5 + .27) * r * .8]], j % 2 ? '#ffb43e' : '#fff398');
            }
            mech(335, 411 + _y4, 1.08 + .08 * Math.sin(Math.PI * enter), _a2 < .43);
            if (_a2 < .64) {
              var _f = Math.sin(Math.PI * Math.min(1, _a2 / .64));
              for (var _i22 = 0; _i22 < 4; _i22++) D(354, 403 + _y4, (102 - 25 * _i22) * _f, ['#ff151534', '#ff5e2059', '#ff9e35a1', '#fffbbc'][_i22]);
              P([[354 - 242 * _f, 403 + _y4], [354, 393 + _y4], [354 + 242 * _f, 403 + _y4], [354, 413 + _y4]], '#fff9bc');
            }
            for (var _i23 = 0; _i23 < 11; _i23++) D(59 + _i23 * 60, 634 + _y4 + 9 * Math.cos(_i23 * 4 + t), 49 + 10 * Math.sin(_i23), '#dcecf19a');
            L(641, 354 + _y4, '×', 42, white);
            hit(640, 354 + _y4, 70, 75, function () {
              return c.panel = c.claimed ? 'done' : c.barracksLevel === 2 && !done ? 'return' : 'alert';
            });
            if (_a2 < .22) return;
            for (var _i24 = 0, _arr10 = [-3, 3]; _i24 < _arr10.length; _i24++) {
              var _d6 = _arr10[_i24];
              L(360 + _d6, 625 + _y4 + 3, '敌军来袭', 54, white);
            }
            L(360, 625 + _y4, '敌军来袭', 54, '#1269ba');
            R(243, 665 + _y4, 234, 58, '#3a3743de', 12);
            L(360, 694 + _y4, '00:' + countdown(), 36, '#ff7060');
            if (_a2 < .33) return;
            g.line(139, 756 + _y4, 292, 756 + _y4, 2, '#a9bfcb');
            g.line(428, 756 + _y4, 581, 756 + _y4, 2, '#a9bfcb');
            L(360, 756 + _y4, '奖励', 26);
            for (var _i25 = 0; _i25 < 2; _i25++) {
              var _x3 = 295 + 130 * _i25,
                v = 825 + _y4 + 32 * (1 - smooth((_a2 - .33 - _i25 * .05) / .21));
              R(_x3 - 52, v - 50, 104, 105, _i25 ? '#6f358b' : '#bc7320', 12);
              R(_x3 - 49, v - 47, 98, 96, _i25 ? '#c375ec' : '#ffbc41', 10);
              icon(4 - _i25, _x3 - 4, v - 8, 1.43);
              L(_x3 + 25, v + 31, _i25 ? '50' : '5', 23, '#392331');
              L(_x3 + 24, v + 29, _i25 ? '50' : '5', 23, white);
            }
            var _loop2 = function _loop2(_i26) {
              if (_a2 < .48 + _i26 * .08) return 1; // continue
              var level = _i26 ? c.barracksLevel : c.castleLevel,
                ok = level === 2;
              var v = 938 + _y4 + _i26 * 94 + 32 * (1 - smooth((_a2 - .48 - _i26 * .08) / .17));
              R(54, v - 41, 612, 83, '#f8fdff', 10);
              P([[77, v + 18], [101, v - 23], [125, v + 18]], ok ? green : '#b7c7ce');
              L(101, v + 5, ok ? '✓' : '!', 21, white);
              L(289, v, (_i26 ? '步枪兵营' : '主堡') + '升至2级  (' + level + '/2)', 24, '#283d4c');
              var active = !ok || !_i26 && !c.claimed;
              R(496, v - 31, 154, 66, active ? ok ? '#166342' : '#165397' : '#9aaeb5', 11);
              R(498, v - 30, 150, 59, active ? ok ? '#2ca66a' : '#359bf0' : '#bbccd2', 10);
              R(502, v - 28, 142, 9, '#ffffff52', 4);
              L(573, v, ok ? _i26 ? '已完成' : c.claimed ? '已领取' : '领取' : '前往', 25, white);
              if (active) hit(573, v, 162, 82, function () {
                if (ok) c.claimMission();else {
                  c.guidePin = true;
                  c.focusBuilding(_i26 ? -1 : 1);
                  c.tone(410);
                }
              });
            };
            for (var _i26 = 0; _i26 < 2; _i26++) {
              if (_loop2(_i26)) continue;
            }
            return;
          }
          var taskBar = function taskBar() {
            var complete = c.castleLevel === 2;
            var blue = '#008fcc';
            P([[27, 1129], [32, 1117], [347, 1117], [352, 1129]], '#ffe898');
            R(27, 1129, 325, 66, '#ffedcf', 5);
            R(30, 1129, 319, 2, '#fff9e9');
            R(47, 1148, 28, 31, blue, 4);
            R(54, 1144, 14, 8, '#ffcb49', 3);
            g.label(61, 1164, complete ? '✓' : '!', 23, '#ffffff', .5, true);
            g.label(166, 1162, '将主堡升至2级', 24, '#593720', .5, true);
            g.label(280, 1162, c.castleLevel + '/2', 25, blue, .5, true);
            g.line(319, 1152, 328, 1162, 4, blue);
            g.line(328, 1162, 319, 1172, 4, blue);
            if (p === 'alert' || p === 'return') hit(189, 1156, 325, 78, function () {
              if (complete) c.showMission();else c.focusBuilding(1);
            });
          };
          if (p === 'gift' || p === 'celebrate') {
            var hq = c.buildingTarget === 'castle',
              _age = t - c.finishedAt;
            var _ref13 = hq ? world.castle : world.barracks,
              _x4 = _ref13[0],
              _y5 = _ref13[1];
            if (p === 'gift') {
              var _s = .74 + .26 * smooth(_age / .18) + .055 * Math.sin(_age * 9);
              var shape = function shape(pts, col) {
                return P(pts.map(function (_ref14) {
                  var u = _ref14[0],
                    v = _ref14[1];
                  return [_x4 + u * _s, _y5 - 53 + v * _s];
                }), col);
              };
              var _loop3 = function _loop3() {
                var side = _arr11[_i27];
                var f = function f(u, v) {
                  return [u * side, v];
                };
                shape([f(0, 5), f(87, -33), f(87, 41), f(0, 83)], side < 0 ? '#f7a12b' : '#dd6a24');
                shape([f(0, -12), f(95, -53), f(95, -22), f(0, 22)], side < 0 ? '#ffce51' : '#ff9233');
                shape([f(32, -26), f(55, -36), f(55, 57), f(32, 68)], side < 0 ? '#f04430' : '#b42c25');
              };
              for (var _i27 = 0, _arr11 = [-1, 1]; _i27 < _arr11.length; _i27++) {
                _loop3();
              }
              shape([[-95, -53], [0, -97], [95, -53], [0, -10]], '#ffda5b');
              for (var _i28 = 0, _arr12 = [-1, 1]; _i28 < _arr12.length; _i28++) {
                var _d7 = _arr12[_i28];
                shape([[-57 * _d7, -71], [-35 * _d7, -81], [58 * _d7, -36], [36 * _d7, -26]], '#ef5331');
              }
              D(_x4, _y5 - 108, 42 * _s, '#b65616');
              D(_x4, _y5 - 114, 41 * _s, '#ffbb32');
              D(_x4, _y5 - 114, 32 * _s, '#ec871a');
              star(_x4, _y5 - 114, 29 * _s, '#fff5a3');
              for (var _j2 = 0; _j2 < 7; _j2++) star(_x4 + 104 * Math.sin(_j2 * 2.4 + _age), _y5 - 59 + 97 * Math.cos(_j2 * 2.4 + _age), 5 + 4 * Math.sin(_age * 7 + _j2), white);
              taskBar();
              R(188, 830, 344, 66, '#182d30e8', 18);
              L(360, 862, '点击礼盒完成升级', 27, gold);
              pointer(_x4 + 54, _y5 - 17);
              hit(_x4, _y5 - 59, 234, 235, function () {
                return c.openGift();
              });
              return;
            }
            if (hq && _age < 2.45) taskBar();
            if (_age >= 1.95 && _age < 2.98) {
              var _a3 = (_age - 1.95) / 1.03;
              D(_x4, _y5 - 50, 145 * (1 - _a3), '#fffac2ae');
              for (var _i29 = 0; _i29 < 17; _i29++) {
                var dx = Math.cos(_i29 * 2.4),
                  dy = Math.sin(_i29 * 2.4),
                  _r3 = (42 + _i29 % 5 * 36) * Math.sqrt(_a3);
                g.line(_x4 + dx * _r3 * .35, _y5 - 50 + dy * _r3 * .35, _x4 + dx * _r3, _y5 - 50 + dy * _r3, 12 * (1 - _a3), '#ffe882bf');
                star(_x4 + dx * _r3, _y5 - 50 + dy * _r3, 16 * (1 - _a3), white);
              }
            }
            if (!hq) return;
            var wall = world.walls || [];
            if (_age > 3.25 && _age < 6.76) for (var _j3 = 0; _j3 < wall.length; _j3++) {
              var _wall$_j = wall[_j3],
                _a4 = _wall$_j[0],
                _b = _wall$_j[1],
                _wall = wall[(_j3 + 1) % 6],
                u = _wall[0],
                _v4 = _wall[1];
              for (var _i30 = 0; _i30 < 10; _i30++) {
                var k = (_age - 3.25 - .07 * (_j3 + _i30 % 4)) % 1.28 / 1.28;
                if (k <= 0) continue;
                var size = (23 + 18 * k) * Math.sin(Math.PI * k) * (1 - smooth((_age - 5.9) / .86));
                D(_a4 + (u - _a4) * _i30 / 10 + 10 * Math.sin(_i30 * 32 + k * 3), _b + (_v4 - _b) * _i30 / 10 - 48 * k, size, '#fff9e6c7');
              }
            }
            if (_age >= 6 && _age < 7.55 && wall.length) {
              var _k = Math.sin((_age - 6) * Math.PI / 1.55);
              P(wall, '#ffe581' + Math.round(_k * 130).toString(16).padStart(2, '0'));
              wall.forEach(function (_ref15, i) {
                var x = _ref15[0],
                  y = _ref15[1];
                var b = wall[(i + 1) % 6];
                g.line(x, y, b[0], b[1], 13 * _k, '#ffdc74aa');
              });
            }
            if (_age > 6.7) {
              for (var _j4 = 0; _j4 < 10; _j4++) {
                var _a5 = (_age - 6.7 - _j4 * .265) / .97;
                if (_a5 < 0 || _a5 >= 1) continue;
                var _bx = 360 + 213 * Math.cos(2.4 * _j4),
                  _by = 514 + 165 * Math.sin(_j4 * 2.4);
                for (var _i31 = 0; _i31 < 16; _i31++) {
                  var _r4 = (88 + 27 * (_i31 % 2)) * (1 - Math.pow(1 - _a5, 3)),
                    _dx = Math.sin(_i31 * .393),
                    _dy = Math.cos(_i31 * .393);
                  var px = _bx + _dx * _r4,
                    py = _by + _dy * _r4 + 60 * _a5 * _a5;
                  g.line(px, py, px - 23 * _dx * (1 - _a5), py - 23 * _dy * (1 - _a5), 5 * (1 - _a5), [gold, '#84ffdc', '#ff8372', '#74caff'][_j4 % 4]);
                  D(px, py, 3 * (1 - _a5), white);
                }
              }
              confetti(_age - 6.7);
            }
            return;
          }
          if (p === 'unlocked') {
            var _age2 = t - c.finishedAt - 10.4;
            var pop = function pop(a) {
              var k = smooth(a / .43);
              return k + .16 * Math.sin(k * Math.PI);
            };
            R(0, 0, 720, 1280, '#0a1018' + Math.round(212 * smooth(_age2 / .26)).toString(16).padStart(2, '0'));
            var _s2 = pop(_age2),
              cy = 328;
            var _shape = function _shape(pts, col) {
              return P(pts.map(function (_ref16) {
                var u = _ref16[0],
                  v = _ref16[1];
                return [360 + _s2 * u, cy + _s2 * v];
              }), col);
            };
            if (_s2 > .02) {
              for (var _i32 = 0; _i32 < 18; _i32++) {
                var _a6 = _i32 * Math.PI / 9 + t * .24,
                  _r5 = 216 + 60 * Math.cos(_i32 * 17);
                _shape([[0, 0], [_r5 * Math.cos(_a6), _r5 * Math.sin(_a6)], [_r5 * Math.cos(_a6 + .12), _r5 * Math.sin(_a6 + .12)]], '#ffcd4826');
              }
              for (var _i33 = 0, _arr13 = [-1, 1]; _i33 < _arr13.length; _i33++) {
                var _d8 = _arr13[_i33];
                for (var _j5 = 0; _j5 < 3; _j5++) {
                  var _y6 = -84 + _j5 * 44,
                    w = 246 - 35 * _j5;
                  _shape([[60 * _d8, _y6 + 20], [w * _d8, _y6 - 20], [(w - 22) * _d8, _y6 + 24], [59 * _d8, _y6 + 64]], '#ab5721');
                  _shape([[60 * _d8, _y6 + 12], [w * _d8, _y6 - 26], [(w - 20) * _d8, _y6 + 12], [59 * _d8, _y6 + 54]], _j5 === 0 ? '#fff095' : '#ffc850');
                }
              }
              for (var _iterator4 = _createForOfIteratorHelperLoose([[120, '#a85618'], [112, '#ffca46'], [99, '#fff1a0'], [90, '#204c46']]), _step4; !(_step4 = _iterator4()).done;) {
                var _step4$value = _step4.value,
                  _r6 = _step4$value[0],
                  _k2 = _step4$value[1];
                _shape([[0, -_r6], [_r6, 0], [0, _r6], [-_r6, 0]], _k2);
              }
              L(360, cy, '2', Math.max(1, Math.round(93 * _s2)), '#fff1a1');
              L(360, 144, '主堡升级', Math.max(1, Math.round(48 * _s2)), white);
              for (var _i34 = 0; _i34 < 9; _i34++) star(360 + _s2 * 205 * Math.sin(_i34 * 2.4), cy + 87 * _s2 * Math.cos(_i34 * 2.4), _s2 * (7 + 5 * Math.sin(5 * t + _i34)), white);
            }
            if (_age2 > .31) {
              var _y7 = 482 + 50 * (1 - smooth((_age2 - .31) / .3));
              R(74, _y7, 572, 136, '#f8ffff24', 16);
              L(189, _y7 + 45, '主堡等级', 26, white);
              L(420, _y7 + 45, 'Lv.1', 27, white);
              L(478, _y7 + 45, '›', 34, gold);
              L(549, _y7 + 45, 'Lv.2', 29, '#92ff9d');
              L(189, _y7 + 96, '营地范围', 26, white);
              L(490, _y7 + 96, '已扩建', 27, '#92ff9d');
            }
            if (_age2 > .65) {
              var _k3 = pop(_age2 - .65),
                _y8 = 842;
              L(360, 696, '解锁新建筑', 32, gold);
              var model = function model(pts, col) {
                return P(pts.map(function (_ref17) {
                  var u = _ref17[0],
                    v = _ref17[1];
                  return [360 + u * _k3, _y8 + v * _k3];
                }), col);
              };
              for (var _i35 = 0; _i35 < 14; _i35++) {
                var _a7 = _i35 * Math.PI / 7 + t * .36;
                model([[0, 0], [134 * Math.cos(_a7), 104 * Math.sin(_a7)], [134 * Math.cos(_a7 + .13), 104 * Math.sin(_a7 + .13)]], '#9bf5ea30');
              }
              model([[-123, 22], [-63, -20], [62, -20], [123, 22], [62, 79], [-63, 79]], '#428476');
              model([[-123, 12], [-63, -33], [62, -33], [123, 12], [62, 64], [-63, 64]], '#c5f2d6');
              model([[-75, -24], [0, 5], [0, 53], [-75, 21]], '#2f7761');
              model([[75, -24], [0, 5], [0, 53], [75, 21]], '#1b4f49');
              model([[-75, -24], [0, -56], [75, -24], [0, 9]], '#76b798');
              for (var _i36 = 0, _arr14 = [-44, -3, 38]; _i36 < _arr14.length; _i36++) {
                var _u4 = _arr14[_i36];
                model([[_u4 - 14, -8], [_u4 + 8, -81], [_u4 + 32, -73], [_u4 + 9, 1]], '#497281');
                model([[_u4 - 10, -7], [_u4 + 12, -80], [_u4 + 24, -76], [_u4 + 2, -3]], white);
                model([[_u4 + 7, -79], [_u4 + 28, -104], [_u4 + 32, -71]], '#ff6240');
                model([[_u4 - 6, -28], [_u4 + 15, -21], [_u4 + 18, -31], [_u4 - 3, -38]], gold);
              }
              L(360, 983, '导弹兵营', Math.round(33 * Math.max(.1, _k3)), white);
            }
            confetti(_age2);
            if (_age2 > 1.08) {
              L(360, 1132 + 5 * Math.sin(t * 5), '点击任意位置继续', 24, '#ffecbb');
              hit(360, 640, 720, 1280, function () {
                return c.panel = 'alert';
              });
            }
            return;
          }
          var wallet = [c.wood, c.stone, c.stock, c.diamonds, c.tickets];
          R(15, 35, 690, 72, '#142f31f2', 19);
          wallet.forEach(function (value, i) {
            icon(i, 48 + i * 138, 70, .88);
            L(107 + i * 138, 70, String(value), 24, white);
          });
          var _world$castle = world.castle,
            ax = _world$castle[0],
            ay = _world$castle[1],
            _world$barracks = world.barracks,
            bx = _world$barracks[0],
            by = _world$barracks[1];
          var badge = function badge(x, y, str) {
            R(x - 89, y + 23, 178, 39, '#18312de6', 11);
            L(x, y + 43, str, 20, white);
          };
          var modal = ['mission', 'castle', 'barracks', 'reward'].includes(p);
          if (!modal) {
            badge(ax, ay, '主堡  Lv.' + c.castleLevel);
            badge(bx, by, '步枪兵营  Lv.' + c.barracksLevel);
          }
          if (p === 'return' || p === 'alert' || p === 'building') taskBar();
          if (p === 'alert' || p === 'return' || p === 'done' || p === 'building') {
            var _done = c.castleLevel === 2;
            var guide = p === 'alert' && !_done && c.missionAt === 0;
            if (guide) {
              R(0, 0, 720, 1280, '#0713246a');
              this.hits = [];
            }
            R(27, 147, 236, 60, _done ? '#217452' : '#b43420', 5);
            R(27, 141, 236, 60, _done ? '#329673' : '#f95433', 5);
            R(31, 141, 228, 2, '#ffffff66');
            R(157, 153, 1, 36, '#50211477');
            R(158, 153, 1, 36, '#ffffff66');
            g.label(92, 171, '敌军来袭', 24, '#ffffff', .5, true);
            g.label(210, 171, _done ? c.claimed ? '已完成' : '领取奖励' : countdown(), _done ? 22 : 28, '#ffffff', .5, true);
            if (p !== 'building') hit(145, 175, 236, 68, function () {
              return c.showMission();
            });
            if (guide || p === 'alert' && _done && !c.claimed) pointer(245, 200);
            if (guide) return;
            if (p === 'return') {
              R(137, 891, 446, 68, ink, 18);
              L(360, 925, '兵营已升级，可继续升级主堡', 25, white);
              D(ax, ay - 103, 33, green);
              L(ax, ay - 104, '↑', 44, white);
              pointer(ax + 9, ay - 97);
              hit(ax, ay - 42, 210, 245, function () {
                return c.focusBuilding(1);
              });
            }
            if (!_done && p === 'alert') hit(ax, ay - 20, 160, 160, function () {
              return c.focusBuilding(1);
            });
            if (c.claimed) {
              R(138, 1000, 444, 67, ink, 14);
              L(360, 1033, '主堡已升至 2 级 · 奖励已领取', 25, gold);
            }
          }
          if (p === 'building') {
            var _castle = c.buildingTarget === 'castle',
              _ref18 = _castle ? world.castle : world.barracks,
              _x5 = _ref18[0],
              _y9 = _ref18[1];
            var q = 1 - c.remaining / (_castle ? 5 : 3);
            R(_x5 - 91, _y9 - 111, 191, 63, '#101c20ed', 14);
            D(_x5 - 73, _y9 - 81, 34, '#172828');
            D(_x5 - 73, _y9 - 81, 28, '#245741');
            L(_x5 - 73, _y9 - 84, '↑', 40, '#88ff72');
            for (var _j6 = 0; _j6 < Math.floor(q * 40); _j6++) {
              var _a8 = _j6 * Math.PI / 20,
                _b2 = _a8 + Math.PI / 20;
              g.line(_x5 - 73 + 31 * Math.sin(_a8), _y9 - 81 - 31 * Math.cos(_a8), _x5 - 73 + 31 * Math.sin(_b2), _y9 - 81 - 31 * Math.cos(_b2), 5, '#87f976');
            }
            L(_x5 + 24, _y9 - 82, '00:0' + Math.ceil(c.remaining - 1e-8), 33, white);
            R(_x5 - 33, _y9 - 58, 122 * q, 5, '#83eb68', 2);
            R(218, 265, 284, 56, '#18312de6', 14);
            L(360, 293, (_castle ? '主堡' : '步枪兵营') + '升级中', 26, white);
            return;
          }
          var age = t - c.finishedAt;
          if (age < 1.2 && !modal) {
            var _ref19 = c.buildingTarget === 'castle' ? world.castle : world.barracks,
              _x6 = _ref19[0],
              _y10 = _ref19[1];
            for (var _j7 = 0; _j7 < 18; _j7++) {
              var _a9 = _j7 * 2.4,
                _r7 = 72 + age * 85;
              D(_x6 + _r7 * Math.cos(_a9), _y10 - 50 + _r7 * .73 * Math.sin(_a9) - age * 36, 6 * (1 - age / 1.2), gold);
            }
          }
          if (!modal) return;
          R(0, 115, 720, 1165, '#08182091');
          var reward = p === 'reward',
            castle = p === 'castle',
            locked = castle && c.barracksLevel < 2;
          var title = reward ? '获得奖励' : castle ? '主堡' : '步枪兵营';
          R(53, 278, 614, 687, '#10292988', 26);
          R(53, 268, 614, 687, '#fffdf5', 26);
          R(53, 268, 614, 140, '#19584b', 25);
          R(53, 371, 614, 37, '#19584b');
          L(360, 322, title, 38, white);
          L(360, 378, reward ? '主堡升级完成' : 'Lv.1   →   Lv.2', 24, gold);
          if (!reward) {
            L(619, 315, '×', 42, white);
            hit(619, 315, 78, 82, function () {
              c.focusBuilding(0);
              c.panel = c.claimed ? 'done' : c.barracksLevel === 2 && c.castleLevel === 1 ? 'return' : 'alert';
            });
          }
          if (reward) {
            L(360, 479, '将主堡升至 2 级', 35);
            L(360, 536, c.castleLevel === 2 ? '已完成  1 / 1' : '进行中  0 / 1', 24, green);
            for (var _i37 = 0; _i37 < 2; _i37++) {
              var _x7 = 237 + 246 * _i37;
              R(_x7 - 106, 584, 212, 173, _i37 ? '#ede1fc' : '#d6f3fc', 19);
              icon(_i37 + 3, _x7, 643, 1.94);
              L(_x7, 719, _i37 ? '招募券 × 5' : '钻石 × 50', 27);
            }
            click(360, 857, 345, '确定', function () {
              return c.panel = 'done';
            }, gold);
          } else {
            L(360, 453, '升级消耗', 26, green);
            for (var _i38 = 0; _i38 < (castle ? 3 : 2); _i38++) {
              var _y11 = 518 + 69 * _i38;
              icon(_i38, 139, _y11);
              L(211, _y11, ['木头', '石头', '物资'][_i38], 26);
              L(486, _y11, wallet[_i38] + ' / ' + (castle ? 100 : 50), 27, green);
            }
            R(85, 703, 550, 83, locked ? '#ffebdc' : '#e2f3de', 14);
            L(360, 745, castle ? locked ? '前置条件   步枪兵营需升至 2 级' : '步枪兵营 2 级   已满足' : '升级耗时   00:03', 26, locked ? '#ae421e' : green);
            click(360, 863, 411, locked ? '前往升级步枪兵营' : castle ? '升级主堡   00:05' : '升级步枪兵营   00:03', function () {
              if (locked) c.focusBuilding(-1);else c.startWork();
            }, locked ? '#247aaa' : green);
            if (locked) pointer(501, 875);
          }
        };
        _proto.drawGame = function drawGame(dt) {
          var _this4 = this,
            _g$hud3;
          var g = this.g,
            c = this.c,
            old = c.n;
          c.tick(dt);
          this.clock += dt;
          if (old !== c.n) {
            this.rev = true;
            this.full = false;
          }
          var n = c.n,
            t = c.time,
            F = c.fight,
            T = this.clock;
          this.hits = [];
          g.clear();
          if (n === 25) {
            this.homeUI(dt);
            return;
          }
          if (n >= 17 && !F) {
            this.rescueScene(dt);
            return;
          }
          if (n === 4 || F === 2) {
            drawFirst(g, c, this.hits, dt);
            return;
          }
          var R = function R(x, y, w, h, k, r) {
              if (r === void 0) {
                r = 0;
              }
              return g.rect(x, y, w, h, k, r);
            },
            L = function L(x, y, s, size, k) {
              if (size === void 0) {
                size = 23;
              }
              if (k === void 0) {
                k = '#fff4d5';
              }
              return g.label(x, y, s, size, k);
            };
          var button = function button(x, y, w, h, s, fn, k) {
            if (k === void 0) {
              k = '#e89838';
            }
            R(x - w / 2, y - h / 2 + 5, w, h, '#412d25', 13);
            R(x - w / 2, y - h / 2, w, h, k, 13);
            L(x, y, s, 23);
            _this4.hits.push([x, y, w, h, fn]);
          };
          var hex = function hex(x, y, r, k) {
            return g.poly(Array.from({
              length: 6
            }, function (_, i) {
              return [x + r * Math.cos(i * Math.PI / 3), y + r * .7071 * Math.sin(i * Math.PI / 3)];
            }), k);
          };
          var run = n === 1 ? Math.max(0, 1 - t / 6.25) : 0,
            fetch = n === 11 ? 1 - Math.abs(1 - t / 3) : 0;
          var rowHalf = 39.19 * (F && typeof g.stage === "object" && g.stage ? g.stage.projection : 1);
          var focus = F ? (c.front[1] * rowHalf - 110) / 686 : n === 1 ? run : n === 9 || n === 15 || n >= 17 ? 1 : fetch;
          var dest = n >= 22 ? 1.55 : n === 15 ? Math.min(1, (4 - t) * .5) : focus;
          var smoothing = T === dt ? 1 : 1 - Math.exp(-dt * 4);
          this.cx += (dest * 296 - this.cx) * smoothing;
          this.cy += (-dest * 686 - this.cy) * smoothing;
          var X = 360 - this.cx,
            Y = 676 - this.cy;
          var stage = typeof g.stage === "object" ? g.stage : null;
          if (stage && n >= 9 && n <= 16 && !F) {
            this.cx = 0;
            this.cy = 0;
            var world = stage.aftermath(c, dt, g.combatSound);
            for (var _iterator5 = _createForOfIteratorHelperLoose(world.flashes), _step5; !(_step5 = _iterator5()).done;) {
              var _step5$value = _step5.value,
                _x8 = _step5$value[0],
                _y12 = _step5$value[1],
                age = _step5$value[2],
                size = _step5$value[3];
              hitLight(g, _x8, _y12, age, size, true, Math.round(_x8));
            }
            if (n === 10 || n === 13 && t >= 1) {
              dialogue(g, '军官', storyLine(n));
            }
            if (n === 11 && t > 1.45 && t < 2.65) L(360, 482 - (t - 1.45) * 40, '木头 +20', 29, '#fff3ae');
            if (n === 15 && t >= 3 && t < 6.65) {
              var _world$hero = world.hero,
                hx = _world$hero[0],
                hy = _world$hero[1];
              R(hx - 88, hy - 143, 176, 47, '#51271fe8', 12);
              L(hx, hy - 120, '被俘的英雄 A', 22, '#ffe6af');
              g.poly([[hx - 10, hy - 96], [hx + 10, hy - 96], [hx, hy - 84]], '#51271f');
            }
            if (n === 16) dialogue(g, '站岗士兵', '敌袭！', '点击双剑，突破包围');
            if (n === 12 || n === 14 || n === 16) {
              var target = n === 12 ? world.wall : n === 14 ? world.site : world.sentry;
              var x = target[0],
                y = target[1] - (n === 16 ? 158 : 114) + 5 * Math.sin(T * 5);
              if (!(g.actionMarker != null && g.actionMarker(n === 16 ? 'Battle' : 'Build', x, y, .78))) {
                var badge = function badge(r, col) {
                  return g.poly(Array.from({
                    length: 6
                  }, function (_, i) {
                    return [x + r * Math.sin(i * Math.PI / 3), y + r * Math.cos(i * Math.PI / 3)];
                  }), col);
                };
                badge(58, '#40301b');
                badge(54, '#ffe196');
                badge(48, n === 16 ? '#af4225' : '#226e61');
                g.poly([[x - 13, y + 49], [x + 13, y + 49], [x, y + 72]], '#ffdd88');
                var stroke = function stroke(a, b, u, v, w, k) {
                  return g.line(x + a, y + b, x + u, y + v, w, k);
                };
                if (n === 16) {
                  for (var _i39 = 0, _arr15 = [-1, 1]; _i39 < _arr15.length; _i39++) {
                    var d = _arr15[_i39];
                    stroke(-19 * d, 20, 22 * d, -23, 8, '#fff6cf');
                    stroke(-25 * d, 6, -6 * d, 25, 6, '#ffbc45');
                  }
                } else {
                  stroke(-19, 24, 11, -10, 13, '#663e26');
                  stroke(-19, 22, 10, -11, 8, '#faae46');
                  g.poly([[-16, -17], [-3, -31], [28, -5], [15, 10], [0, -3], [-10, -6]].map(function (_ref20) {
                    var u = _ref20[0],
                      v = _ref20[1];
                    return [x + u, y + v];
                  }), '#fff4d6');
                }
              }
              this.hits.push([x, y, 118, 124, function () {
                if (c.n === n && !c.fight) c.advance();
              }]);
            }
            if (n >= 12 && !(n === 15 && t > 1)) {
              var _g$hud2;
              var prompt = n === 12 ? '点击锤子加固围墙    ·    木头 20' : n === 14 ? '点击锤子建造步枪兵营    ·    金币 20' : n === 15 ? '步枪兵营建造中' : '';
              g.hudVisible = !!((_g$hud2 = g.hud) != null && _g$hud2.drawCamp != null && _g$hud2.drawCamp(n, c.stock, c.wood, c.units, prompt));
              if (!g.hudVisible) {
                R(26, 38, 668, 72, '#ffedcd', 6);
                L(143, 74, '内城 · 营地', 25, '#674629');
                L(385, 74, '金币  ' + c.stock, 23, '#674629');
                L(575, 74, '木头  ' + c.wood, 23, '#674629');
                if (prompt) {
                  R(102, 1110, 516, 74, '#ffedcd', 6);
                  L(360, 1147, prompt, 25, '#674629');
                }
              }
              if (c.ttl > 0) L(360, 1060, c.msg);
            }
            return;
          }
          var inner = stage && n <= 3;
          var camp = inner ? stage.innerCamp(c, dt, g.combatSound) : null;
          var officer = camp ? camp.officer : [X + 96, Y + 39.19];
          if (camp) {
            for (var _iterator6 = _createForOfIteratorHelperLoose(camp.flashes), _step6; !(_step6 = _iterator6()).done;) {
              var _step6$value = _step6.value,
                _x9 = _step6$value[0],
                _y13 = _step6$value[1],
                _t = _step6$value[2],
                id = _step6$value[3];
              hitLight(g, _x9, _y13, _t, camp.zoom, false, id);
            }
          }
          if (camp && n <= 2) {
            var time = n === 1 ? t : 8 + t;
            if (time < 1.34) {
              var q = Math.min(1, Math.max(0, time - .34));
              var alpha = Math.round(234 * (1 - q * q * (3 - 2 * q)));
              R(0, 0, 720, 1280, '#dbe4bd' + alpha.toString(16).padStart(2, '0'));
            }
            // The call lasts three seconds. At the gate the officer takes over.
            var help = time >= 2.3 && time < 5.3,
              order = time >= 5.3 && time < 8.3;
            if (help || order) dialogue(g, help ? '小兵' : '军官', help ? '救命啊！！！' : '快进来拿起武器战斗');
            return;
          }
          if (!inner) {
            if (stage) {
              stage.dt = dt;
              stage.begin(X, Y, c);
            } else R(0, 0, 720, 1280, '#72744a');
            var tile = function tile(i, j) {
              return [X + i * 96, Y + (j + (i & 1) * .5) * 78.38];
            };
            var box = function box(x, y, w, h, k) {
              R(x - w / 2, y - h, w, h, k, 4);
              R(x - w / 2, y - h, w, 5, '#ffe7ad55', 2);
              R(x + w * .28, y - h, w * .22, h, '#241e2333', 2);
            };
            var shadow = function shadow(x, y, r) {
              return hex(x + 5, y + 3, r, '#22293455');
            };
            if (!stage) for (var i = -5; i <= 10; i++) for (var j = -24; j <= 10; j++) {
              var _tile = tile(i, j),
                _x10 = _tile[0],
                _y14 = _tile[1];
              if (_x10 < -80 || _x10 > 800 || _y14 < -90 || _y14 > 1400) continue;
              var city = Math.hypot(_x10 - X, (_y14 - Y) * 1.414) < 260,
                road = _y14 < Y && Math.abs(_x10 - X + (_y14 - Y) * .43) < 122;
              var a = Math.abs(Math.sin(i * 37 + j * 97));
              hex(_x10, _y14, 64, city ? '#936a47' : road ? '#ac7952' : '#505b40');
              hex(_x10, _y14 - 3, 63, city ? '#d7ab74' : road ? '#bf9264' : a > .55 ? '#859053' : '#78854e');
              if (!city && !road && a > .68) {
                shadow(_x10, _y14, 26);
                box(_x10, _y14, 14, 41, '#684332');
                for (var l = 0; l < 3; l++) hex(_x10, _y14 - 25 - l * 16, 32 - l * 6, ['#394932', '#526331', '#708638'][l]);
                box(_x10, _y14 - 70, 9, 6, '#91a84e');
              } else if (!city && !road && a < .24) {
                shadow(_x10, _y14, 20);
                hex(_x10, _y14 - 6, 19, '#69616a');
                hex(_x10 - 4, _y14 - 13, 14, '#948793');
              }
            }
            var base = function base(x, y, type) {
              if (stage) return stage.building(x - X, y - Y, type);
              var enemy = type === 4;
              box(x, y, 77, 59, enemy ? '#503c37' : '#9a6944');
              box(x, y, 22, 37, '#392f29');
              var roof = ['#436778', '#486044', '#95602a', '#424b61', '#873d32'][type];
              hex(x, y - 58, 51, roof);
              hex(x, y - 65, 43, roof);
              if (type === 2) {
                for (var _i40 = 0, _arr16 = [-18, 12]; _i40 < _arr16.length; _i40++) {
                  var u = _arr16[_i40];
                  box(x + u, y - 50, 26, 25, '#d49544');
                }
              } else if (type === 3) {
                for (var _i41 = 0, _arr17 = [-17, 0, 17]; _i41 < _arr17.length; _i41++) {
                  var _u5 = _arr17[_i41];
                  box(x + _u5, y - 46, 12, 42, '#30383a');
                }
              } else {
                box(x, y - 64, 4, 43, '#372f28');
                g.poly([[x, y - 107], [x + 32, y - 98], [x, y - 89]], enemy ? '#fc6944' : '#6dc4ed');
              }
            };
            base(X, Y, n < 9 ? 0 : 2);
            if (c.built >= 4) base(X + 96, Y - 39, 1);
            for (var _iterator7 = _createForOfIteratorHelperLoose(c.owned), _step7; !(_step7 = _iterator7()).done;) {
              var _i51 = _step7.value;
              var _c$plots$_i = c.plots[_i51],
                _a11 = _c$plots$_i[0],
                _b3 = _c$plots$_i[1],
                k = _c$plots$_i[2];
              if (k && k !== 3 && k !== 7) base(X + _a11, Y + _b3, k);
            }
            var ex = X + 384,
              ey = Y - 783.8;
            if (n >= 15 && n < 17) base(ex, ey, 4);else if (stage) {
              if (n >= 9 && n < 17) stage.put("Ruins", ex - X, ey - Y);
            } else for (var _i42 = -2; _i42 < 3; _i42++) box(ex + _i42 * 19, ey + Math.cos(_i42 * 4) * 13, 21, 20, '#53433a');
            if (n >= 17) base(ex, ey, 0);
            if (n >= 21) base(X + 459, Y - 1063, 4);
            var actor = function actor(x, y, z, move, armed) {
              if (z === void 0) {
                z = 0;
              }
              if (move === void 0) {
                move = false;
              }
              if (armed === void 0) {
                armed = false;
              }
              if (stage) return stage.actor(x - X, y - Y, z, move, armed, c);
              var skin = z === 1 ? '#adb575' : '#efad71',
                coat = ['#66652e', '#942f31', '#374b38', '#296a85', '#a96c30'][z],
                step = move ? Math.sin(T * 17 + x * .02) * 6 : 0;
              shadow(x, y, 19);
              for (var _i43 = 0, _arr18 = [-1, 1]; _i43 < _arr18.length; _i43++) {
                var h = _arr18[_i43];
                box(x + h * 8, y + h * step, 13, 20, '#49322a');
                box(x + h * 18, y - 18 - h * step, 10, 19, coat);
                box(x + h * 18, y - 15 - h * step, 9, 9, skin);
              }
              box(x, y - 13, 29, 29, coat);
              box(x, y - 14, 29, 5, '#553426');
              box(x, y - 37, 33, 26, skin);
              for (var _i44 = 0, _arr19 = [-1, 1]; _i44 < _arr19.length; _i44++) {
                var _h = _arr19[_i44];
                box(x + _h * 7, y - 46, 5, 6, z === 1 ? '#ff7819' : '#38251d');
              }
              if (z !== 1) {
                hex(x, y - 62, z === 2 ? 25 : 22, coat);
                box(x, y - 53, 43, 6, z === 2 ? '#f6bd4c' : '#504e28');
              } else box(x, y - 61, 11, 7, '#283e37');
              if (armed) {
                box(x + 15, y - 22, 9, 44, '#333134');
                box(x + 15, y - 28, 12, 15, '#71644d');
              }
            };
            if (n === 1) {
              for (var _i45 = 0; _i45 < 4; _i45++) {
                if (_i45 === 3 && t >= 2.55) continue;
                var _c$runner = c.runner(_i45),
                  _x11 = _c$runner[0],
                  _y15 = _c$runner[1],
                  arrive = 5.3 + _i45 * .48;
                var moving = t < arrive + (_i45 === 2 ? .33 : .83);
                var yaw = !moving ? 158 : t < arrive - .55 ? -20 : _i45 === 1 && t > arrive + .33 ? -120 : 0;
                if (stage) stage.actor(_x11, _y15, _i45 === 0 ? 2 : 0, moving, _i45 > 0 && !moving, c, yaw);else actor(X + _x11, Y + _y15, _i45 === 0 ? 2 : 0, moving, _i45 > 0 && !moving);
              }
            } else if (n <= 8) actor(X + 96, Y + 39.19, 2);
            if (n === 1 && c.introTime >= 2.55) {
              var _age3 = c.introTime - 2.55;
              var _y16 = -78.38 + (2.55 - 6.74) * 117,
                _x12 = 96 + (-_y16 - 140) * .38 - 22;
              var slide = 1 - Math.exp(-_age3 * 4);
              if (stage) stage.put('Infantry_Story', _x12 - 13 * slide, _y16 + 34 * slide, 1.04 * UNIT_SCALE, -20, .02 - .105 * slide, 'FallApart', _age3 * 24);else for (var _j8 = 0; _j8 < 7; _j8++) box(X + _x12 + Math.sin(3 * _j8) * 43 * slide, Y + _y16 + slide * (30 + Math.cos(_j8) * 32), 13, 12, _j8 % 2 ? '#61492c' : '#796d31');
            }
            if (n <= 5) {
              for (var _iterator8 = _createForOfIteratorHelperLoose(c.swarm), _step8; !(_step8 = _iterator8()).done;) {
                var m = _step8.value;
                if (stage) stage.actor(m.x, m.y, 1, m.moving, false, c, m.yaw);else actor(X + m.x, Y + m.y, 1, m.moving);
              }
            }
            if (n <= 5) {
              for (var _iterator9 = _createForOfIteratorHelperLoose(c.soldiers), _step9; !(_step9 = _iterator9()).done;) {
                var s = _step9.value;
                if (stage) stage.actor(s.x, s.y, 0, false, true, c, s.yaw);else actor(X + s.x, Y + s.y, 0, false, true);
              }
            }
            var rally = n >= 9 ? 110 : 0;
            var sx = X + 62 + run * 296 + fetch * 322,
              sy = Y - 125 - run * 686 - fetch * 639 - rally * (1 - fetch);
            if (n >= 9 && !F) actor(X + (rally ? 42 : -5) + run * 296, Y - (rally ? 96 : 62) - run * 686 - rally, 2, n === 1 || n === 20);
            if (!F && n >= 9) actor(sx, sy, 0, n === 1 || n === 11, n >= 3 && n !== 11 || n === 2 && t > 2);
            if (!F && n >= 9) actor(X + 12 + run * 296, Y - 124 - run * 686 - rally, 0, n === 1, n >= 3);
            if (n === 11 && t >= 3) for (var _i46 = 0; _i46 < 3; _i46++) box(sx, sy - 15 - _i46 * 8, 43, 8, '#965121');
            if (n === 15) for (var _i47 = 0; _i47 < 9; _i47++) {
              var _d9 = n === 15 ? .72 - t * .12 : run + .24;
              actor(X + 55 + _d9 * 296 + (_i47 % 3 - 1) * 47, Y - 130 - _d9 * 686 - Math.floor(_i47 / 3) * 59, 1, true);
            }
            if (n === 9) {
              for (var _i48 = 0; _i48 < 16; _i48++) hex(ex + Math.sin(_i48 * 33) * t * 24, ey - t * 52 + Math.cos(_i48) * 38, Math.max(1, 35 - t * 8), t < 1 ? '#ffac36' : '#48414188');
            }
            if (n >= 15 && !F) {
              actor(ex + 66, ey + 78, 3, false, n >= 21);
              if (n <= 16) for (var _i49 = 0; _i49 < 3; _i49++) box(ex + 66, ey + 78 - (18 + _i49 * 6) * UNIT_SCALE, 40 * UNIT_SCALE, 4 * UNIT_SCALE, '#d8a45a');
              if (n >= 17) {
                actor(ex - 108, ey + 88 + Math.max(0, 4 - t) * 112 * (n === 17 ? 1 : 0), 0, n === 17, true);
                actor(ex - 22, ey + 86, 2);
              }
              if (n >= 19) actor(ex + 132, ey + 74 + (n === 19 ? Math.max(0, 2 - t) * 90 : 0), 4, n === 19);
            }
            if (F) {
              var _c$front = c.front,
                _a10 = _c$front[0],
                b = _c$front[1],
                fx = _a10 * 96,
                fy = -b * 39.19;
              var _ref21 = c.target.length ? c.target : [_a10, b + 2],
                u = _ref21[0],
                v = _ref21[1],
                tx = u * 96,
                ty = -v * 39.19;
              var angle = Math.atan2(tx - fx, (ty - fy) * 1.414) * 180 / Math.PI;
              var travel = c.advanceTime > 0 ? 1 - c.advanceTime / .48 : 0,
                px = fx + (tx - fx) * travel,
                py = fy + (ty - fy) * travel;
              if (stage && c.slide > 0 && c.target.length) stage.flipTile(tx, ty, 1 - c.slide / .92, true);
              for (var _i50 = 0, _arr20 = [-24, 20]; _i50 < _arr20.length; _i50++) {
                var dx = _arr20[_i50];
                if (stage) stage.actor(px + dx, py + 12, 0, c.advanceTime > 0, true, c, angle, c.volley > .34);else actor(X + px + dx, Y + py + 12, 0, c.advanceTime > 0, true);
              }
              if (c.target.length && c.slide <= 0) {
                for (var _j9 = 0; _j9 < c.guards; _j9++) {
                  var _px3 = tx + (_j9 % 3 - 1) * 35,
                    _py3 = ty - 32 * Math.floor(_j9 / 3);
                  if (stage) stage.actor(_px3, _py3, 1, false, false, c, angle + 180);else actor(X + _px3, Y + _py3, 1);
                }
                if (c.volleyHits) {
                  this.volleySize = c.volleyHits;
                  this.hitPlayed = false;
                  g.combatSound == null || g.combatSound('rifle');
                }
                var elapsed = .55 - c.volley;
                if (stage && this.volleySize && elapsed < .33) {
                  var project = function project(v) {
                    return Y + v * stage.projection;
                  };
                  for (var _j10 = 0; _j10 < 2; _j10++) {
                    var _id = c.guards + _j10 % this.volleySize,
                      _hx = tx + (_id % 3 - 1) * 35,
                      _hy = ty - 32 * Math.floor(_id / 3);
                    var _x13 = px + (_j10 ? 20 : -24),
                      _y17 = py + 12;
                    if (elapsed < .1) fireLight(g, X + _x13 + (_hx - _x13) * .38, project(_y17 + (_hy - _y17) * .38) - 21, X + _hx, project(_hy) - 18, elapsed * 10, 1, 0);else if (_j10 < this.volleySize) {
                      if (!this.hitPlayed) stage.fx.emit(_hx, _hy);
                      hitLight(g, X + _hx, project(_hy) - 18, (elapsed - .1) / .23, 1, false, _id);
                    }
                  }
                  if (elapsed >= .1 && !this.hitPlayed) {
                    g.combatSound == null || g.combatSound('kill');
                    this.hitPlayed = true;
                  }
                }
                c.volleyHits = 0;
                if (!stage && c.volley > .34) g.line(X + fx - 24, Y + fy - 24, X + tx, Y + ty - 22, 5, '#ffda73');
              }
              var _loop4 = function _loop4() {
                var _step10$value = _step10.value,
                  i = _step10$value[0],
                  j = _step10$value[1];
                var x = X + i * 96,
                  y = Y - j * rowHalf;
                if (c.target.length) return 1; // continue
                L(x, y - 9, j === 20 ? '占领' : j % 4 === 0 ? '金币' : '推进', 21);
                L(x, y + 14, '−10', 18);
                _this4.hits.push([x, y, 128, 2 * rowHalf, function () {
                  return c.march(i, j);
                }, true]);
              };
              for (var _iterator10 = _createForOfIteratorHelperLoose(c.options()), _step10; !(_step10 = _iterator10()).done;) {
                if (_loop4()) continue;
              }
            }
            if (stage) stage.end();
          }
          var campHUD = n === 3 && !!((_g$hud3 = g.hud) != null && _g$hud3.drawCamp != null && _g$hud3.drawCamp(n, c.stock, c.wood, c.units, text[n].slice(0, this.full ? 999 : Math.floor(t * 30))));
          if (campHUD) g.hudVisible = true;else {
            R(16, 24, 688, 89, '#202c2cef', 16);
            L(120, 54, n <= 3 ? '内城 · 营地' : n >= 17 ? '营救成功' : F === 2 || n >= 15 ? '02   突破包围' : '01   营地防线', 24);
            L(120, 88, 'N-' + ('0' + n).slice(-2), 18, '#abbdad');
            L(330, 69, '金币  ' + c.stock);
            L(474, 69, '木头  ' + c.wood);
            L(620, 69, '步兵  ' + (n === 1 ? c.survivors : c.units));
          }
          if (F) {
            R(30, 133, 660, 85, '#242924ee', 12);
            L(360, 163, '占领丧尸基地     ' + Math.floor((c.front[1] - 3) * 100 / 17) + '%', 25);
            R(64, 191, 592, 9, '#514c40', 4);
            if (c.front[1] > 3) R(64, 191, 592 * (c.front[1] - 3) / 17, 9, '#edaf55', 4);
            R(34, 1065, 652, 137, '#192827f2', 18);
            L(360, 1107, c.target.length ? '清除守军 · 剩余 ' + c.guards : '沿相邻地块推进，翻开红格占领基地', 25);
            L(360, 1158, '翻格 10 金币   ·   经济格奖励 5–15   ·   自动迎击', 22, '#ffda89');
          } else {
            var msg = text[n].slice(0, this.full ? 999 : Math.floor(t * 30));
            if (text[n].includes('　')) {
              var _text$n$split2 = text[n].split('　'),
                name = _text$n$split2[0];
              dialogue(g, name, storyLine(n), '', 224, msg.length - name.length - 1);
            } else if (!campHUD) {
              R(24, 1070, 672, 164, '#192827f2', 18);
              R(47, 1092, 5, 36, '#f5b84a');
              L(151, 1110, n <= 3 ? '序章 · 撤离' : n <= 8 ? '营地引导' : n === 24 ? '试玩结束' : '战地通讯', 24, '#ffd585');
              L(360, 1156, msg.slice(0, 24), 24);
              L(360, 1193, msg.slice(24), 24);
            }
            if (n >= 9 && wait[n]) this.skipStory(function () {
              return c.advance();
            }, 164);
            if (n === 24) button(360, 940, 220, 69, '重新体验', function () {
              var tone = _this4.c.tone;
              _this4.c = new Campaign();
              _this4.c.tone = tone;
            });else if (!wait[n] && t > .5) {
              var _a12 = {
                3: [96, -39, '战斗'],
                12: [0, 175, '加固  −20'],
                14: [96, -39, '建造  −20'],
                16: [62, -235, '战斗']
              };
              var _a12$n = _a12[n],
                _dx2 = _a12$n[0],
                dy = _a12$n[1],
                label = _a12$n[2],
                _x14 = X + _dx2,
                _y18 = Y + dy;
              if (n !== 3 && n !== 16) hex(_x14, _y18, 56, '#ffdd6133');
              var by = n <= 4 ? 988 : _y18 - 147 + 6 * Math.sin(T * 5);
              if (n > 4) g.poly([[_x14 - 14, by + 31], [_x14 + 14, by + 31], [_x14, by + 51]], '#ffd66d');
              var fn = function fn() {
                if ([4, 6, 8].indexOf(n) >= 0 && !_this4.full && t * 30 < text[n].length) return;
                c.advance();
              };
              if (n === 3) {
                var cx = officer[0] + 16,
                  cy = officer[1] - 165 + 4 * Math.sin(T * 5);
                if (!(g.actionMarker != null && g.actionMarker('Battle', cx, cy, .65))) {
                  var shape = function shape(r, k) {
                    return g.poly(Array.from({
                      length: 6
                    }, function (_, i) {
                      return [cx + r * Math.sin(i * Math.PI / 3), cy + r * Math.cos(i * Math.PI / 3)];
                    }), k);
                  };
                  shape(48, '#56251a');
                  shape(45, '#ffd16b');
                  shape(40, '#b63e21');
                  var _loop5 = function _loop5() {
                    var side = _arr21[_i52];
                    var sword = function sword(points, k) {
                      return g.poly(points.map(function (_ref22) {
                        var a = _ref22[0],
                          b = _ref22[1];
                        return [cx + side * a, cy + b];
                      }), k);
                    };
                    sword([[-23, 18], [12, -18], [24, -24], [19, -11], [-17, 24]], '#fff7d6');
                    sword([[-25, 8], [-21, 4], [-4, 21], [-8, 25]], '#ffba38');
                  };
                  for (var _i52 = 0, _arr21 = [-1, 1]; _i52 < _arr21.length; _i52++) {
                    _loop5();
                  }
                  g.poly([[cx - 10, cy + 45], [cx + 10, cy + 45], [cx, cy + 56]], '#ffcf6a');
                }
                this.hits.push([cx, cy, 96, 104, fn]);
                return;
              }
              button(_x14, by, 203, 66, label, fn, n === 14 && c.stock < 20 ? '#696960' : '#b45822');
              this.hits.push([_x14, _y18, 107, 82, fn]);
            }
          }
          if (c.ttl > 0) {
            R(81, 936, 558, 68, '#32251eee', 14);
            L(360, 970, c.msg);
          }
        };
        return Board;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/BrickFX.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, instantiate, resources, EffectAsset, utils, primitives, Node, MeshRenderer, Material, Vec4, Component, Prefab;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      instantiate = module.instantiate;
      resources = module.resources;
      EffectAsset = module.EffectAsset;
      utils = module.utils;
      primitives = module.primitives;
      Node = module.Node;
      MeshRenderer = module.MeshRenderer;
      Material = module.Material;
      Vec4 = module.Vec4;
      Component = module.Component;
      Prefab = module.Prefab;
    }],
    execute: function () {
      var _dec, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "43ff8QsSCxN9r+ZhOOShiXk", "BrickFX", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var cube;
      var BrickFX = exports('BrickFX', (_dec = ccclass('BrickFX'), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(BrickFX, _Component);
        function BrickFX() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "impact", _descriptor, _assertThisInitialized(_this));
          _this.age = 0;
          _this.length = 2;
          _this.power = 0;
          _this.seed = 0;
          _this.pieces = [];
          _this.mats = [];
          return _this;
        }
        var _proto = BrickFX.prototype;
        _proto.play = function play(x, z, dx, dz, power) {
          if (dx === void 0) {
            dx = 0;
          }
          if (dz === void 0) {
            dz = 0;
          }
          if (power === void 0) {
            power = 0;
          }
          this.power = power;
          this.age = 0;
          this.seed = Math.random() * 6.28;
          this.node.active = true;
          var distance = Math.hypot(dx, dz);
          var muzzle = Math.min(1.155, distance * .65);
          this.length = distance - muzzle;
          this.node.setPosition(x + dx * muzzle / (distance || 1), this.impact ? .855 : .945, z + dz * muzzle / (distance || 1));
          this.node.setRotationFromEuler(0, Math.atan2(dx, dz) * 180 / Math.PI, 0);
          this.update(0);
        };
        _proto.start = function start() {
          var _this2 = this;
          if (this.pieces.length) return;
          resources.load('FX/BrickCombat', EffectAsset, function (err, e) {
            if (err || !_this2.isValid || _this2.pieces.length) return;
            _this2.init(e);
            _this2.age = 0;
          });
        };
        _proto.init = function init(effect) {
          if (!cube) cube = utils.createMesh(primitives.box());
          for (var i = 0; i < (this.impact ? 7 : 2); i++) {
            var n = new Node(this.impact ? 'Chip' : i ? 'Tracer' : 'Flash');
            this.node.addChild(n);
            var r = n.addComponent(MeshRenderer);
            r.mesh = cube;
            var mode = this.impact ? 2 : i;
            if (!this.mats[mode]) {
              var m = new Material();
              m.initialize({
                effectAsset: effect
              });
              this.mats[mode] = m;
            }
            r.setMaterial(this.mats[mode], 0);
            this.pieces.push(n);
          }
        };
        _proto.onDestroy = function onDestroy() {
          this.mats.forEach(function (m) {
            return m.destroy();
          });
        };
        _proto.update = function update(dt) {
          var _this3 = this;
          if (!this.pieces.length) return;
          var a = this.age += dt;
          if (a >= (this.impact ? .58 : .1)) {
            this.node.active = false;
            return;
          }
          if (this.impact) {
            this.mats[2].setProperty('fxParams', new Vec4(2, a / .58, .45 + .28 * Math.sin(this.seed), 0));
            this.pieces.forEach(function (n, i) {
              n.active = i < (_this3.power === 2 ? 7 : _this3.power === 1 ? 5 : 3);
              if (!n.active) return;
              var angle = _this3.seed + i * 2.4,
                speed = (1.1 + i * .22) * (_this3.power === 2 ? 1.25 : .75),
                v = 1.45 + i * 5 % 7 * .31;
              var size = (.075 + .026 * (i % 4)) * (_this3.power === 2 ? 1.28 : .9),
                land = (v + Math.sqrt(v * v + 22 * (.57 - size / 2))) / 11;
              var t = Math.min(a, land),
                r = t * speed;
              n.setPosition(Math.cos(angle) * r, t * v - 5.5 * t * t, Math.sin(angle) * r);
              n.setScale(size, size, size);
              n.setRotationFromEuler(360 * t / land, angle * 57, 180 * t / land);
            });
          } else {
            var _this$pieces = this.pieces,
              flash = _this$pieces[0],
              ray = _this$pieces[1];
            flash.active = a < .095;
            flash.setWorldRotationFromEuler(-45, 45, 0);
            var w = .77 - a * 3;
            flash.setScale(w, w, .012);
            this.mats[0].setProperty('fxParams', new Vec4(0, Math.min(1, a / .095), 0, 0));
            this.mats[1].setProperty('fxParams', new Vec4(1, 0, 0, 0));
            var end = this.length * (.12 + .88 * a * 10),
              len = Math.min(end, 1.05);
            ray.setPosition(0, 0, end - len / 2);
            ray.setScale(.045, .045, len);
          }
        };
        return BrickFX;
      }(Component), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "impact", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return false;
        }
      }), _class2)) || _class));
      var CombatFX = exports('CombatFX', /*#__PURE__*/function () {
        function CombatFX(root) {
          var _this4 = this;
          this.pools = [[], []];
          this.templates = [];
          this.effect = void 0;
          this.root = root;
          resources.load('FX/BrickCombat', EffectAsset, function (e, v) {
            if (e) console.error(e);else _this4.effect = v;
          });
          ['RifleShot', 'ZombieHit'].forEach(function (key, i) {
            return resources.load('FX/' + key, Prefab, function (e, v) {
              if (e) console.error(e);else _this4.templates[i] = v;
            });
          });
        }
        var _proto2 = CombatFX.prototype;
        _proto2.emit = function emit(x, y, u, v, power) {
          if (power === void 0) {
            power = 0;
          }
          var i = u === undefined ? 1 : 0,
            list = this.pools[i];
          if (!this.effect || !this.templates[i]) return;
          var fx = list.find(function (f) {
            return !f.node.active;
          });
          if (!fx) {
            if (list.length >= 16) return;
            var n = instantiate(this.templates[i]);
            this.root.addChild(n);
            fx = n.getComponent(BrickFX);
            fx.init(this.effect);
            list.push(fx);
          }
          fx.play(x / 45, y / 31.8198, i ? 0 : (u - x) / 45, i ? 0 : (v - y) / 31.8198, power);
        };
        return CombatFX;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Camp.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './BattleHUD.ts', './Stage.ts', './Board.ts'], function (exports) {
  var _inheritsLoose, cclegacy, _decorator, profiler, view, ResolutionPolicy, Canvas, Camera, Layers, UITransform, Graphics, Sprite, Color, Label, game, Game, input, Input, Node, resources, Texture2D, SpriteFrame, Component, BattleHUD, Stage, Board;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      profiler = module.profiler;
      view = module.view;
      ResolutionPolicy = module.ResolutionPolicy;
      Canvas = module.Canvas;
      Camera = module.Camera;
      Layers = module.Layers;
      UITransform = module.UITransform;
      Graphics = module.Graphics;
      Sprite = module.Sprite;
      Color = module.Color;
      Label = module.Label;
      game = module.game;
      Game = module.Game;
      input = module.input;
      Input = module.Input;
      Node = module.Node;
      resources = module.resources;
      Texture2D = module.Texture2D;
      SpriteFrame = module.SpriteFrame;
      Component = module.Component;
    }, function (module) {
      BattleHUD = module.BattleHUD;
    }, function (module) {
      Stage = module.Stage;
    }, function (module) {
      Board = module.Board;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "f93f8U6EMdC+60aoqaNJpvT", "Camp", undefined);
      var ccclass = _decorator.ccclass;
      var Camp = exports('Camp', (_dec = ccclass('Camp'), _dec(_class = /*#__PURE__*/function (_Component) {
        _inheritsLoose(Camp, _Component);
        function Camp() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _this.hud = void 0;
          _this.stage = void 0;
          _this.board = void 0;
          _this.pool = [];
          _this.used = 0;
          _this.paused = false;
          _this.resumed = false;
          _this.audio = void 0;
          _this.sounds = 0;
          _this.mix = void 0;
          _this.samples = new Map();
          _this.lastSound = new Map();
          // Layer a short filtered noise transient over a pitched body. Cache one buffer per cue.
          _this.combatSound = function (kind) {
            var _this$lastSound$get;
            var ctx = _this.audio;
            if (!ctx || ctx.state !== 'running') return;
            var now = ctx.currentTime;
            if (now - ((_this$lastSound$get = _this.lastSound.get(kind)) != null ? _this$lastSound$get : -1) < (kind === 'breach' ? .24 : kind === 'blast' ? .1 : .039)) return;
            _this.lastSound.set(kind, now);
            var clip = _this.samples.get(kind);
            if (!clip) {
              // Duration, resonant body, high-frequency attack, output gain.
              var _rifle$officer$cannon = {
                  rifle: [.17, 165, .88, .29],
                  officer: [.29, 102, .68, .36],
                  cannon: [.4, 78, .42, .42],
                  impact: [.105, 360, .79, .16],
                  kill: [.21, 235, .63, .21],
                  blast: [.51, 68, .32, .37],
                  breach: [.31, 92, .21, .23]
                }[kind],
                duration = _rifle$officer$cannon[0],
                pitch = _rifle$officer$cannon[1],
                brightness = _rifle$officer$cannon[2],
                level = _rifle$officer$cannon[3];
              var hz = ctx.sampleRate;
              clip = ctx.createBuffer(1, Math.ceil(duration * hz), hz);
              var data = clip.getChannelData(0);
              var heavy = kind === 'cannon' || kind === 'blast' || kind === 'breach';
              var low = 0,
                mid = 0,
                phase = 0;
              for (var i = 0; i < data.length; i++) {
                var t = i / hz,
                  u = t / duration,
                  white = Math.random() * 2 - 1;
                low += (white - low) * Math.min(.9, 1600 / hz);
                mid += (white - mid) * Math.min(.95, 12500 / hz);
                phase += 2 * Math.PI * pitch * (.64 + 1.85 * Math.exp(-17 * u)) / hz;
                var snap = (white - mid) * brightness * Math.exp(-t * 86);
                var thump = Math.sin(phase) * Math.exp(-6 * u);
                var tail = (heavy ? low * 4 : mid - low) * Math.exp(-4 * u);
                var click = t > .035 ? (white - mid) * Math.exp(-130 * (t - .035)) : 0;
                var metal = Math.sin(t * 13800) * Math.exp(-75 * t);
                var body = heavy ? 1.14 * thump + 1.9 * tail : .56 * thump + 1.32 * tail;
                if (kind === 'officer') {
                  var crack = Math.sin(6.283 * (390 * t + 9 * (1 - Math.exp(-85 * t)))) * Math.exp(-32 * t);
                  data[i] = level * Math.min(1, t * 2200) * Math.tanh(1.12 * thump + 1.8 * tail + 2 * snap + .54 * crack + .85 * click);
                  continue;
                }
                data[i] = level * Math.min(1, t * 2300) * Math.tanh(body + snap * 2.6 + click * .46 + (kind === 'impact' ? .45 : .09) * metal);
              }
              _this.samples.set(kind, clip);
            }
            var source = ctx.createBufferSource();
            source.buffer = clip;
            source.playbackRate.value = .95 + Math.random() * .1;
            if (!_this.mix) {
              var mix = _this.mix = ctx.createDynamicsCompressor();
              mix.threshold.value = -12;
              mix.ratio.value = 5;
              mix.attack.value = .002;
              mix.release.value = .14;
              mix.connect(ctx.destination);
            }
            source.connect(_this.mix);
            source.start();
          };
          return _this;
        }
        var _proto = Camp.prototype;
        _proto.start = function start() {
          var _this2 = this;
          profiler.hideStats();
          view.setDesignResolutionSize(720, 1280, new ResolutionPolicy(ResolutionPolicy.ContainerStrategy.PROPORTION_TO_FRAME, ResolutionPolicy.ContentStrategy.SHOW_ALL));
          var child = function child(parent, id) {
            var a = new Node(id);
            a.layer = Layers.Enum.UI_2D;
            parent.addChild(a);
            return a;
          };
          this.stage = new Stage(this.node);
          var root = child(this.node, 'Screen'),
            canvas = root.addComponent(Canvas);
          var lens = child(root, 'Fixed'),
            cam = lens.addComponent(Camera);
          cam.projection = Camera.ProjectionType.ORTHO;
          cam.visibility = Layers.Enum.UI_2D;
          cam.orthoHeight = 640;
          lens.setPosition(0, 0, 1000);
          cam.far = 2000;
          canvas.cameraComponent = cam;
          cam.priority = 10;
          cam.clearFlags = Camera.ClearFlag.DEPTH_ONLY;
          var ui = child(root, 'Battlefield'),
            tr = ui.addComponent(UITransform);
          tr.setContentSize(720, 1280);
          var g = ui.addComponent(Graphics);
          var portrait = child(ui, 'Speaker');
          var sprite = portrait.addComponent(Sprite);
          sprite.sizeMode = Sprite.SizeMode.CUSTOM;
          sprite.trim = false;
          var rect = portrait.getComponent(UITransform);
          rect.setAnchorPoint(.5, 0);
          var portraits = new Map();
          portrait.active = false;
          var _loop = function _loop() {
            var role = _arr[_i];
            resources.load('Dialogue/' + role + '/texture', Texture2D, function (err, texture) {
              if (err) {
                console.error(role, err);
                return;
              }
              var frame = new SpriteFrame();
              frame.texture = texture;
              portraits.set(role, frame);
            });
          };
          for (var _i = 0, _arr = ['Officer', 'Soldier', 'HeroA', 'Panel', 'Skip', 'Battle', 'Build', 'Victory', 'Defeat']; _i < _arr.length; _i++) {
            _loop();
          }
          var panel = child(ui, 'DialoguePanel'),
            back = panel.addComponent(Sprite);
          back.sizeMode = Sprite.SizeMode.CUSTOM;
          back.trim = false;
          panel.active = false;
          var skip = child(ui, 'DialogueSkip'),
            skipSkin = skip.addComponent(Sprite);
          skipSkin.sizeMode = Sprite.SizeMode.CUSTOM;
          skipSkin.trim = false;
          skip.active = false;
          var marker = child(ui, 'ActionMarker'),
            icon = marker.addComponent(Sprite);
          icon.sizeMode = Sprite.SizeMode.CUSTOM;
          icon.trim = false;
          marker.active = false;
          var color = function color(s) {
            return new Color().fromHEX(s);
          };
          this.hud = new BattleHUD(ui);
          this.board = new Board({
            hud: this.hud,
            resultArt: function resultArt(win, bottom) {
              var frame = portraits.get(win ? 'Victory' : 'Defeat');
              if (!frame) return;
              sprite.spriteFrame = frame;
              rect.setContentSize(540, 360);
              portrait.setPosition(0, 640 - bottom);
              portrait.active = true;
            },
            actionMarker: function actionMarker(key, x, y, scale) {
              var frame = portraits.get(key);
              if (!frame) return false;
              icon.spriteFrame = frame;
              marker.getComponent(UITransform).setContentSize(160 * scale, 188 * scale);
              // Anchor the hexagon center at SVG (80,82), excluding the pointer.
              marker.setPosition(x - 360, 640 - y - 12 * scale);
              marker.active = true;
              return true;
            },
            skipPanel: function skipPanel(x, y) {
              var frame = portraits.get('Skip');
              if (!frame) return false;
              skipSkin.spriteFrame = frame;
              var scale = 720 / 940;
              skip.getComponent(UITransform).setContentSize(220 * scale, 144 * scale);
              skip.setPosition(x - 360, 640 - y);
              skip.active = true;
              return true;
            },
            dialoguePanel: function dialoguePanel(role, size) {
              var frame = portraits.get(role),
                skin = portraits.get('Panel');
              portrait.active = !!frame;
              if (frame) {
                sprite.spriteFrame = frame;
                rect.setContentSize(size, size);
                portrait.setPosition((role === 'Officer' ? -1 : 1) * (336 - size / 2), 640 - 989);
              }
              if (!skin) return false;
              back.spriteFrame = skin;
              panel.getComponent(UITransform).setContentSize(720, 299);
              panel.setPosition(0, 640 - 1095.5);
              panel.active = true;
              return true;
            },
            clear: function clear() {
              g.clear();
              _this2.used = 0;
              portrait.active = false;
              panel.active = false;
              skip.active = false;
              marker.active = false;
            },
            rect: function rect(x, y, w, h, k, r) {
              g.fillColor = color(k);
              if (r) g.roundRect(x - 360, 640 - y - h, w, h, r);else g.rect(x - 360, 640 - y - h, w, h);
              g.fill();
            },
            poly: function poly(p, k) {
              g.fillColor = color(k);
              g.moveTo(p[0][0] - 360, 640 - p[0][1]);
              for (var i = 1; i < p.length; i++) g.lineTo(p[i][0] - 360, 640 - p[i][1]);
              g.close();
              g.fill();
            },
            line: function line(x, y, a, b, w, k) {
              g.strokeColor = color(k);
              g.lineWidth = w;
              g.moveTo(x - 360, 640 - y);
              g.lineTo(a - 360, 640 - b);
              g.stroke();
            },
            label: function label(x, y, s, size, k, anchor, bold) {
              if (anchor === void 0) {
                anchor = .5;
              }
              if (bold === void 0) {
                bold = false;
              }
              var l = _this2.pool[_this2.used] || (_this2.pool[_this2.used] = child(ui, 'Text').addComponent(Label));
              _this2.used++;
              l.node.active = true;
              l.isBold = bold;
              l.node.getComponent(UITransform).setAnchorPoint(anchor, .5);
              l.node.setPosition(x - 360, 640 - y);
              l.fontSize = size;
              l.lineHeight = size + 4;
              l.color = color(k);
              l.string = s;
            }
          });
          game.on(Game.EVENT_HIDE, this.hide, this);
          game.on(Game.EVENT_SHOW, this.show, this);
          this.board.c.tone = function (hz) {
            return _this2.beep(hz);
          };
          input.on(Input.EventType.TOUCH_END, this.tap, this);
        };
        _proto.hide = function hide() {
          this.paused = true;
        };
        _proto.show = function show() {
          this.paused = false;
          this.resumed = true;
        };
        _proto.beep = function beep(hz) {
          if (!this.audio || this.sounds++ >= 3) return;
          var ctx = this.audio,
            o = ctx.createOscillator(),
            v = ctx.createGain(),
            t = ctx.currentTime;
          o.frequency.value = hz;
          o.frequency.exponentialRampToValueAtTime(hz < 200 ? 44 : hz * 1.32, t + .09);
          v.gain.value = .038;
          v.gain.exponentialRampToValueAtTime(.0001, t + .16);
          o.connect(v);
          v.connect(ctx.destination);
          o.start();
          o.stop(t + .17);
        };
        _proto.onDestroy = function onDestroy() {
          var _this$hud, _this$audio;
          (_this$hud = this.hud) == null || _this$hud.destroy();
          game.off(Game.EVENT_HIDE, this.hide, this);
          game.off(Game.EVENT_SHOW, this.show, this);
          (_this$audio = this.audio) == null || _this$audio.close();
          input.off(Input.EventType.TOUCH_END, this.tap, this);
        };
        _proto.tap = function tap(e) {
          var _this$audio2;
          if (!this.stage.ready) return;
          if (this.paused) return;
          if (!this.audio && typeof AudioContext !== 'undefined') this.audio = new AudioContext();
          if (((_this$audio2 = this.audio) == null ? void 0 : _this$audio2.state) === 'suspended') this.audio.resume();
          var p = e.getUILocation(),
            v = view.getVisibleSize();
          this.board.tap(p.x - v.width / 2 + 360, 640 - p.y + v.height / 2);
        };
        _proto.update = function update(dt) {
          if (!this.board || this.paused) return;
          if (!this.stage.ready) {
            var g = this.board.g;
            g.clear();
            g.rect(0, 0, 720, 1280, '#182d30');
            g.label(360, 640, this.stage.status, 25, '#ffcf6a');
            return;
          }
          if (this.board.c.n === 4) this.board.c.level.sfx = this.combatSound;
          if (this.board.c.fight === 2) this.board.c.assault.sfx = this.combatSound;
          this.sounds = 0;
          this.board.g.stage = this.stage;
          this.board.g.combatSound = this.combatSound;
          this.board.g.hudVisible = false;
          this.board.draw(this.stage.ready && !this.resumed ? Math.min(dt, .25) : 0);
          this.resumed = false;
          this.hud.root.active = !!this.board.g.hudVisible;
          for (var i = this.used; i < this.pool.length; i++) this.pool[i].node.active = false;
        };
        return Camp;
      }(Component)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Campaign.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './First.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, _createClass, cclegacy, First;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      First = module.First;
    }],
    execute: function () {
      cclegacy._RF.push({}, "47728vpmOBE77mPc5JBGvJU", "Campaign", undefined);
      var text = exports('text', ['', '军官　快！从前门进营地！', '军官　关门！两人就位，准备射击！', '点击战斗，准备守住营地', '主堡每秒产出 3 物资', '建造物资点', '步枪兵营会定时产出步枪兵', '建造兵营', '邻地揭晓', '守住了！部队已反击摧毁敌方据点', '军官　暂时安全了，去他们营地收集一下物资来加固我们的营地吧！', '前往废墟收集木头', '加固营地围墙', '军官　敌人肯定会卷土重来，我们来制造武器来保卫营地的安全', '建造步枪兵营', '站岗士兵　敌袭！', '点击哨兵，沿泥路翻格占领丧尸基地', '营救被俘的英雄', '英雄 A　敌人突袭了我们，我和同伴在抵抗中失散，我也不幸被俘。', '英雄 A　北边还有一座据点。僵尸主力正往那里集结，我们得赶在它们之前行动！', '军官　加入我们吧！一起拿下北方据点，找回你的同伴。', '英雄 A　随时待命，长官！', '北方据点', '英雄 A　僵尸呼叫增援，他们即将发动大规模攻击，我们必须主动出击摧毁据点！', '第二关完成 · 北方据点待出击']);
      var wait = exports('wait', [0, 8, 5, 0, 0, 0, 0, 0, 0, 8, 4.6, 8, 0, 5.6, 0, 11.5, 0, 0, 5, 5.5, 4.5, 3, 10, 5.5, 0]);
      var Campaign = exports('Campaign', /*#__PURE__*/function () {
        var _proto = Campaign.prototype;
        _proto.focusBuilding = function focusBuilding(target) {
          this.focusFrom = this.focus;
          this.focusStart = this.time;
          this.focusTo = target;
          if (target) this.panel = 'focus';
        };
        _proto.showMission = function showMission() {
          this.tone(246);
          this.missionAt = this.time;
          this.panel = 'mission';
        };
        _proto.openGift = function openGift() {
          if (this.panel !== 'gift') return;
          if (this.buildingTarget === 'castle') this.castleLevel = 2;else this.barracksLevel = 2;
          this.panel = 'celebrate';
          this.finishedAt = this.time - 1.951;
        };
        _proto.returnHome = function returnHome() {
          if (this.n !== 24) return;
          this.wood += 150;
          this.stone += 150;
          this.stock = Math.max(100, this.stock);
          this.enter(25);
        };
        _proto.startWork = function startWork() {
          if (this.n !== 25 || this.remaining > 0 || this.panel !== 'castle' && this.panel !== 'barracks') return;
          var castle = this.panel === 'castle',
            cost = castle ? 100 : 50;
          if (castle ? this.barracksLevel < 2 || this.castleLevel >= 2 || this.stock < 100 : this.barracksLevel >= 2) return;
          if (this.wood < cost || this.stone < cost) return;
          this.wood -= cost;
          this.stone -= cost;
          if (castle) this.stock -= 100;
          this.buildingTarget = this.panel;
          this.remaining = castle ? 5 : 3;
          this.panel = 'building';
          this.tone(360);
        };
        _proto.claimMission = function claimMission() {
          if (this.n !== 25 || this.panel !== 'mission' || this.castleLevel !== 2 || this.claimed) return;
          this.claimed = true;
          this.diamonds += 50;
          this.tickets += 5;
          this.panel = 'reward';
          this.tone(1100);
        };
        _proto.construction = function construction(dt) {
          if (this.panel === 'unlocked' && this.buildingTarget === 'barracks') {
            var age = this.time - this.finishedAt - 3.1;
            for (var _i = 0, _arr = [[.22, 523], [.58, 659], [.96, 1046], [1.09, 1318], [1.32, 1568], [2.61, 784]]; _i < _arr.length; _i++) {
              var _arr$_i = _arr[_i],
                at = _arr$_i[0],
                hz = _arr$_i[1];
              if (age >= at && age - dt < at) this.tone(hz);
            }
            return;
          }
          if (this.panel === 'incoming' && this.time - this.alertAt >= 1.52) {
            this.panel = 'alert';
            this.tone(620);
            return;
          }
          if (this.panel === 'focus' && this.time - this.focusStart >= .65 - 1e-7) {
            this.panel = this.guidePin ? 'pin' : this.focusTo === 1 ? 'castle' : 'barracks';
            this.guidePin = false;
            return;
          }
          if (this.panel === 'celebrate') {
            var _age = this.time - this.finishedAt,
              hq = this.buildingTarget === 'castle';
            for (var _i2 = 0, _arr2 = [[2, 610], [2.19, 850], [2.38, 1090], [5.9, 520], [6.8, 750], [7.35, 960], [8.1, 1200], [10.4, 1320]]; _i2 < _arr2.length; _i2++) {
              var _arr2$_i = _arr2[_i2],
                _at = _arr2$_i[0],
                note = _arr2$_i[1];
              if (_age - dt < _at && _age >= _at) this.tone(note);
            }
            if (_age >= (hq ? 10.4 : 3.1)) {
              this.panel = 'unlocked';
              if (!hq) this.tone(1320);
              this.focusFrom = this.focusTo = 0;
              this.missileUnlocked = hq;
            }
            return;
          }
          if (this.panel !== 'building') return;
          this.remaining = Math.max(0, this.remaining - dt);
          if (this.remaining > 1e-7) return;
          this.remaining = 0;
          this.finishedAt = this.time;
          this.panel = 'gift';
          this.tone(890);
        };
        _proto.demolish = function demolish() {
          if (this.n !== 17 || this.time < 1.15 || this.rescue >= 0) return;
          this.rescue = 0;
          this.assault.sfx('blast');
        };
        function Campaign() {
          var _this = this;
          this.stone = 0;
          this.diamonds = 0;
          this.tickets = 0;
          this.barracksLevel = 1;
          this.castleLevel = 1;
          this.panel = 'hero';
          this.buildingTarget = 'barracks';
          this.remaining = 0;
          this.finishedAt = -10;
          this.claimed = false;
          this.missileUnlocked = false;
          this.focusStart = -1;
          this.focusFrom = 0;
          this.focusTo = 0;
          this.alertAt = 0;
          this.guidePin = false;
          this.missionAt = 0;
          this.rescue = -1;
          this.n = 1;
          this.time = 0;
          this.stock = 150;
          this.wood = 0;
          this.units = 2;
          this.base = 0;
          this.depot = 0;
          this.train = 0;
          this.built = 0;
          this.fight = 0;
          this.hp = 100;
          this.fort = 100;
          this.fire = 0;
          this.rocket = 0;
          this.msg = '';
          this.ttl = 0;
          this.lost = false;
          // Axial hex grid. Ownership is independent of the fixed tile function.
          this.plots = [];
          this.owned = [];
          this.started = false;
          this.swarm = [];
          this.soldiers = [];
          this.level = void 0;
          this.assault = void 0;
          this.tone = function (hz) {};
          this.path = [[1, 3]];
          this.volleyHits = 0;
          this.target = [];
          this.guards = 0;
          this.volley = 0;
          this.slide = 0;
          this.advanceTime = 0;
          this.swarm = Array.from({
            length: 4
          }, function (_, i) {
            return _this.enemy(i);
          });
          this.approach();
          var kinds = [5, 3, 6, 2, 5, 3, 5, 2, 6, 3, 5];
          for (var q = -3; q <= 3; q++) for (var r = -3; r <= 3; r++) {
            var z = 2 * r + q,
              ring = Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r));
            if (!ring || ring > 3) continue;
            var home = ring === 1;
            var kind = home ? 0 : q === z && Math.abs(q) === 3 || q === -1 && z === -3 || q === 1 && z === 3 ? 7 : q === 0 && z === -4 ? 5 : kinds[(q * 7 + r * 3 + 110) % kinds.length];
            if (home) this.owned.push(this.plots.length);
            this.plots.push([q * 96, z * 39.19, kind]);
          }
        }
        _proto.count = function count(kind) {
          var _this2 = this;
          return this.owned.filter(function (i) {
            return _this2.plots[i][2] === kind;
          }).length;
        };
        _proto.reward = function reward() {
          var amount = 5 + Math.floor(Math.random() * 11);
          this.stock += amount;
          this.say('经济地块  +' + amount + ' 金币');
        };
        _proto.deployment = function deployment(i) {
          var t = this.campTime;
          var route = i === 0 ? [[7.64, 126, 93], [11.35, 126, 93], [12.48, -16, -91]] : i === 1 ? [[6.4, -46, -255], [7.54, -114, -88], [8.19, -114, -88], [9.42, -55, -253]] : [[6.93, 46, -248], [8.35, -74, -79], [9.02, -74, -79], [10.56, 55, -253]];
          var pickup = [12.48, 7.86, 8.69][i],
            fireAt = [12.66, 9.62, 10.76][i];
          var _route$ = route[0],
            u = _route$[1],
            v = _route$[2],
            moving = false,
            yaw = i === 0 ? 135 : 175;
          for (var j = 1; j < route.length; j++) {
            var _route = route[j - 1],
              start = _route[0],
              x = _route[1],
              y = _route[2],
              _route$j = route[j],
              end = _route$j[0],
              a = _route$j[1],
              b = _route$j[2];
            var mix = Math.max(0, Math.min(1, (t - start) / (end - start)));
            u = x + (a - x) * mix;
            v = y + (b - y) * mix;
            if (t < end) {
              moving = a !== x || b !== y;
              if (moving) yaw = Math.atan2(a - x - b + y, a - x + b - y) * 180 / Math.PI;else if (i !== 0) yaw = 185;
              break;
            }
          }
          var target = i === 1 ? -27 : 27;
          if (t >= route[route.length - 1][0]) yaw = Math.atan2(target - u + 399 + v, target - u - 399 - v) * 180 / Math.PI;
          return {
            u: u,
            v: v,
            moving: moving,
            yaw: yaw,
            armed: t >= pickup,
            fireAt: fireAt,
            target: target
          };
        };
        _proto.runner = function runner(i) {
          var t = this.introTime,
            arrival = 5.3 + i * .48;
          var y = -78.38 + (t - arrival) * 117;
          if (t < arrival) return [96 + Math.max(0, -y - 140) * .38 + [0, -42, 38, -22][i] * Math.min(1, (-78.38 - y) / 160), y];
          var p = Math.min(1, (t - arrival) * 3);
          if (p < 1) return [96, -78.38 + 39.19 * p];
          var q = Math.min(1, (t - arrival - 1 / 3) * 2);
          return i === 0 ? [96, -39.19 + 78.38 * q] : i === 1 ? [96 - 96 * q, -39.19 - 39.19 * q] : [96, -39.19];
        };
        _proto.enemy = function enemy(i) {
          var x = 80 + 42 * (i % 2),
            y = -121 - 48 * Math.floor(i / 2) - 11 * (i % 2);
          return {
            x: x,
            y: y,
            dir: 0,
            r: 0,
            h: i < 4 ? 4 : i < 10 ? 2 : 3,
            id: i,
            moving: false,
            yaw: -16,
            delay: i < 4 ? .32 * i : 0
          };
        };
        _proto.approach = function approach() {
          for (var _iterator = _createForOfIteratorHelperLoose(this.swarm), _step; !(_step = _iterator()).done;) {
            var m = _step.value;
            var rest = this.enemy(m.id),
              d = Math.max(0, 7.83 - this.introTime) * 114;
            m.x = rest.x + d * .38;
            m.y = rest.y - d;
            m.moving = d > 0;
            m.r = Math.hypot(m.x, m.y * 1.414);
          }
        };
        _proto.say = function say(m) {
          this.msg = m;
          this.ttl = 2;
        };
        _proto.enter = function enter(n) {
          if (n === 2) {
            this.soldiers = [{
              x: 0,
              y: -78.38,
              yaw: 160
            }, {
              x: 96,
              y: -39.19,
              yaw: 160
            }];
            this.approach();
          }
          if (n === 4) {
            this.level = new First();
            this.level.protectHQ = false;
            this.level.lesson = 0;
            this.level.sound = this.tone;
            this.tone(290);
          }
          if (n === 17) this.rescue = -1;
          this.n = n;
          this.time = 0;
          this.ttl = 0;
        };
        _proto.advance = function advance() {
          if (this.fight === 2) {
            if (this.assault.won) {
              this.fight = 0;
              this.enter(17);
            }
            return;
          }
          if (this.fight || this.n >= 24) return;
          var n = this.n;
          if (n === 17 && this.rescue < 5.9) return;
          if (n === 16) {
            this.assault = new First(true);
            this.assault.protectHQ = false;
            this.assault.sound = this.tone;
            this.fight = 2;
            this.time = 0;
            this.tone(290);
            return;
          }
          if (n === 4) {
            if (this.level.won) {
              this.built = 2;
              this.enter(9);
            }
            return;
          }
          var cost = n === 14 ? 20 : 0;
          if (this.stock < cost) return this.say('金币还差 ' + (cost - this.stock) + '，等待下一次产出');
          if (n === 12 && this.wood < 20) return this.say('木头还差 ' + (20 - this.wood));
          this.stock -= cost;
          if (n === 12) {
            this.wood -= 20;
            this.built = 3;
          }
          if (n === 14) this.built = 4;
          this.enter(n + 1);
        };
        _proto.options = function options() {
          var _this$front = this.front,
            x = _this$front[0],
            y = _this$front[1];
          return [[x, y + 2], [x + 1, y + 1], [x - 1, y + 1]].filter(function (_ref) {
            var a = _ref[0],
              b = _ref[1];
            return b <= 20 && Math.abs(4 - a) <= 20 - b && Math.abs(a * 96 - b * 16.96) < 122;
          });
        };
        _proto.march = function march(a, b) {
          if (this.target.length || !this.options().some(function (_ref2) {
            var x = _ref2[0],
              y = _ref2[1];
            return a === x && b === y;
          })) return;
          if (this.stock < 10) return this.say('金币不足，等待补给');
          this.stock -= 10;
          this.target = [a, b];
          this.slide = .92;
          this.volley = 0;
          this.guards = b === 20 ? 8 : b % 4 === 0 ? 0 : 3;
        };
        _proto.pushFront = function pushFront(dt) {
          if (!this.target.length) return;
          if (this.slide > 0) {
            this.slide -= dt;
            return;
          }
          if (this.guards > 0) {
            this.volley -= dt;
            if (this.volley <= 0) {
              this.volley = .55;
              this.volleyHits = Math.min(this.guards, this.units >= 10 ? 2 : 1);
              this.guards -= this.volleyHits;
            }
            return;
          }
          if (this.volley > 0) {
            this.volley -= dt;
            return;
          }
          if (!this.advanceTime) this.advanceTime = .48;
          this.advanceTime = Math.max(0, this.advanceTime - dt);
          if (this.advanceTime > 0) return;
          var _this$target = this.target,
            x = _this$target[0],
            y = _this$target[1];
          this.path.push([x, y]);
          this.target = [];
          if (y % 4 === 0 && y !== 20) this.reward();
          if (y === 20) {
            this.fight = 0;
            this.enter(17);
          }
        };
        _proto.tick = function tick(dt) {
          this.ttl -= dt;
          if (this.lost) return;
          if (this.n === 25) {
            this.time += dt;
            this.construction(dt);
            return;
          }
          if (this.n === 24) {
            var prev = this.time;
            this.time += dt;
            if (this.time >= 9.8) {
              this.returnHome();
              return;
            }
            for (var i = 0; i < 3; i++) {
              var at = 5.45 + i * .4;
              if (prev < at && this.time >= at) this.tone(620 + i * 140);
            }
            return;
          }
          this.time += dt;
          if (this.n === 1) this.approach();
          if (this.n === 4) {
            this.level.tick(dt);
            return;
          }
          if (this.fight === 2) {
            this.assault.tick(dt);
            return;
          }
          if (this.n === 17) {
            if (this.rescue < 0) return;
            var _prev = this.rescue;
            this.rescue += dt;
            for (var _i3 = 0, _arr3 = [[1.44, 740], [1.62, 880], [1.83, 1100], [2.07, 1320], [4.72, 660], [4.87, 990]]; _i3 < _arr3.length; _i3++) {
              var _arr3$_i = _arr3[_i3],
                _at2 = _arr3$_i[0],
                hz = _arr3$_i[1];
              if (_prev < _at2 && this.rescue >= _at2) this.tone(hz);
            }
            if (this.rescue >= 5.9) this.advance();
            return;
          }
          if (this.n >= 5) {
            if ((this.depot += dt) >= 5) {
              this.depot -= 5;
              this.stock += 5 * (1 + this.count(2));
            }
            if (this.built && (this.train += dt) >= 15) {
              this.train -= 15;
              this.units = Math.min(20, this.units + 1);
            }
          }
          if (this.n === 11 && this.time >= 7.4) this.wood = 20;
          if (wait[this.n] && this.time >= wait[this.n]) this.advance();
        };
        _createClass(Campaign, [{
          key: "focus",
          get: function get() {
            var x = Math.min(1, Math.max(0, (this.time - this.focusStart) / .65));
            return this.focusFrom + (this.focusTo - this.focusFrom) * x * x * (3 - 2 * x);
          }
        }, {
          key: "introTime",
          get:
          // Gate center is the north edge of the (1,-1) hex.
          function get() {
            return this.n === 1 ? this.time : 8;
          }
          // Local camp coordinates: decreasing v leads to the enemy outside the gate.
        }, {
          key: "campTime",
          get: function get() {
            return this.n === 1 ? this.time : this.n === 2 ? 8 + this.time : 13 + this.time;
          }
        }, {
          key: "gate",
          get: function get() {
            return Math.max(0, Math.min(1, (this.introTime - 6.52) / .53));
          }
        }, {
          key: "survivors",
          get: function get() {
            return this.introTime < 2.55 ? 3 : 2;
          }
        }, {
          key: "front",
          get: function get() {
            return this.path[this.path.length - 1];
          }
        }]);
        return Campaign;
      }());
      var UNIT_SCALE = exports('UNIT_SCALE', 0.75 * 1.5);
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/First.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _createForOfIteratorHelperLoose, _createClass, cclegacy;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "0e0c6pmhh9Fvbvzwkclmi1k", "First", undefined);
      // One world unit is the distance between adjacent hex centres. Times in simulation frames (30 Hz).
      var edges = exports('edges', [[0, 1], [1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1]]);
      var prices = exports('prices', [0, 50, 60, 80, 25]);
      var titles = exports('titles', ['主堡', '物资点', '兵营', '炮台', '问号地块', '空地']);
      var wave = ['normal', 'mini', 'normal', 'brute', 'normal', 'mini', 'normal', 'mini', 'brute', 'normal'];
      var vitality = {
        mini: .5,
        normal: 1,
        brute: 1.75
      };
      function zombie(index, x, y, base) {
        var z = unit('zombie', x, y);
        z.kind = wave[index % wave.length];
        z.hp = z.max = z.trail = Math.round(base * vitality[z.kind]);
        return z;
      }
      function unit(role, x, y) {
        var max = {
          hq: 100,
          officer: 500,
          soldier: 20,
          gun: 40,
          zombie: 30
        }[role];
        return {
          role: role,
          kind: "normal",
          x: x,
          y: y,
          max: max,
          hp: max,
          yaw: 0,
          next: 0,
          flash: 0,
          shot: 0,
          walking: false,
          speed: 0,
          burst: false,
          pending: 0,
          stun: 0,
          kickX: 0,
          kickY: 0,
          trail: max,
          lane: 0
        };
      }
      function dist(a, b) {
        return Math.hypot(a.x - b.x, a.y - b.y);
      }
      function closest(a, list, range) {
        var result;
        for (var _iterator = _createForOfIteratorHelperLoose(list), _step; !(_step = _iterator()).done;) {
          var b = _step.value;
          var d = dist(a, b);
          if (b.hp > 0 && d <= range) {
            result = b;
            range = d;
          }
        }
        return result;
      }
      var First = exports('First', /*#__PURE__*/function () {
        var _proto = First.prototype;
        _proto.nextLesson = function nextLesson() {
          if (!this.teaching || this.actionIndex >= 0) return;
          this.lesson++;
          this.lessonTime = 0;
        };
        _proto.confirmObjective = function confirmObjective() {
          if (this.briefing !== 'objective') return;
          this.briefing = 'return';
          this.panTime = 0;
        };
        function First(assault) {
          var _this = this;
          if (assault === void 0) {
            assault = false;
          }
          this.trainingFrames = 5 * 30;
          this.total = 50;
          this.nextSpawn = 450;
          // Interactive campaign: explanations wait for acknowledgement, actions for completion.
          this.lesson = -1;
          this.lessonTime = 0;
          this.lost = false;
          this.protectHQ = true;
          this.victoryTime = 0;
          this.sfx = function (kind) {};
          this.frame = 0;
          this.remainder = 0;
          this.stock = 170;
          this.spawned = 0;
          this.kills = 0;
          this.won = false;
          this.purchases = 0;
          this.tiles = [];
          this.guide = [];
          this.hq = unit('hq', 0, 0);
          this.officer = unit('officer', 0, .56);
          this.allies = [this.officer];
          this.enemies = [];
          this.effects = [];
          this.shots = [];
          this.debris = [];
          this.message = '';
          this.until = 0;
          this.sound = function (hz) {};
          this.assault = false;
          this.base = unit('hq', 0, -9);
          this.briefing = 'playing';
          this.panTime = 0;
          this.produced = 0;
          this.baseWaves = 0;
          this.reinforcementCount = 0;
          this.nextReinforcement = 0;
          this.assault = assault;
          var _loop = function _loop(q) {
            var _loop2 = function _loop2(r) {
                var ring = Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r));
                if (ring > 6) return 0; // continue
                var index = edges.findIndex(function (_ref) {
                  var u = _ref[0],
                    v = _ref[1];
                  return q === u && r === v;
                });
                // Keep tutorial plots fixed. One mystery plot north of HQ, then scattered outer plots.
                var mystery = (q + 3 * r + 2 * ring + 60) % 5 === 0;
                var kind = !ring ? 0 : ring === 1 ? [3, 2, 1, 4, 3, assault ? 2 : 1][index] : mystery ? 4 : 1 + (q + 2 * r + 30) % 3;
                var tile = {
                  q: q,
                  r: r,
                  x: q * Math.sqrt(3) / 2,
                  y: r + q / 2,
                  kind: kind,
                  seen: ring <= 1 ? 0 : -1,
                  owned: ring <= 1,
                  finish: 0,
                  built: !ring,
                  training: 0
                };
                if (assault && dist(tile, _this.base) < 1.1) return 0; // continue
                _this.tiles.push(tile);
                if ([5, 1, 4].indexOf(index) >= 0) _this.guide[[5, 1, 4].indexOf(index)] = tile;
              },
              _ret;
            for (var r = -6; r <= 6; r++) {
              _ret = _loop2(r);
              if (_ret === 0) continue;
            }
          };
          for (var q = -6; q <= 6; q++) {
            _loop(q);
          }
          if (assault) {
            this.briefing = 'outbound';
            this.base.max = this.base.hp = this.base.trail = 950;
            this.nextSpawn = 30;
            this.officer.yaw = 180;
            // The two completed camps in the inner city carry over to the assault.
            for (var _iterator2 = _createForOfIteratorHelperLoose(this.tiles), _step2; !(_step2 = _iterator2()).done;) {
              var tile = _step2.value;
              if (tile.owned && tile.kind === 2) this.complete(tile);
            }
          }
        }
        _proto.buy = function buy(p) {
          if (this.locked || this.won || this.lost || this.tiles.indexOf(p) < 0 || p.seen < 0 || p.built || p.finish || this.step < 6 && this.focus !== p) return;
          var cost = prices[p.kind];
          if (this.stock < cost) {
            this.message = titles[p.kind] + '还差 ' + (cost - this.stock) + ' 物资';
            this.until = this.frame + 30;
            return;
          }
          // Roll only after validation. A destroyed turret retains its normal rebuild cost.
          if (p.kind === 4) {
            // Six equal buckets: three empty, one per building. Kind 5 is claimed land.
            var roll = Math.floor(Math.random() * 6);
            p.kind = roll < 3 ? 5 : roll - 2;
          }
          this.stock -= cost;
          p.finish = this.frame + 30;
          this.purchases++;
          this.until = 0;
          this.sound(440);
          if (this.preparing && p === this.guide[1]) {
            this.stock += 20;
            this.message = '兵营翻面，教学补给 +20 物资';
            this.until = this.frame + 36;
          }
        };
        _proto.complete = function complete(p) {
          if (this.teaching && p === this.focus) {
            this.lesson++;
            this.lessonTime = 0;
          }
          p.built = p.owned = true;
          this.sound(640);
          if (p.kind === 3) {
            p.gun = unit('gun', p.x, p.y);
            this.allies.push(p.gun);
          }
          for (var _iterator3 = _createForOfIteratorHelperLoose(this.tiles), _step3; !(_step3 = _iterator3()).done;) {
            var t = _step3.value;
            if (t.seen < 0 && dist(p, t) < 1.01) {
              t.seen = this.frame;
            }
          }
          this.sound(820);
        };
        _proto.addAssaultZombie = function addAssaultZombie(x, y) {
          var z = zombie(this.spawned, x, y, 24);
          z.speed = .65;
          this.enemies.push(z);
          this.spawned++;
        };
        _proto.reinforceBase = function reinforceBase() {
          while (this.baseWaves < 2 && this.base.hp * (2 + this.baseWaves) <= this.base.max) this.baseWaves++;
        };
        _proto.tickReinforcements = function tickReinforcements() {
          if (this.reinforcementCount >= 20 * this.baseWaves || this.frame < this.nextReinforcement) return;
          var i = this.reinforcementCount++;
          // Alternate ten defenders with ten field spawns. Mirror the second group.
          var slot = Math.floor(i % 20 / 2),
            mirror = i < 20 ? 1 : -1;
          if (i % 2 === 0) {
            var angle = (slot * 7 % 10 - 4.5) * Math.PI / 9;
            var radius = slot % 2 ? 1.6 : 2.05;
            this.addAssaultZombie(this.base.x + mirror * radius * Math.sin(angle), this.base.y - .2 + radius * Math.cos(angle));
          } else {
            var _slot = [[-3.1, -6.5], [3.6, -2.2], [-1.5, 2.9], [2, -4.8], [-3.7, .6], [3.3, -6.1], [-2.2, -3.5], [1.8, 3.1], [-3.5, -1.5], [3.6, 1.2]][slot],
              x = _slot[0],
              y = _slot[1];
            this.addAssaultZombie(mirror * x, y + (i < 20 ? 0 : .34));
          }
          this.nextReinforcement = this.frame + 3;
        };
        _proto.spawn = function spawn() {
          if (this.assault) {
            // Keep pressure on the road and rotate the second spawn around the home camp.
            var _wave = (this.spawned - this.reinforcementCount) / 2;
            var angle = _wave * 3 % 8 * Math.PI / 4 + .12 * Math.sin(_wave);
            var _radius = 4.6 + .2 * (_wave % 3);
            this.addAssaultZombie([-.45, .45, 0][_wave % 3], this.base.y + .65);
            this.addAssaultZombie(_radius * Math.sin(angle), -_radius * Math.cos(angle));
            this.nextSpawn = this.frame + 39;
            return;
          }
          var i = this.spawned;
          // Preserve the opening eight, then increase pressure continuously.
          var ramp = Math.min(1, Math.max(0, (i - 7) / 42));
          var a = i * 3 % 8 * Math.PI / 4 + .67 + Math.floor(i / 8) * .22;
          var radius = 4.1 + .17 * (i % 3);
          var z = zombie(i, radius * Math.sin(a), -radius * Math.cos(a), 24 + Math.round(22 * ramp));
          z.speed = .44 + .2 * ramp;
          this.enemies.push(z);
          this.spawned++;
          this.nextSpawn = this.frame + (i < 7 ? i % 2 === 0 ? 5 : 50 : Math.round(39 - 13 * ramp));
        };
        _proto.hit = function hit(b, amount, from, heavy, officer) {
          if (heavy === void 0) {
            heavy = false;
          }
          if (officer === void 0) {
            officer = false;
          }
          if (!b.hp) return;
          b.trail = b.flash + 6 > this.frame ? b.trail : b.hp;
          b.hp = Math.max(b === this.officer || b === this.hq && (this.protectHQ || this.teaching || this.locked) ? 1 : 0, b.hp - amount);
          b.flash = this.frame + 5;
          if (b === this.base) {
            if (this.assault && b.hp > 0) this.reinforceBase();
            this.effects.push({
              kind: b.kind,
              x: b.x,
              y: b.y,
              start: this.frame,
              officer: officer,
              heavy: heavy,
              kill: !b.hp
            });
            this.sfx('impact');
            return;
          }
          if (b.role === 'zombie') {
            this.effects.push({
              kind: b.kind,
              x: b.x,
              y: b.y,
              start: this.frame,
              officer: officer,
              heavy: heavy,
              kill: !b.hp
            });
            if (from) {
              var k = (heavy ? .13 : .055) / Math.max(.01, dist(b, from));
              b.kickX = (b.x - from.x) * k;
              b.kickY = (b.y - from.y) * k;
              b.stun = this.frame + (heavy ? 4 : 1);
            }
            this.sfx(heavy ? 'blast' : b.hp ? 'impact' : 'kill');
          } else if (b === this.hq) this.sfx('breach');
          if (b.hp) return;
          this.debris.push({
            body: b,
            end: this.frame + 24
          });
          if (b.role === 'zombie') {
            this.stock += 5;
            this.kills++;
          }
          if (b.role === 'gun') {
            var p = this.tiles.find(function (t) {
              return t.gun === b;
            });
            p.gun = undefined;
            p.built = false;
            p.finish = 0;
            this.sound(66);
          }
        };
        _proto.face = function face(a, b, speed) {
          if (speed === void 0) {
            speed = 0;
          }
          var dx = b.x - a.x,
            dy = b.y - a.y,
            d = Math.hypot(dx, dy);
          a.yaw = Math.atan2(dx, dy) * 180 / Math.PI;
          if (speed && d > .001) {
            a.walking = true;
            a.x += dx / d * speed / 30;
            a.y += dy / d * speed / 30;
          }
        };
        _proto.fight = function fight() {
          var _this2 = this;
          for (var _iterator4 = _createForOfIteratorHelperLoose(this.allies), _step4; !(_step4 = _iterator4()).done;) {
            var a = _step4.value;
            a.walking = false;
            var gun = a.role === 'gun',
              off = a === this.officer;
            var range = gun ? 3.25 : off ? 2.35 : 2.15;
            // Reserve damage in flight so several units do not waste a volley on a dying enemy.
            var b = void 0,
              nearest = range,
              awaitingHit = false;
            for (var _iterator7 = _createForOfIteratorHelperLoose(this.enemies), _step7; !(_step7 = _iterator7()).done;) {
              var z = _step7.value;
              var _d = dist(a, z);
              if (z.pending >= z.hp) {
                if (_d <= range) awaitingHit = true;
                continue;
              }
              if (_d <= nearest) {
                nearest = _d;
                b = z;
              }
            }
            if (!b && this.assault && (off || a.role === 'soldier')) {
              if (awaitingHit) continue;
              if (dist(a, this.base) <= range) b = this.base;else {
                a.burst = false;
                if (this.frame >= a.shot) this.face(a, {
                  x: a.lane,
                  y: this.base.y
                }, 1.22);
                continue;
              }
            }
            if (!b) {
              a.burst = false;
              var goal = closest(a, this.enemies, 99);
              if (goal && a.role === 'soldier' && this.frame >= a.shot) {
                var d = Math.max(.01, dist(goal, this.hq));
                var x = goal.x / d,
                  y = goal.y / d;
                // Allow soldiers to cross the camp to cover the opposite edge.
                if (Math.hypot(x - a.x, y - a.y) > .08) this.face(a, {
                  x: x,
                  y: y
                }, 1.5);
              }
              continue;
            }
            if (a.shot <= this.frame || a.next <= this.frame) this.face(a, b);
            if (this.frame < a.next) continue;
            var damage = gun ? 14 : off ? 6 : 4;
            a.next = this.frame + (gun ? 27 : a.burst ? 21 : 5);
            a.burst = !gun && !a.burst;
            a.shot = this.frame + (gun ? 7 : 5);
            b.pending += damage;
            this.shots.push({
              officer: off,
              gunYaw: gun ? a.yaw : undefined,
              from: {
                x: a.x,
                y: a.y
              },
              to: b,
              damage: damage,
              end: this.frame + 3
            });
            this.sfx(gun ? 'cannon' : off ? 'officer' : 'rifle');
          }
          for (var _iterator5 = _createForOfIteratorHelperLoose(this.shots), _step5; !(_step5 = _iterator5()).done;) {
            var s = _step5.value;
            if (s.end === this.frame) {
              s.to.pending -= s.damage;
              var heavy = s.gunYaw !== undefined;
              this.hit(s.to, s.damage, s.from, heavy, s.officer);
              if (heavy) {
                for (var _iterator8 = _createForOfIteratorHelperLoose(this.enemies), _step8; !(_step8 = _iterator8()).done;) {
                  var _z = _step8.value;
                  if (_z !== s.to && dist(_z, s.to) < .72) this.hit(_z, 6, s.from, true);
                }
              }
            }
          }
          this.shots = this.shots.filter(function (s) {
            return s.end > _this2.frame;
          });
          var _loop3 = function _loop3() {
              var z = _step6.value;
              if (!z.hp) return 0; // continue
              z.walking = false;
              if (z.stun > _this2.frame) return 0; // continue
              var target = closest(z, _this2.allies.slice(1), 1) || _this2.hq;
              if (dist(z, target) > 1) {
                _this2.face(z, target, z.speed);
                // Leave room for the preceding attacker in the same lane.
                if (_this2.enemies.some(function (other) {
                  return other !== z && dist(other, _this2.hq) < dist(z, _this2.hq) && dist(other, z) < .38;
                })) {
                  var u = z.x;
                  z.x -= z.y * .012;
                  z.y += u * .012;
                }
                return 0; // continue
              }

              _this2.face(z, target);
              if (_this2.frame >= z.next) {
                z.next = _this2.frame + 48;
                z.shot = _this2.frame + 7;
                _this2.hit(target, 4);
                if (target === _this2.hq && dist(z, _this2.officer) <= 1) _this2.hit(_this2.officer, 5);
              }
            },
            _ret2;
          for (var _iterator6 = _createForOfIteratorHelperLoose(this.enemies), _step6; !(_step6 = _iterator6()).done;) {
            _ret2 = _loop3();
            if (_ret2 === 0) continue;
          }
          this.enemies = this.enemies.filter(function (b) {
            return b.hp;
          });
          this.allies = this.allies.filter(function (b) {
            return b.hp;
          });
          this.effects = this.effects.filter(function (e) {
            return _this2.frame - e.start < (e.heavy ? 12 : e.officer ? 10 : 7);
          });
          this.debris = this.debris.filter(function (d) {
            return d.end > _this2.frame;
          });
        };
        _proto.tick = function tick(dt) {
          if (this.won || this.lost) {
            this.victoryTime += dt;
            return;
          }
          if (this.locked) {
            this.panTime += dt;
            if (this.panTime >= 1.6 && this.briefing !== 'objective') {
              this.briefing = this.briefing === 'outbound' ? 'objective' : 'playing';
              this.panTime = 0;
            }
            return;
          }
          if (this.teaching) this.lessonTime += dt;
          this.remainder += dt * 30;
          while (!this.won && this.remainder >= .99999999) {
            // Reserve enough time for each build. The supply plot completes by frame 210, so the cannon is affordable by 390.
            if (this.teaching && !this.building && this.frame >= [180, 270, 419, 449][this.purchases]) {
              this.remainder = 0;
              break;
            }
            this.remainder--;
            this.frame++;
            if (!this.assault && this.frame === 420) this.sound(290);
            if (!this.preparing && this.frame >= this.nextSpawn) this.spawn();
            for (var _iterator9 = _createForOfIteratorHelperLoose(this.tiles), _step9; !(_step9 = _iterator9()).done;) {
              var p = _step9.value;
              if (p.finish === this.frame) this.complete(p);else if (p.built && p.kind === 2 && (this.assault || this.soldiers < 5) && ++p.training >= this.trainingFrames) {
                var soldier = unit('soldier', p.x, p.y + (this.assault ? -.35 : .35));
                soldier.lane = (this.produced * 5 % 9 - 4) * .39;
                this.produced++;
                this.allies.push(soldier);
                p.training = 0;
                this.sound(720);
              }
            }
            if (this.frame % 30 === 0) this.stock += this.rate;
            if (!this.preparing) this.fight();
            if (!this.hq.hp && (!this.assault || this.base.hp > 0)) {
              this.lost = true;
              this.sound(130);
              return;
            }
            if (this.assault && this.base.hp > 0) this.tickReinforcements();
            if (this.assault ? this.base.hp <= 0 : this.frame >= 2700 || this.step === 6 && this.kills >= this.total) {
              this.enemies = [];
              this.shots = [];
              this.effects = [];
              this.won = true;
              this.sound(960);
            }
          }
        };
        _createClass(First, [{
          key: "teaching",
          get: function get() {
            return this.lesson >= 0 && this.lesson < 8;
          }
        }, {
          key: "actionIndex",
          get: function get() {
            return [2, 4, 6].indexOf(this.lesson);
          }
        }, {
          key: "building",
          get: function get() {
            return this.teaching && this.actionIndex >= 0 && !!this.guide[this.actionIndex].finish;
          }
        }, {
          key: "reinforcements",
          get: function get() {
            return this.won && this.kills < this.total;
          }
        }, {
          key: "locked",
          get: function get() {
            return this.briefing !== 'playing';
          }
        }, {
          key: "preparing",
          get: function get() {
            return !this.assault && this.frame < 450;
          }
        }, {
          key: "countdown",
          get: function get() {
            return Math.ceil((450 - this.frame) / 30);
          }
        }, {
          key: "rate",
          get: function get() {
            return 3 + 2 * this.tiles.filter(function (p) {
              return p.built && p.kind === 1;
            }).length;
          }
        }, {
          key: "soldiers",
          get: function get() {
            return this.allies.filter(function (a) {
              return a.role === 'soldier' && a.hp > 0;
            }).length;
          }
        }, {
          key: "step",
          get: function get() {
            if (this.assault) return 6;
            if (this.teaching) return this.actionIndex < 0 ? 0 : 2 * this.actionIndex + 1;
            return this.frame >= 450 || this.purchases >= 3 ? 6 : Math.max(this.purchases * 2, Math.min(Math.floor(this.frame / 75), this.purchases * 2 + 1));
          }
        }, {
          key: "focus",
          get: function get() {
            return this.step % 2 ? this.guide[(this.step - 1) / 2] : undefined;
          }
        }]);
        return First;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FirstView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './First.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy, edges, prices, titles;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      edges = module.edges;
      prices = module.prices;
      titles = module.titles;
    }],
    execute: function () {
      exports({
        dialogue: dialogue,
        drawFirst: drawFirst,
        fireLight: fireLight,
        hitLight: hitLight
      });
      cclegacy._RF.push({}, "464214nEO1CHajnn3l3eYYM", "FirstView", undefined);

      // V9 artwork is 940 x 390 with transparent margins. Keep text inside the three bands.
      function dialogue(g, name, message, action, size, letters) {
        if (action === void 0) {
          action = '';
        }
        if (size === void 0) {
          size = 224;
        }
        if (letters === void 0) {
          letters = Infinity;
        }
        var role = name === '军官' ? 'Officer' : name === '英雄 A' ? 'HeroA' : name === '小兵' || name === '站岗士兵' ? 'Soldier' : '';
        if (!(g.dialoguePanel != null && g.dialoguePanel(role, size))) g.rect(24, 995, 672, 235, '#ffedcd', 10);
        var blue = '#008fcc';
        g.label(68, 1016, name, 28, blue, 0, true);
        var rows = message.split('\n');
        if (rows.length === 1 && message.length > 21) {
          var cut = 21;
          while (cut > 1 && '，。？！、：'.includes(message[cut])) cut--;
          rows.splice(0, 1, message.slice(0, cut), message.slice(cut));
        }
        rows.forEach(function (row, i) {
          var visible = row.slice(0, Math.max(0, letters));
          if (visible) g.label(68, rows.length === 1 ? 1108 : 1088 + i * 40, visible, 27, '#674629', 0, true);
          letters -= row.length;
        });
        if (action) g.label(663, 1204, action, 26, blue, 1, true);
      }
      var enemyArt = {
        normal: {
          model: 'Zombie_Story',
          size: 1,
          width: 32
        },
        mini: {
          model: 'ZombieMini',
          size: .5,
          width: 22
        },
        brute: {
          model: 'ZombieBrute',
          size: 1.35,
          width: 50
        }
      };
      function drawFirst(g, c, hits, dt) {
        var _g$hud;
        var second = c.fight === 2,
          f = second ? c.assault : c.level,
          s = typeof g.stage === 'object' ? g.stage : null,
          n = f.frame;
        var R = function R(x, y, w, h, k, r) {
          if (r === void 0) {
            r = 0;
          }
          return g.rect(x, y, w, h, k, r);
        };
        var L = function L(x, y, t, size, k) {
          if (size === void 0) {
            size = 22;
          }
          if (k === void 0) {
            k = '#fff6df';
          }
          return g.label(x, y, t, size, k);
        };
        var line = function line(x, y, u, v, w, k) {
          return g.line(x, y, u, v, w, k);
        };
        var visible = f.tiles.filter(function (p) {
          return p.seen >= 0;
        });
        var projection = s ? s.projection : 1;
        var row = 78.38 * projection,
          vertical = .70710678 * projection;
        var south = Math.max.apply(Math, visible.map(function (p) {
          return p.y;
        }));
        var fit = Math.min(1, 354 / (64 + 96 * Math.max.apply(Math, visible.map(function (p) {
          return Math.abs(p.q);
        }))), second ? 738 / ((south - f.base.y) * row) : 1);
        var pan = Math.min(1, f.panTime / 1.6),
          ease = pan * pan * (3 - 2 * pan);
        var look = f.briefing === 'outbound' ? ease : f.briefing === 'objective' ? 1 : f.briefing === 'return' ? 1 - ease : 0;
        var zoom = fit + (1.32 - fit) * look;
        var homeY = second ? Math.min(852, 992 - south * row * fit) : 640;
        var origin = homeY + (640 - zoom * row * f.base.y - homeY) * look;
        var X = function X(p) {
            return 360 + p.x * 110.85125 * zoom;
          },
          Y = function Y(p) {
            return origin + p.y * row * zoom;
          };
        var hex = function hex(x, y, r, k) {
          return g.poly(edges.map(function (_, i) {
            return [x + r * Math.cos(i * Math.PI / 3), y + vertical * r * Math.sin(i * Math.PI / 3)];
          }), k);
        };
        var bar = function bar(x, y, w, v, k, trail) {
          if (trail === void 0) {
            trail = v;
          }
          R(x - w / 2 - 2, y - 2, w + 4, 9, '#202723', 3);
          if (trail > v) R(x - w / 2, y, w * trail, 5, '#ffedb0');
          if (v) R(x - w / 2, y, w * v, 5, k);
        };
        var gold = '#ffcf6a',
          mint = '#91e3bc',
          dark = '#182d30f5',
          pulse = Math.sin(n * .17);
        if (s) {
          s.buildingScale = s.battleScale;
          s.dt = f.won || f.lost ? 0 : dt;
          s.used.clear();
          s.camera.orthoHeight = 640 / 45 / zoom;
          s.frameMap(360, 640 + (origin - 640) / zoom, true);
          s.put('Arena', 0, 0);
        } else R(0, 0, 720, 1280, '#576c65');
        // Anchor the fog banks to viewport corners independently of map discovery.
        var _loop = function _loop() {
          var sx = _arr[_i];
          var _loop2 = function _loop2() {
            var sy = _arr2[_i2];
            var bank = [[18, 22, 2.1], [119, 13, 1.65], [34, 104, 2], [95, 135, 1.35], [6, 191, 1.65], [58, 211, 1.08], [4, 256, .92]];
            bank.forEach(function (_ref, i) {
              var u = _ref[0],
                v = _ref[1],
                r = _ref[2];
              var x = 360 + sx * (360 - u),
                y = 640 + sy * (640 - v);
              var height = 1.9 + .06 * Math.sin(n * .033 + i + sx + sy) + i * .08;
              if (s) s.put('FogBrick', (x - 360) / zoom, ((y - origin + 9 * r) / zoom + height * s.elevation) / projection, r / zoom, 60 * i * sx, height);else hex(x, y, 52 * r, '#dbe4e9');
            });
          };
          for (var _i2 = 0, _arr2 = [-1, 1]; _i2 < _arr2.length; _i2++) {
            _loop2();
          }
        };
        for (var _i = 0, _arr = [-1, 1]; _i < _arr.length; _i++) {
          _loop();
        }
        // Tile glyphs use the same coordinate space as the tap regions.
        function glyph(x, y, k, size) {
          // 64-unit artwork from docs/UI/TileReview/White. Split cutouts into solid faces.
          var r = size * 44 / 64,
            white = '#ffffff';
          var poly = function poly(pts) {
            return g.poly(pts.map(function (_ref2) {
              var a = _ref2[0],
                b = _ref2[1];
              return [x + (a - 32) * r, y + (b - 32) * r];
            }), white);
          };
          var box = function box(a, b, w, h) {
            return R(x + (a - 32) * r, y + (b - 32) * r, w * r, h * r, white);
          };
          if (k === 1) {
            box(5, 10, 54, 9);
            box(9, 22, 46, 4);
            box(9, 51, 46, 4);
            for (var _i3 = 0, _arr3 = [9, 36]; _i3 < _arr3.length; _i3++) {
              var a = _arr3[_i3];
              box(a, 26, 19, 8);
              box(a, 42, 19, 9);
            }
            box(9, 34, 11, 8);
            box(44, 34, 11, 8);
          } else if (k === 2) {
            poly(Array.from({
              length: 21
            }, function (_, i) {
              return [32 - 23 * Math.cos(i * Math.PI / 20), 36 - 26 * Math.sin(i * Math.PI / 20)];
            }));
            poly([[9, 39], [55, 39], [61, 45], [61, 48], [3, 48], [3, 45]]);
            poly([[14, 51], [42, 51], [37, 56], [19, 56]]);
          } else if (k === 3) {
            poly([[6, 49], [58, 49], [61, 56], [3, 56]]);
            poly([[12, 34], [12, 31], [44.54, 2.77], [49.36, 9.16], [31, 23], [40, 23], [51, 34]]);
            poly([[12, 34], [19, 34], [16, 39], [12, 39]]);
            poly([[31, 34], [51, 34], [51, 39], [28, 39]]);
            box(12, 39, 39, 6);
            poly([[35.8, 24.4], [54.16, 10.55], [58.98, 16.94], [40.6, 30.78]]);
          } else {
            var path = [[14, 22]];
            var curve = function curve(a, b, c, d, e, h) {
              var _path = path[path.length - 1],
                u = _path[0],
                v = _path[1];
              for (var i = 1; i <= 12; i++) {
                var t = i / 12,
                  q = 1 - t;
                path.push([Math.pow(q, 3) * u + 3 * q * q * t * a + 3 * q * t * t * c + Math.pow(t, 3) * e, Math.pow(q, 3) * v + 3 * q * q * t * b + 3 * q * t * t * d + Math.pow(t, 3) * h]);
              }
            };
            curve(14, 1, 51, 1, 51, 21);
            curve(51, 34, 37, 34, 37, 42);
            path.push([26, 42]);
            curve(26, 29, 40, 29, 40, 21);
            curve(40, 14, 25, 14, 25, 22);
            poly(path);
            poly(Array.from({
              length: 16
            }, function (_, i) {
              return [31.5 + 6 * Math.cos(i * Math.PI / 8), 53 + 6 * Math.sin(i * Math.PI / 8)];
            }));
          }
        }
        if (second) {
          var y = Y(f.base),
            v = f.base.y * 78.38;
          if (s) {
            s.put('Earth', 0, v);
            for (var i = 0; i < 6; i++) {
              var a = i * Math.PI / 3;
              s.put('Reinforced', 55.425 * Math.sin(a), v + 39.19 * Math.cos(a), 1, i * 60);
            }
            s.put('HQ', 0, v, .98, 180, .02);
          } else hex(360, y, 65 * zoom, '#ac5343');
          for (var _i4 = 0; _i4 < 6; _i4++) {
            var _a = _i4 * Math.PI / 3,
              b = _a + Math.PI / 3;
            line(360 + 64 * zoom * Math.cos(_a), y + 64 * vertical * zoom * Math.sin(_a), 360 + 64 * zoom * Math.cos(b), y + 64 * vertical * zoom * Math.sin(b), 4 * zoom, '#cf4333');
          }
          if (!(f.won || f.lost)) {
            bar(360, y - 62 * zoom, 128 * zoom, f.base.hp / f.base.max, '#ff5642');
            if (!f.locked && y - 90 * zoom > (f.frame < 36 ? 325 : 205)) {
              R(302, y - 90 * zoom - 16, 116, 32, '#682c25f5', 9);
              L(360, y - 90 * zoom, '敌方基地', 20, '#fff6ee');
            }
          }
        }
        var homes = new Set(f.tiles.filter(function (p) {
          return p.owned;
        }).map(function (p) {
          return p.q + ',' + p.r;
        }));
        var _loop4 = function _loop4() {
            var p = _step.value;
            var x = X(p),
              y = Y(p),
              a = p.q * 96,
              b = p.y * 78.38;
            if (x < -64 || x > 784) return 0; // continue
            var ring = Math.max(Math.abs(p.q), Math.abs(p.r), Math.abs(p.q + p.r));
            if (!s) hex(x, y, 63 * zoom, p.owned ? '#dcc591' : ring <= 3 ? '#bf9264' : '#788454');
            if (s && p.owned && (!p.finish || p.built)) s.put('Sand', a, b);
            if (p.seen < 0) return 0; // continue
            if (p.owned) edges.forEach(function (_ref5, i) {
              var q = _ref5[0],
                r = _ref5[1];
              if (homes.has(p.q + q + ',' + (p.r + r))) return;
              if (s) s.put('Reinforced', a + 48 * q, b + 39.19 * (r + q * .5), 1, 60 * i);else {
                var _t2 = i * Math.PI / 3,
                  _u = 32 * zoom * Math.cos(_t2),
                  _v2 = -22.62 * zoom * Math.sin(_t2),
                  _cx = x + 48 * q * zoom,
                  _cy = y + 39.19 * (r + q * .5) * zoom;
                line(_cx - _u, _cy - _v2, _cx + _u, _cy + _v2, 6, '#6c4224');
              }
            });
            if (p.built) {
              var _p$gun;
              if (p.kind === 5) return 0; // continue
              if (s) s.defense(p.kind, a, b, ((_p$gun = p.gun) == null ? void 0 : _p$gun.yaw) || 0, .014);else L(x, y, titles[p.kind], 20 * zoom, '#254048');
              if (!(f.won || f.lost) && p.kind === 2) for (var _i8 = 0; _i8 < 24; _i8++) {
                var _t3 = _i8 * Math.PI / 12;
                line(x + 13 * Math.cos(_t3), y - 29 + 13 * Math.sin(_t3), x + 13 * Math.cos(_t3 + .26), y - 29 + 13 * Math.sin(_t3 + .26), 4, _i8 * f.trainingFrames < 24 * p.training ? gold : dark);
              }
              return 0; // continue
            }

            if (f.won || f.lost || f.locked) return 0; // continue
            if (p.finish) {
              // Turn for 21 simulation frames, keeping the original 30-frame build time.
              var _t4 = Math.min(1, Math.max(0, 1 - (p.finish - n - f.remainder) / 30));
              var turn = Math.min(1, _t4 / .7);
              if (s) s.flipTile(a, b, turn, ring > 1);else {
                var theta = Math.PI * (.5 - .5 * Math.cos(Math.PI * turn));
                g.poly(edges.map(function (_, i) {
                  return [x + 64 * zoom * Math.cos(theta) * Math.cos(i * Math.PI / 3), y - 46 * zoom * Math.sin(theta) + 45 * zoom * Math.sin(i * Math.PI / 3)];
                }), turn < .5 ? '#ceae79' : '#edd39a');
              }
              if (s && p.kind !== 5 && _t4 >= .7) {
                var fall = Math.min(1, (_t4 - .7) / .28);
                var settle = fall * fall * (3 - 2 * fall);
                s.defense(p.kind, a, b, 0, .014 + .48 * (1 - settle));
              }
              return 0; // continue
            }

            var active = p === f.focus,
              can = f.stock >= prices[p.kind];
            var size = zoom * (active ? 1.07 + pulse * .05 : 1) * Math.min(1, (n - p.seen + 1) / 8 + (p.seen ? 0 : 1));
            if (active) hex(x, y, 62 * zoom, '#ffed9266');
            var showPrice = !f.teaching || active;
            if (s) {
              var scale = size / zoom;
              s.groundMark(['', 'Supply', 'Barracks', 'Turret', 'Mystery'][p.kind], a, b, 44 * scale, showPrice ? -10 * scale : 0);
              if (showPrice) s.groundMark(String(prices[p.kind]) + (can ? '' : 'Red'), a, b, 31 * scale, 18 * scale);
            } else {
              glyph(x, y - (showPrice ? 10 : 0) * size, p.kind, size);
              if (showPrice) g.label(x, y + 18 * size, String(prices[p.kind]), 19 * size, can ? '#ffffff' : '#ae321f', .5, true);
            }
            if (f.step === 6 || active) hits.push([x, y, 128 * zoom, row * zoom, function () {
              return f.buy(p);
            }, true]);
          },
          _ret;
        for (var _iterator = _createForOfIteratorHelperLoose(f.tiles), _step; !(_step = _iterator()).done;) {
          _ret = _loop4();
          if (_ret === 0) continue;
        }
        for (var _i5 = 0, _arr4 = [f.hq].concat(f.allies, f.enemies); _i5 < _arr4.length; _i5++) {
          var _a2 = _arr4[_i5];
          var hit = Math.max(0, (_a2.flash - n - f.remainder) / 5);
          var recoil = _a2.role === 'soldier' || _a2.role === 'officer' ? Math.max(0, (_a2.shot - n - f.remainder) / 5) * .04 : 0;
          var rx = _a2.x + _a2.kickX * hit - Math.sin(_a2.yaw * Math.PI / 180) * recoil;
          var ry = _a2.y + _a2.kickY * hit - Math.cos(_a2.yaw * Math.PI / 180) * recoil;
          var x = X({
              x: rx
            }),
            _y = Y({
              y: ry
            }),
            foe = _a2.role === 'zombie',
            off = _a2.role === 'officer',
            base = _a2 === f.hq,
            gun = _a2.role === 'gun';
          if (!base && !gun) {
            if (s) s.actor(rx * 110.85125, ry * 78.38, foe ? 1 : off ? 2 : 0, _a2.walking, !foe, c, _a2.yaw, _a2.shot > n, enemyArt[_a2.kind].model, enemyArt[_a2.kind].size);else hex(x, _y - 12, 16 * enemyArt[_a2.kind].size, foe ? '#ab4034' : '#315760');
          }
          if (f.won || f.lost) continue;
          if (hit > 0 && !foe) hex(x, _y - 18 * zoom, (base ? 44 : 18) * zoom, '#ff794866');
          var tail = Math.min(1, Math.max(0, (_a2.flash + 6 - n - f.remainder) / 8));
          bar(x, _y - (base ? 35 : gun ? 29 : foe ? -5 : off ? 45 : 57) * zoom, (base ? 68 : off ? 48 : enemyArt[_a2.kind].width) * zoom, _a2.hp / _a2.max, foe ? '#fc7959' : off ? gold : mint, (_a2.hp + (_a2.trail - _a2.hp) * tail) / _a2.max);
        }
        for (var _iterator2 = _createForOfIteratorHelperLoose(f.shots), _step2; !(_step2 = _iterator2()).done;) {
          var h = _step2.value;
          var _t = (n + f.remainder + 3 - h.end) / 3,
            tx = X(h.to),
            ty = Y(h.to) - 18 * zoom * enemyArt[h.to.kind].size;
          if (h.gunYaw !== undefined && s) {
            var _a5 = h.gunYaw * Math.PI / 180,
              k = .61 * s.battleScale * zoom;
            for (var _i7 = 0, _arr5 = [-.268, .268]; _i7 < _arr5.length; _i7++) {
              var offset = _arr5[_i7];
              var _x4 = X(h.from) + 45 * k * (1.85 * Math.sin(_a5) + offset * Math.cos(_a5));
              var _y4 = Y(h.from) - .014 * s.elevation * zoom + k * (s.depth * (1.85 * Math.cos(_a5) - offset * Math.sin(_a5)) - s.elevation * 1.395);
              fireLight(g, _x4, _y4, tx, ty, _t, zoom, 2);
            }
          } else {
            var dx = tx - X(h.from),
              dy = Y(h.to) - Y(h.from);
            var _k = Math.min(.65, 51 * zoom / Math.max(1, Math.hypot(dx, dy / projection)));
            fireLight(g, X(h.from) + dx * _k, Y(h.from) + dy * _k - 21 * zoom, tx, ty, _t, zoom, h.officer ? 1 : 0);
          }
        }
        for (var _iterator3 = _createForOfIteratorHelperLoose(f.effects), _step3; !(_step3 = _iterator3()).done;) {
          var e = _step3.value;
          if (s && !e.emitted) {
            s.fx.emit(e.x * 110.85125, e.y * 78.38, undefined, undefined, e.kill ? 2 : e.heavy ? 1 : 0);
            e.emitted = true;
          }
          hitLight(g, X(e), Y(e) - 18 * zoom * enemyArt[e.kind || 'normal'].size, (n + f.remainder - e.start) / (e.heavy ? 12 : e.officer ? 10 : 7), zoom, e.heavy, e.start, e.officer);
        }
        if (!(f.won || f.lost)) {
          for (var _iterator4 = _createForOfIteratorHelperLoose(f.debris), _step4; !(_step4 = _iterator4()).done;) {
            var d = _step4.value;
            var _a3 = d.body,
              _x = X(_a3),
              _y2 = Y(_a3),
              t = (24 - d.end + n) / 24;
            if (_a3.role === 'zombie') {
              if (s) s.put(enemyArt[_a3.kind].model, _a3.x * 110.85125, _a3.y * 78.38, 1.17, _a3.yaw, .225 * enemyArt[_a3.kind].size, 'Idle').setRotationFromEuler(90 * Math.min(1, 3 * t), _a3.yaw, 0);
              L(_x, _y2 - 26 - 44 * Math.sqrt(t), '+5', Math.round(zoom * (19 + 6 * Math.exp(-8 * t))), '#fff2a5');
            } else for (var _i6 = 0; _i6 < 7; _i6++) hex(_x + 39 * t * Math.sin(_i6 * 4), _y2 + 27 * t * Math.cos(_i6 * 4) - 24 * Math.sin(t * Math.PI), 7, '#564535');
          }
        }
        if (s) s.end();
        if (f.won || f.lost) {
          hits.length = 0;
          if (f.lost || !second || f.victoryTime >= .65) settlement(g, c, hits);
          return;
        }
        if (f.locked && f.briefing !== 'objective') {
          hits.length = 0;
          return;
        }
        var hud = s && ((_g$hud = g.hud) == null ? void 0 : _g$hud.draw(f, g.speed));
        g.hudVisible = !!hud;
        if (!hud) {
          R(22, 36, 676, 108, dark, 20);
          L(125, 72, second ? '02  突破包围' : '01  营地防线', 25);
          L(125, 112, second ? '摧毁敌方基地' : f.teaching ? '备战教学' : f.preparing ? '备战中' : '防守中', 19, mint);
          L(353, 73, '物资  ' + f.stock, 30, gold);
          L(353, 112 - (n % 30 < 7 ? 3 : 0), '每秒 +' + f.rate, 19, mint);
          L(590, 72, second ? '敌方  ' + Math.ceil(100 * f.base.hp / f.base.max) + '%' : '击退  ' + f.kills + ' / ' + f.total, 24);
          L(590, 112, '步枪兵  ' + f.soldiers + (second ? '' : ' / 5'), 19);
          if (!f.teaching && !second) {
            R(50, 155, 620, 6, '#283535');
            if (f.kills) R(50, 155, 620 * f.kills / f.total, 6, mint);
          }
        }
        if (!hud && f.preparing && !f.teaching) {
          var banner = '准备防守   ·   ' + f.countdown + ' 秒后敌袭';
          R(130, 194, 460, 92, dark, 20);
          L(360, 235, banner, 30, f.countdown > 3 ? mint : gold);
          R(162, 266, 396 * (450 - n) / 450, 6, gold, 2);
        }
        // Mark offscreen threats against the viewport edge, not the underlying tiles.
        if (!(f.won || f.lost)) {
          for (var _iterator5 = _createForOfIteratorHelperLoose(f.enemies), _step5; !(_step5 = _iterator5()).done;) {
            var z = _step5.value;
            var _x2 = X(z);
            if (_x2 >= 10 && _x2 <= 710) continue;
            var side = _x2 < 10 ? -1 : 1,
              px = 360 + side * 351,
              py = Y(z) - 12;
            g.poly([[px, py], [px - 14 * side, py - 9], [px - 14 * side, py + 9]], '#bf3923');
            g.poly([[px - 3 * side, py], [px - 11 * side, py - 5], [px - 11 * side, py + 5]], gold);
          }
        }
        if (f.teaching || f.briefing === 'objective') {
          hits.length = 0;
          var page = second ? 0 : f.lesson,
            p = f.focus;
          var site = page === 1 ? null : f.guide[Math.floor((page - 2) / 2)];
          var cx = site ? X(site) : page === 1 ? 353 : 360,
            cy = site ? Y(site) : page === 1 ? 87 : 628;
          var beat = (1 - Math.cos(f.lessonTime * 5)) * .5;
          var rad = second ? 126 + beat * 6 : page === 1 ? 78 : 68 + 5 * beat;
          if (hud && page === 1) {
            var margin = 5 + beat * 2;
            R(0, 0, 720, 1280, '#09141dc2');
            R(470 - margin, 28 - margin, 214 + margin * 2, 68 + margin * 2, '#ffea79', 4);
          } else {
            // Four fans around a transparent circular opening keep the 3D model visible.
            var circle = function circle(a, r) {
              return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
            };
            var corners = [[720, 1280], [0, 1280], [0, 0], [720, 0]];
            var _loop3 = function _loop3(j) {
              var arc = Array.from({
                length: 17
              }, function (_, i) {
                return circle((j + i / 16) * Math.PI / 2, rad);
              });
              var end = arc[16],
                start = arc[0],
                corner = corners[j];
              var edge = function edge(pt) {
                return Math.abs(pt[0] - cx) < 1 ? [cx, corner[1]] : [corner[0], cy];
              };
              g.poly([].concat(arc, [edge(end), corner, edge(start)]), '#09141dc2');
            };
            for (var j = 0; j < 4; j++) {
              _loop3(j);
            }
            for (var _j = 0; _j < 48; _j++) {
              var _a4 = _j * Math.PI / 24,
                _b = _a4 + Math.PI / 24;
              var _circle = circle(_a4, rad),
                _x3 = _circle[0],
                _y3 = _circle[1],
                _circle2 = circle(_b, rad),
                u = _circle2[0],
                _v = _circle2[1];
              line(_x3, _y3, u, _v, 5, '#ffe393');
            }
          }
          var messages = [['这是我们的主堡。', '守住它，每秒能获得 3 物资。'], ['物资可以用来翻开地块。', '先建一个物资点。'], ['点击左下方的物资点。', '花费 50 物资。'], ['物资点建好了！', '现在每秒能获得 5 物资。'], ['点击右下方的兵营。', '花费 60 物资，返还 20。'], ['兵营每 5 秒训练一名步枪兵。', '他们会自动攻击靠近的丧尸。'], ['点击左上方的炮台。', '花费 80 物资。'], ['炮台能同时击伤附近的丧尸。', '守住主堡，击退 50 只！']];
          var waiting = p && f.stock < prices[p.kind] && !f.building;
          var msg = second ? ['摧毁敌方基地', '步枪兵会自动前进，沿途消灭丧尸。'] : messages[page];
          var action = !p ? second ? '返回主堡 ▶' : page === 7 ? '开始防守 ▶' : '下一步 ▶' : f.building ? '建造中…' : waiting ? '等待物资' : '点击光圈内的地块';
          dialogue(g, '军官', msg[0] + '\n' + (waiting ? '还差 ' + (prices[p.kind] - f.stock) + ' 物资，正在补给…' : msg[1]), action, 244);
          if (!p) {
            hits.push([360, 1110, 672, 248, function () {
              if (second) f.confirmObjective();else if (f.lesson === page) f.nextLesson();
            }]);
          } else if (!f.building && !waiting) {
            hits.push([cx, cy, 128 * zoom, row * zoom, function () {
              return f.buy(p);
            }, true]);
            // Gloved pointer; fingertip moves towards the centre of the highlighted tile.
            var hx = cx + 12 + beat * 11,
              hy = cy + 9 + beat * 11;
            var pts = [[0, 0], [7, -3], [28, 17], [32, 10], [42, 11], [47, 16], [56, 17], [68, 32], [65, 48], [50, 63], [31, 59], [6, 42], [5, 34], [11, 30], [25, 35], [-3, 7]];
            var hand = pts.map(function (_ref3) {
              var x = _ref3[0],
                y = _ref3[1];
              return [hx + x, hy + y];
            });
            g.poly(hand, '#fffdf4');
            hand.forEach(function (_ref4, i) {
              var x = _ref4[0],
                y = _ref4[1];
              var q = hand[(i + 1) % hand.length];
              line(x, y, q[0], q[1], 3, '#333d54');
            });
            line(hx + 51, hy + 65, hx + 68, hy + 48, 11, '#eeb64a');
          }
          return;
        }
        if (hud) {
          if (f.until > n || second && f.frame < 120) {
            R(114, 1106, 492, 54, dark, 6);
            L(360, 1133, f.until > n ? f.message : '摧毁敌方基地，步枪兵自动推进', 22, gold);
          }
          return;
        }
        R(28, 1040, 664, 179, dark, 20);
        if (second) {
          L(360, 1080, '摧毁敌方基地', 26, gold);
          L(360, 1130, f.until > n ? f.message : '点击地块扩建，步枪兵自动进攻', 24);
          L(360, 1178, '每座兵营每 5 秒出兵 1 名　·　人数不限', 20, mint);
          return;
        }
        L(360, 1080, f.preparing ? '教学完成   ·   可继续扩建' : '自由建造    ·    剩余 ' + Math.ceil((2700 - n) / 30) + ' 秒', 22, gold);
        L(360, 1130, f.until > n ? f.message : !hits.length ? '暂无可买地块' : '点击已揭晓的地块，扩建防线', 25);
        L(360, 1178, '主堡耐久 ' + f.hq.hp + ' / 100     ·     击杀奖励 +5 物资', 20, mint);
      }

      // Screen-space light layered over the 3D actors. All distances use design pixels.
      function fireLight(g, x, y, tx, ty, t, z, kind) {
        var dx = tx - x,
          dy = ty - y,
          d = Math.hypot(dx, dy) || 1;
        var ux = dx / d,
          uy = dy / d,
          heavy = kind === 2;
        var size = z * [1.15, 1.4, 1.55][kind],
          p = Math.min(1, .12 + t * .88);
        var trail = function trail(a, b, w, color) {
          return g.line(x + dx * a, y + dy * a, x + dx * b, y + dy * b, size * w, color);
        };
        var tail = Math.max(0, p - Math.min(.66, 57 * size / d));
        if (kind === 1) {
          var start = Math.max(0, p - 88 * size / d);
          trail(start, p, 11, '#4189ff55');
          trail(start, p, 5, '#62edff');
          trail((start + p) * .5, p, 2.6, '#ffffff');
          var _r = size * Math.pow(1 - t, 2);
          for (var i = 0; i < 6; i++) {
            var a = i * Math.PI / 3 + .22;
            g.line(x, y, x + Math.cos(a) * 14 * _r, y + Math.sin(a) * 14 * _r, 3 * _r, '#98faff');
          }
          g.line(x, y, x + ux * 17 * _r, y + uy * 17 * _r, 9 * _r, '#f1ffff');
          return;
        }
        trail(tail, p, heavy ? 11 : 7, '#ff7b214c');
        trail(tail, p, 3.6, '#ffb139');
        trail((tail + p) * .5, p, 2.3, '#fffee3');
        var hot = (1 - t) * (1 - t);
        if (hot < .02) return;
        var r = size * (.4 + .6 * hot);
        for (var _iterator6 = _createForOfIteratorHelperLoose([[21, '#ff642738'], [13, '#ffb82d88'], [7, '#fff8c4']]), _step6; !(_step6 = _iterator6()).done;) {
          var _step6$value = _step6.value,
            w = _step6$value[0],
            c = _step6$value[1];
          g.line(x, y, x + ux * r * 11, y + uy * r * 11, w * r, c);
        }
        for (var _i9 = 0, _arr6 = [-1, 1]; _i9 < _arr6.length; _i9++) {
          var sign = _arr6[_i9];
          g.poly([[x, y], [x + ux * 7 * r, y + uy * 7 * r], [x + (ux * 13 - uy * sign * 12) * r, y + (uy * 13 + ux * sign * 12) * r]], '#ffdf76');
        }
        g.line(x, y, x + ux * r * 19, y + uy * r * 19, 3.5 * r, '#ffffff');
      }
      function hitLight(g, x, y, t, z, heavy, seed, officer) {
        if (officer === void 0) {
          officer = false;
        }
        if (t < 0 || t >= 1) return;
        var radius = (heavy ? 49 : 23) * z,
          fade = 1 - t;
        var disk = function disk(cx, cy, r, color) {
          return g.poly(Array.from({
            length: 12
          }, function (_, i) {
            return [cx + r * Math.cos(i * Math.PI / 6), cy + r * Math.sin(i * Math.PI / 6)];
          }), color);
        };
        if (officer) {
          var r = z * (9 + 30 * Math.sqrt(t));
          disk(x, y, r, '#c243ff40');
          for (var i = 0; i < 12; i++) {
            var a = i * Math.PI / 6,
              b = a + Math.PI / 6;
            g.line(x + r * Math.cos(a), y + r * Math.sin(a), x + r * Math.cos(b), y + r * Math.sin(b), 4 * z * fade, '#ff84ef');
            if (i % 2 === 0) g.line(x + r * Math.cos(a), y + r * Math.sin(a), x + r * (1 + fade) * Math.cos(a), y + r * (1 + fade) * Math.sin(a), 3 * z * fade, '#fff2ff');
          }
          disk(x, y, 27 * z * fade, '#fb7fea');
          disk(x, y, 18 * z * fade, '#ffffff');
          return;
        }
        var angle = seed * 1.73;
        if (heavy) {
          for (var _i10 = 0; _i10 < 5; _i10++) {
            var _a6 = angle + _i10 * 2.4;
            disk(x + Math.cos(_a6) * radius * t * .7, y + Math.sin(_a6) * radius * t * .5 - radius * t * .64, radius * (.23 + t * .34) * Math.sin(t * Math.PI), '#43322d42');
          }
        }
        var flash = radius * fade * (.7 + .45 * Math.sin(t * Math.PI * 2));
        disk(x, y, flash * 1.55, '#fa4d1e40');
        disk(x, y, flash, '#ff8a20a8');
        disk(x, y, flash * .68, '#ffdf6c');
        disk(x, y, flash * .43, '#fffef4');
        for (var _i11 = 0; _i11 < (heavy ? 12 : 7); _i11++) {
          var _a7 = angle + _i11 * 2.4,
            dx = Math.cos(_a7),
            dy = Math.sin(_a7);
          var _r2 = radius * (.68 + (1 - fade * fade) * (1 + _i11 % 4 * .27)),
            k = _r2 - radius * .48 * fade;
          var v = y + radius * t * t * .55;
          g.line(x + k * dx, v + k * dy, x + _r2 * dx, v + _r2 * dy, z * (1 + 3 * fade), _i11 % 2 ? '#ffac39' : '#fff3ac');
        }
      }
      function settlement(g, c, hits) {
        var second = c.fight === 2,
          f = second ? c.assault : c.level,
          win = f.won;
        var t = f.victoryTime - (second && win ? .65 : 0);
        var clamp = function clamp(u) {
          return Math.max(0, Math.min(1, u));
        };
        g.rect(0, 0, 720, 1280, '#071827' + Math.round(185 * clamp(t / .26)).toString(16).padStart(2, '0'));
        var a = clamp(t / .38) - 1,
          dy = 74 + Math.round(105 * (-2.5 * Math.pow(a, 3) - 1.5 * a * a));
        var R = function R(x, y, w, h, k, r) {
          if (r === void 0) {
            r = 0;
          }
          return g.rect(x, y + dy, w, h, k, r);
        };
        var L = function L(x, y, str, size, k) {
          return g.label(x, y + dy, str, size, k, .5, true);
        };
        var cream = '#fff0cf',
          ink = '#603c23',
          white = '#fffdf1';
        var bright = win ? '#ffce32' : '#809cb8',
          edge = win ? '#cb7916' : '#405771',
          light = win ? '#fff187' : '#bdd5ea';
        function brick(x, y, w, h, face, side, shine) {
          R(x, y + 9, w, h, side, 6);
          R(x, y, w, h, face, 6);
          R(x + 4, y, w - 8, 3, shine, 1);
        }
        if (win) for (var i = 0; i < 42; i++) {
          var u = clamp((t - .14 - i % 6 * .04) / 1.65),
            b = i * 2.4,
            r = (180 + i % 7 * 38) * (1 - Math.pow(1 - u, 3));
          if (!u || u === 1) continue;
          var x = 360 + r * Math.cos(b),
            y = 506 + r * Math.sin(b) + u * u * 580;
          g.line(x, y, x + 11 * Math.cos(b + u * 16), y + 13 * Math.sin(b + u * 13), 6, ['#ffcf54', '#fff2bd', '#60dbb8'][i % 3]);
        }
        var panelWidth = 596,
          left = 360 - panelWidth / 2;
        brick(left, 490, panelWidth, 263, cream, '#bf9360', white);
        for (var _i12 = 0, _arr7 = [104, 584]; _i12 < _arr7.length; _i12++) {
          var _x5 = _arr7[_i12];
          R(_x5, 477, 32, 14, edge, 2);
          R(_x5 + 4, 477, 23, 14, bright);
        }
        brick(left, 486, panelWidth, 128, bright, edge, light);
        for (var _i13 = 0, _arr8 = [123, 594]; _i13 < _arr8.length; _i13++) {
          var _x6 = _arr8[_i13];
          R(_x6, 489, 2, 125, edge);
          R(_x6 + 2, 489, 2, 125, light);
        }
        g.resultArt == null || g.resultArt(win, 486 + dy);
        for (var _i14 = 0, _arr9 = [[63, 584], [598, 514]]; _i14 < _arr9.length; _i14++) {
          var _arr9$_i = _arr9[_i14],
            _x7 = _arr9$_i[0],
            _y5 = _arr9$_i[1];
          R(_x7, _y5, 59, 2, edge + 'aa');
          R(_x7, _y5 + 2, 59, 2, light);
        }
        R(left + 1, 685, panelWidth - 2, 2, '#e8c593');
        R(left + 1, 687, panelWidth - 2, 2, white);
        for (var _i15 = 0, _arr10 = [163, 554]; _i15 < _arr10.length; _i15++) {
          var _x8 = _arr10[_i15];
          R(_x8, 688, 2, 65, '#e8c593');
          R(_x8 + 2, 688, 2, 65, white);
        }
        L(360, 556, (second ? '进攻' : '防守') + (win ? '胜利' : '失败'), 60, win ? ink : white);
        L(360, 660, win ? second ? '敌方据点已摧毁' : f.reinforcements ? '援军抵达，营地守住了！' : '营地守住了！' : '主堡已被攻破', 30, ink);
        L(360, 712, '击退 ' + f.kills + '  ·  用时 ' + Math.floor(f.frame / 30) + ' 秒', 23, '#89623d');
        if (t < .48) return;
        function button(x, w, title, face, side, shine, fn) {
          brick(x - w / 2, 810, w, 82, face, side, shine);
          for (var _i16 = 0, _arr11 = [x - w / 2 + 36, x + w / 2 - 40]; _i16 < _arr11.length; _i16++) {
            var seam = _arr11[_i16];
            R(seam, 813, 2, 79, side + 'a0');
            R(seam + 2, 813, 2, 79, shine + 'a0');
            R(seam, 892, 2, 8, '#00000025');
          }
          for (var _i17 = 0, _arr12 = [[x - w / 2 + 1, 871], [x + w / 2 - 36, 831]]; _i17 < _arr12.length; _i17++) {
            var _arr12$_i = _arr12[_i17],
              end = _arr12$_i[0],
              sy = _arr12$_i[1];
            R(end, sy, 35, 2, side + 'a0');
            R(end, sy + 2, 35, 2, shine + 'a0');
          }
          L(x, 851, title, 30, white);
          hits.push([x, 851 + dy, w, 91, fn]);
        }
        if (win) button(360, 316, '继续', '#008fcc', '#006398', '#73d8ff', function () {
          return c.advance();
        });else {
          var reset = function reset() {
            c.fight = 0;
            c.enter(second ? 16 : 3);
          };
          button(216, 258, '返回营地', '#6282a1', '#384e69', '#bcdbef', reset);
          button(504, 258, '重新挑战', '#ee5036', '#ad3022', '#ffac81', function () {
            reset();
            c.advance();
          });
        }
      }
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/main", ['./BattleHUD.ts', './Board.ts', './BrickFX.ts', './Camp.ts', './Campaign.ts', './First.ts', './FirstView.ts', './Poses.ts', './Stage.ts'], function () {
  return {
    setters: [null, null, null, null, null, null, null, null, null],
    execute: function () {}
  };
});

System.register("chunks:///_virtual/Poses.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "4bed3985sZGypRmUvRTBii/", "Poses", undefined);
      // Generated from the original FBX actions by work/patrol_poses.py at 24 fps.
      var poses = exports('poses', {
        "Rifleman": {
          "Aim": {
            "Pelvis": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0]],
            "Torso": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0012634, 0.0], [0.0005873, 0.0, 0.0, 0.9999999, 0.0, 0.0012634, 0.0], [0.0011647, 0.0, 0.0, 0.9999993, 0.0, 0.0012634, 0.0], [0.0017221, 0.0, 0.0, 0.9999986, 0.0, 0.0012634, 0.0], [0.00225, 0.0, 0.0, 0.9999975, 0.0, 0.0012634, 0.0], [0.0027394, 0.0, 0.0, 0.9999962, 0.0, 0.0012634, 0.0], [0.0031819, 0.0, 0.0, 0.999995, 0.0, 0.0012634, 0.0], [0.0035701, 0.0, 0.0, 0.9999937, 0.0, 0.0012634, 0.0], [0.0038971, 0.0, 0.0, 0.9999924, 0.0, 0.0012634, 0.0], [0.0041574, 0.0, 0.0, 0.9999914, 0.0, 0.0012634, 0.0], [0.0043466, 0.0, 0.0, 0.9999906, 0.0, 0.0012634, 0.0], [0.0044615, 0.0, 0.0, 0.99999, 0.0, 0.0012634, 0.0], [0.0045, 0.0, 0.0, 0.9999899, 0.0, 0.0012634, 0.0], [0.0044615, 0.0, 0.0, 0.99999, 0.0, 0.0012634, 0.0], [0.0043466, 0.0, 0.0, 0.9999906, 0.0, 0.0012634, 0.0], [0.0041574, 0.0, 0.0, 0.9999914, 0.0, 0.0012634, 0.0], [0.0038971, 0.0, 0.0, 0.9999924, 0.0, 0.0012634, 0.0], [0.0035701, 0.0, 0.0, 0.9999937, 0.0, 0.0012634, 0.0], [0.0031819, 0.0, 0.0, 0.999995, 0.0, 0.0012634, 0.0], [0.0027394, 0.0, 0.0, 0.9999962, 0.0, 0.0012634, 0.0], [0.00225, 0.0, 0.0, 0.9999975, 0.0, 0.0012634, 0.0], [0.0017221, 0.0, 0.0, 0.9999986, 0.0, 0.0012634, 0.0], [0.0011647, 0.0, 0.0, 0.9999993, 0.0, 0.0012634, 0.0], [0.0005873, 0.0, 0.0, 0.9999999, 0.0, 0.0012634, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0012634, 0.0], [-0.0005873, 0.0, 0.0, 0.9999999, 0.0, 0.0012634, 0.0], [-0.0011647, 0.0, 0.0, 0.9999993, 0.0, 0.0012634, 0.0], [-0.0017221, 0.0, 0.0, 0.9999986, 0.0, 0.0012634, 0.0], [-0.00225, 0.0, 0.0, 0.9999975, 0.0, 0.0012634, 0.0], [-0.0027394, 0.0, 0.0, 0.9999962, 0.0, 0.0012634, 0.0], [-0.0031819, 0.0, 0.0, 0.999995, 0.0, 0.0012634, 0.0], [-0.0035701, 0.0, 0.0, 0.9999937, 0.0, 0.0012634, 0.0], [-0.0038971, 0.0, 0.0, 0.9999924, 0.0, 0.0012634, 0.0], [-0.0041574, 0.0, 0.0, 0.9999914, 0.0, 0.0012634, 0.0], [-0.0043466, 0.0, 0.0, 0.9999906, 0.0, 0.0012634, 0.0], [-0.0044615, 0.0, 0.0, 0.99999, 0.0, 0.0012634, 0.0], [-0.0045, 0.0, 0.0, 0.9999899, 0.0, 0.0012634, 0.0], [-0.0044615, 0.0, 0.0, 0.99999, 0.0, 0.0012634, 0.0], [-0.0043466, 0.0, 0.0, 0.9999906, 0.0, 0.0012634, 0.0], [-0.0041574, 0.0, 0.0, 0.9999914, 0.0, 0.0012634, 0.0], [-0.0038971, 0.0, 0.0, 0.9999924, 0.0, 0.0012634, 0.0], [-0.0035701, 0.0, 0.0, 0.9999937, 0.0, 0.0012634, 0.0], [-0.0031819, 0.0, 0.0, 0.999995, 0.0, 0.0012634, 0.0], [-0.0027394, 0.0, 0.0, 0.9999962, 0.0, 0.0012634, 0.0], [-0.00225, 0.0, 0.0, 0.9999975, 0.0, 0.0012634, 0.0], [-0.0017221, 0.0, 0.0, 0.9999986, 0.0, 0.0012634, 0.0], [-0.0011647, 0.0, 0.0, 0.9999993, 0.0, 0.0012634, 0.0], [-0.0005873, 0.0, 0.0, 0.9999999, 0.0, 0.0012634, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0012634, 0.0]],
            "Head": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [-0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [-0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [-0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [-0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0]],
            "Arm.L": [[0.6033476, 0.2810236, 0.5449996, 0.5098756, 0.0023272, 0.004189, -0.0], [0.6033474, 0.2810237, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033476, 0.2810236, 0.5449996, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449998, 0.5098754, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449997, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449997, 0.5098754, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.0041891, -0.0], [0.6033474, 0.2810237, 0.5449997, 0.5098754, 0.0023272, 0.004189, -0.0], [0.6033474, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449998, 0.5098754, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449998, 0.5098754, 0.0023272, 0.004189, -0.0], [0.6033474, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033474, 0.2810237, 0.5449997, 0.5098754, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.0041891, -0.0], [0.6033475, 0.2810237, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449997, 0.5098754, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449997, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449998, 0.5098754, 0.0023272, 0.004189, -0.0], [0.6033476, 0.2810236, 0.5449996, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033474, 0.2810237, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033476, 0.2810236, 0.5449996, 0.5098756, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033474, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810238, 0.5449997, 0.5098754, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810238, 0.5449997, 0.5098754, 0.0023272, 0.004189, -0.0], [0.6033474, 0.2810236, 0.5449997, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449997, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449996, 0.5098755, 0.0023272, 0.0041891, -0.0], [0.6033475, 0.2810237, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033474, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449998, 0.5098754, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033474, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449996, 0.5098755, 0.0023272, 0.0041891, -0.0], [0.6033475, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449997, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033474, 0.2810236, 0.5449997, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810238, 0.5449997, 0.5098754, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810238, 0.5449997, 0.5098754, 0.0023272, 0.004189, -0.0], [0.6033474, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033476, 0.2810236, 0.5449996, 0.5098756, 0.0023272, 0.004189, -0.0]],
            "Hand.L": [[-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869156, -0.7770504, 0.5707076, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869156, -0.7770503, 0.5707077, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770503, 0.5707077, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770503, 0.5707077, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707077, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869154, -0.7770505, 0.5707076, 0.1885419, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707077, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770503, 0.5707077, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770503, 0.5707077, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869156, -0.7770503, 0.5707077, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869156, -0.7770504, 0.5707076, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869156, -0.7770504, 0.5707076, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770503, 0.5707078, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707077, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770503, 0.5707077, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770503, 0.5707077, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869154, -0.7770505, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869154, -0.7770505, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770505, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770505, 0.5707076, 0.1885419, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770505, 0.5707076, 0.1885419, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770505, 0.5707076, 0.1885419, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770505, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869154, -0.7770505, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869154, -0.7770505, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770503, 0.5707077, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770503, 0.5707077, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707077, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770503, 0.5707078, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869156, -0.7770504, 0.5707076, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302]],
            "Arm.R": [[0.5924378, -0.4506097, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924379, -0.4506095, -0.5240133, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240133, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240133, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240133, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506097, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240134, 0.413979, -0.0023272, 0.0041891, 0.0], [0.5924377, -0.4506096, -0.5240134, 0.4139791, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506095, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506097, -0.5240133, 0.4139791, -0.0023272, 0.004189, 0.0], [0.5924379, -0.4506095, -0.5240133, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506097, -0.5240133, 0.4139791, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506095, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506096, -0.5240134, 0.4139791, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240134, 0.413979, -0.0023272, 0.0041891, 0.0], [0.5924377, -0.4506097, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506097, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240133, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240133, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240133, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924379, -0.4506095, -0.5240133, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506097, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506095, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506095, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506095, -0.5240133, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506095, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506098, -0.5240134, 0.4139791, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506097, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240135, 0.413979, -0.0023272, 0.0041891, 0.0], [0.5924378, -0.4506095, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506095, -0.5240133, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924379, -0.4506095, -0.5240133, 0.413979, -0.0023272, 0.004189, 0.0], [0.592438, -0.4506095, -0.5240132, 0.4139789, -0.0023272, 0.004189, 0.0], [0.5924379, -0.4506095, -0.5240133, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506095, -0.5240133, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506095, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240135, 0.413979, -0.0023272, 0.0041891, 0.0], [0.5924377, -0.4506097, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506097, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506098, -0.5240134, 0.4139791, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506095, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506095, -0.5240133, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506095, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506095, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506097, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0]],
            "Hand.R": [[-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170502, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170502, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170502, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170502, -2.12e-05, 0.0027245, 0.0002397], [-0.0887331, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598344, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.0887331, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170502, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170502, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170502, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170502, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170502, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138867, -0.6598345, 0.2170502, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138867, -0.6598345, 0.2170502, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170502, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397]],
            "Rifle_Carry": [[0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [-0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [-0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [-0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [-0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [-0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [-0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [-0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [-0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [-0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [-0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819]],
            "Leg.L": [[1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0]],
            "Leg.R": [[1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0]]
          },
          "Fire": {
            "Pelvis": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0]],
            "Torso": [[-6.18e-05, 0.0, 0.0, 1.0, 0.0, 0.0012634, 0.0], [-0.0009502, 0.0, 0.0, 0.9999995, 0.0, 0.0012634, 0.0], [-0.0066969, 0.0, 0.0, 0.9999776, 0.0, 0.0012634, 0.0], [-0.0215789, 0.0, 0.0, 0.9997672, 0.0, 0.0012634, 0.0], [-0.0316528, 0.0, 0.0, 0.999499, 0.0, 0.0012634, 0.0], [-0.020498, 0.0, 0.0, 0.99979, 0.0, 0.0012634, 0.0], [-0.0039611, 0.0, 0.0, 0.9999921, 0.0, 0.0012634, 0.0], [0.0036721, 0.0, 0.0, 0.9999933, 0.0, 0.0012634, 0.0], [0.0054382, 0.0, 0.0, 0.9999852, 0.0, 0.0012634, 0.0], [0.0046216, 0.0, 0.0, 0.9999893, 0.0, 0.0012634, 0.0], [0.0027465, 0.0, 0.0, 0.9999962, 0.0, 0.0012634, 0.0], [0.0011529, 0.0, 0.0, 0.9999993, 0.0, 0.0012634, 0.0], [0.000342, 0.0, 0.0, 0.9999999, 0.0, 0.0012634, 0.0], [7.16e-05, 0.0, 0.0, 1.0, 0.0, 0.0012634, 0.0], [1.06e-05, 0.0, 0.0, 1.0, 0.0, 0.0012634, 0.0], [1.1e-06, 0.0, 0.0, 1.0, 0.0, 0.0012634, 0.0], [1e-07, 0.0, 0.0, 1.0, 0.0, 0.0012634, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0012634, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0012634, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0012634, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0012634, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0012634, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0012634, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0012634, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0012634, 0.0]],
            "Head": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [-0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0]],
            "Arm.L": [[0.6033475, 0.2810237, 0.5449997, 0.5098754, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449998, 0.5098754, 0.0023272, 0.0041891, -0.0], [0.6033475, 0.2810237, 0.5449997, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449997, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033474, 0.2810237, 0.5449997, 0.5098755, 0.0023272, 0.0041891, -0.0], [0.6033474, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449997, 0.5098754, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449998, 0.5098754, 0.0023272, 0.004189, -0.0], [0.6033474, 0.2810237, 0.5449997, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033474, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449997, 0.5098754, 0.0023272, 0.004189, -0.0], [0.6033477, 0.2810236, 0.5449996, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033477, 0.2810236, 0.5449996, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449997, 0.5098754, 0.0023272, 0.004189, -0.0], [0.6033477, 0.2810237, 0.5449996, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033476, 0.2810236, 0.5449996, 0.5098756, 0.0023272, 0.004189, -0.0], [0.6033476, 0.2810236, 0.5449996, 0.5098756, 0.0023272, 0.004189, -0.0], [0.6033476, 0.2810236, 0.5449996, 0.5098756, 0.0023272, 0.004189, -0.0], [0.6033476, 0.2810236, 0.5449996, 0.5098756, 0.0023272, 0.004189, -0.0], [0.6033476, 0.2810236, 0.5449996, 0.5098756, 0.0023272, 0.004189, -0.0], [0.6033476, 0.2810236, 0.5449996, 0.5098756, 0.0023272, 0.004189, -0.0], [0.6033476, 0.2810236, 0.5449996, 0.5098756, 0.0023272, 0.004189, -0.0], [0.6033476, 0.2810236, 0.5449996, 0.5098756, 0.0023272, 0.004189, -0.0]],
            "Hand.L": [[-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869156, -0.7770504, 0.5707076, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869156, -0.7770504, 0.5707076, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869156, -0.7770504, 0.5707076, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.1885419, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302]],
            "Arm.R": [[0.5924378, -0.4506095, -0.5240133, 0.4139791, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240134, 0.4139791, -0.0023272, 0.0041891, 0.0], [0.592438, -0.4506095, -0.5240132, 0.4139789, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506095, -0.5240133, 0.4139791, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506095, -0.5240134, 0.4139789, -0.0023272, 0.0041891, 0.0], [0.592438, -0.4506095, -0.5240133, 0.4139789, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506095, -0.5240133, 0.413979, -0.0023272, 0.004189, 0.0], [0.592438, -0.4506095, -0.5240132, 0.4139789, -0.0023272, 0.004189, 0.0], [0.592438, -0.4506095, -0.5240132, 0.4139788, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506095, -0.5240133, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240134, 0.4139791, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506096, -0.5240133, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506095, -0.5240133, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924379, -0.4506095, -0.5240133, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506096, -0.5240134, 0.4139791, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506095, -0.5240133, 0.413979, -0.0023272, 0.004189, 0.0], [0.592438, -0.4506095, -0.5240133, 0.4139789, -0.0023272, 0.004189, 0.0], [0.592438, -0.4506095, -0.5240133, 0.4139789, -0.0023272, 0.004189, 0.0], [0.592438, -0.4506095, -0.5240133, 0.4139789, -0.0023272, 0.004189, 0.0], [0.592438, -0.4506095, -0.5240133, 0.4139789, -0.0023272, 0.004189, 0.0], [0.592438, -0.4506095, -0.5240133, 0.4139789, -0.0023272, 0.004189, 0.0], [0.592438, -0.4506095, -0.5240133, 0.4139789, -0.0023272, 0.004189, 0.0], [0.592438, -0.4506095, -0.5240133, 0.4139789, -0.0023272, 0.004189, 0.0], [0.592438, -0.4506095, -0.5240133, 0.4139789, -0.0023272, 0.004189, 0.0]],
            "Hand.R": [[-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598344, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170502, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170504, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138867, -0.6598345, 0.2170502, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138867, -0.6598345, 0.2170502, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397]],
            "Rifle_Carry": [[0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [-0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [-0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [-0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819]],
            "Leg.L": [[1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0]],
            "Leg.R": [[1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [1.0, -0.0, 1e-07, 2e-07, -0.0016402, -0.0001077, 0.0]]
          },
          "Run": {
            "Pelvis": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0]],
            "Torso": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0012634, -0.0], [0.0015391, 0.0, 0.0, 0.9999988, 0.0, 0.0012634, 0.0], [0.0028925, 0.0, 0.0, 0.9999958, 0.0, 0.0012634, -0.0], [0.0038971, 0.0, 0.0, 0.9999924, 0.0, 0.0012634, -0.0], [0.0044316, 0.0, 0.0, 0.9999902, 0.0, 0.0012634, 0.0], [0.0044316, 0.0, 0.0, 0.9999902, 0.0, 0.0012634, -0.0], [0.0038971, 0.0, 0.0, 0.9999924, 0.0, 0.0012634, -0.0], [0.0028925, 0.0, 0.0, 0.9999958, 0.0, 0.0012634, 0.0], [0.0015391, 0.0, 0.0, 0.9999988, 0.0, 0.0012634, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0012634, 0.0], [-0.0015391, 0.0, 0.0, 0.9999988, 0.0, 0.0012634, 0.0], [-0.0028925, 0.0, 0.0, 0.9999958, 0.0, 0.0012634, -0.0], [-0.0038971, 0.0, 0.0, 0.9999924, 0.0, 0.0012634, -0.0], [-0.0044316, 0.0, 0.0, 0.9999902, 0.0, 0.0012634, 0.0], [-0.0044316, 0.0, 0.0, 0.9999902, 0.0, 0.0012634, -0.0], [-0.0038971, 0.0, 0.0, 0.9999924, 0.0, 0.0012634, -0.0], [-0.0028925, 0.0, 0.0, 0.9999958, 0.0, 0.0012634, -0.0], [-0.0015391, 0.0, 0.0, 0.9999988, 0.0, 0.0012634, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0012634, -0.0]],
            "Head": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0050091, 0.0]],
            "Arm.L": [[0.6033476, 0.2810236, 0.5449996, 0.5098756, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810238, 0.5449997, 0.5098754, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810238, 0.5449997, 0.5098754, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033476, 0.2810236, 0.5449996, 0.5098756, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449996, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449997, 0.5098754, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810237, 0.5449997, 0.5098754, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449996, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033475, 0.2810236, 0.5449998, 0.5098755, 0.0023272, 0.004189, -0.0], [0.6033476, 0.2810236, 0.5449996, 0.5098756, 0.0023272, 0.004189, -0.0]],
            "Hand.L": [[-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869156, -0.7770504, 0.5707076, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869154, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770503, 0.5707077, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770503, 0.5707077, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869154, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869156, -0.7770504, 0.5707076, 0.1885421, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707077, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707077, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707077, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707077, 0.188542, -0.0003412, 0.0038442, 0.0002302], [-0.1869155, -0.7770504, 0.5707076, 0.188542, -0.0003412, 0.0038442, 0.0002302]],
            "Arm.R": [[0.592438, -0.4506095, -0.5240133, 0.4139789, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506095, -0.5240133, 0.4139791, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506096, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506096, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240134, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506095, -0.5240133, 0.4139791, -0.0023272, 0.004189, 0.0], [0.592438, -0.4506095, -0.5240133, 0.4139789, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506096, -0.5240134, 0.4139789, -0.0023272, 0.004189, 0.0], [0.592438, -0.4506095, -0.5240132, 0.4139789, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240135, 0.413979, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240134, 0.4139791, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240134, 0.4139791, -0.0023272, 0.004189, 0.0], [0.5924377, -0.4506097, -0.5240135, 0.413979, -0.0023272, 0.004189, 0.0], [0.592438, -0.4506095, -0.5240132, 0.4139789, -0.0023272, 0.004189, 0.0], [0.5924378, -0.4506096, -0.5240134, 0.4139789, -0.0023272, 0.004189, 0.0], [0.592438, -0.4506095, -0.5240133, 0.4139789, -0.0023272, 0.004189, 0.0]],
            "Hand.R": [[-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170502, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138867, -0.6598345, 0.2170502, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138867, -0.6598345, 0.2170502, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170502, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.0887329, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598346, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.0887329, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397], [-0.088733, 0.7138866, -0.6598345, 0.2170503, -2.12e-05, 0.0027245, 0.0002397]],
            "Rifle_Carry": [[0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [-0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [-0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [-0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, -0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [-0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819], [0.0, -0.7071066, 0.0, 0.7071069, -0.00046, 0.0041889, 0.00819]],
            "Leg.L": [[0.9568021, -0.0, 1e-07, 0.2907398, 0.0016402, -0.0001077, -0.0], [0.961823, -0.0, 1e-07, 0.2736725, 0.0016402, -0.0001077, 0.0], [0.9745743, -0.0, 1e-07, 0.2240647, 0.0016402, -0.0001077, 0.0], [0.9891416, -0.0, 1e-07, 0.1469657, 0.0016402, -0.0001077, 0.0], [0.9986882, -0.0, 1e-07, 0.0512038, 0.0016402, -0.0001077, 0.0], [-0.9986882, -0.0, -1e-07, 0.0512039, 0.0016402, -0.0001077, 0.0], [-0.9891416, -0.0, -1e-07, 0.1469659, 0.0016402, -0.0001077, 0.0], [-0.9745743, -0.0, -1e-07, 0.2240648, 0.0016402, -0.0001077, 0.0], [-0.9618229, -0.0, -1e-07, 0.2736726, 0.0016402, -0.0001077, -0.0], [-0.9568021, -0.0, -1e-07, 0.2907398, 0.0016402, -0.0001077, 0.0], [-0.9618229, -0.0, -1e-07, 0.2736726, 0.0016402, -7.96e-05, 0.0], [-0.9745743, -0.0, -1e-07, 0.2240648, 0.0016402, -8.5e-06, 0.0], [-0.9891416, -0.0, -1e-07, 0.1469659, 0.0016402, 7.23e-05, 0.0], [-0.9986882, -0.0, -1e-07, 0.0512039, 0.0016402, 0.0001251, 0.0], [0.9986882, -0.0, 1e-07, 0.0512038, 0.0016402, 0.0001251, -0.0], [0.9891416, -0.0, 1e-07, 0.1469657, 0.0016402, 7.23e-05, 0.0], [0.9745743, -0.0, 1e-07, 0.2240647, 0.0016402, -8.5e-06, -0.0], [0.961823, -0.0, 1e-07, 0.2736725, 0.0016402, -7.96e-05, 0.0], [0.9568021, -0.0, 1e-07, 0.2907398, 0.0016402, -0.0001077, -0.0]],
            "Leg.R": [[-0.9568021, -0.0, -1e-07, 0.2907398, -0.0016402, -0.0001077, -0.0], [-0.9618229, -0.0, -1e-07, 0.2736726, -0.0016402, -7.96e-05, 0.0], [-0.9745743, -0.0, -1e-07, 0.2240648, -0.0016402, -8.5e-06, -0.0], [-0.9891416, -0.0, -1e-07, 0.1469659, -0.0016402, 7.23e-05, 0.0], [-0.9986882, -0.0, -1e-07, 0.0512039, -0.0016402, 0.0001251, 0.0], [0.9986882, -0.0, 1e-07, 0.0512038, -0.0016402, 0.0001251, -0.0], [0.9891416, -0.0, 1e-07, 0.1469657, -0.0016402, 7.23e-05, 0.0], [0.9745743, -0.0, 1e-07, 0.2240647, -0.0016402, -8.5e-06, -0.0], [0.961823, -0.0, 1e-07, 0.2736725, -0.0016402, -7.96e-05, 0.0], [0.9568021, -0.0, 1e-07, 0.2907398, -0.0016402, -0.0001077, 0.0], [0.961823, -0.0, 1e-07, 0.2736725, -0.0016402, -0.0001077, 0.0], [0.9745743, -0.0, 1e-07, 0.2240647, -0.0016402, -0.0001077, 0.0], [0.9891416, -0.0, 1e-07, 0.1469657, -0.0016402, -0.0001077, 0.0], [0.9986882, -0.0, 1e-07, 0.0512038, -0.0016402, -0.0001077, 0.0], [-0.9986882, -0.0, -1e-07, 0.0512039, -0.0016402, -0.0001077, 0.0], [-0.9891416, -0.0, -1e-07, 0.1469659, -0.0016402, -0.0001077, 0.0], [-0.9745743, -0.0, -1e-07, 0.2240648, -0.0016402, -0.0001077, -0.0], [-0.9618229, -0.0, -1e-07, 0.2736726, -0.0016402, -0.0001077, 0.0], [-0.9568021, -0.0, -1e-07, 0.2907398, -0.0016402, -0.0001077, -0.0]]
          }
        },
        "Infantry_Story": {
          "Celebrate": {
            "Pelvis": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0]],
            "Torso": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0012634, -0.0], [-0.0098061, 0.0098061, -0.0052693, 0.99989, 0.0, 0.0012634, -0.0], [-0.0193298, 0.0193298, -0.0101537, 0.9995747, 0.0, 0.0012634, 0.0], [-0.0281851, 0.0281852, -0.0144944, 0.9991001, 0.0, 0.0012634, 0.0], [-0.0360061, 0.0360061, -0.0181707, 0.9985374, 0.0, 0.0012634, -0.0], [-0.0424642, 0.0424642, -0.021097, 0.9979722, 0.0, 0.0012634, -0.0], [-0.0472852, 0.0472852, -0.0232181, 0.9974914, 0.0, 0.0012634, -0.0], [-0.0502633, 0.0502633, -0.0245015, 0.9971694, 0.0, 0.0012634, 0.0], [-0.0512704, 0.0512704, -0.0249309, 0.9970562, 0.0, 0.0012634, 0.0], [-0.0502633, 0.0502633, -0.0245015, 0.9971694, 0.0, 0.0012634, 0.0], [-0.0472852, 0.0472852, -0.0232181, 0.9974914, 0.0, 0.0012634, -0.0], [-0.0424642, 0.0424642, -0.021097, 0.9979722, 0.0, 0.0012634, -0.0], [-0.0360061, 0.0360061, -0.0181707, 0.9985374, 0.0, 0.0012634, -0.0], [-0.0281851, 0.0281852, -0.0144944, 0.9991001, 0.0, 0.0012634, -0.0], [-0.0193298, 0.0193298, -0.0101537, 0.9995747, 0.0, 0.0012634, -0.0], [-0.0098061, 0.0098061, -0.0052693, 0.99989, 0.0, 0.0012634, 0.0], [0.0, 0.0, -0.0, 1.0, 0.0, 0.0012634, 0.0], [0.0097014, -0.0097014, 0.0054596, 0.999891, 0.0, 0.0012634, 0.0], [0.0189271, -0.0189271, 0.0108858, 0.9995825, 0.0, 0.0012634, -0.0], [0.0273368, -0.0273368, 0.0160372, 0.9991238, 0.0, 0.0012634, -0.0], [0.0346323, -0.0346323, 0.0206692, 0.998586, 0.0, 0.0012634, -0.0], [0.0405653, -0.0405653, 0.0245508, 0.9980512, 0.0, 0.0012634, -0.0], [0.0449416, -0.0449416, 0.0274815, 0.9975998, 0.0, 0.0012634, -0.0], [0.0476225, -0.0476225, 0.0293056, 0.997299, 0.0, 0.0012634, 0.0], [0.0485253, -0.0485253, 0.0299248, 0.9971936, 0.0, 0.0012634, 0.0], [0.0476225, -0.0476225, 0.0293056, 0.997299, 0.0, 0.0012634, 0.0], [0.0449416, -0.0449416, 0.0274815, 0.9975998, 0.0, 0.0012634, -0.0], [0.0405653, -0.0405653, 0.0245508, 0.9980512, 0.0, 0.0012634, -0.0], [0.0346323, -0.0346323, 0.0206692, 0.998586, 0.0, 0.0012634, -0.0], [0.0273368, -0.0273368, 0.0160372, 0.9991238, 0.0, 0.0012634, 0.0], [0.0189271, -0.0189271, 0.0108858, 0.9995825, 0.0, 0.0012634, 0.0], [0.0097014, -0.0097014, 0.0054596, 0.999891, 0.0, 0.0012634, -0.0], [0.0, -0.0, 0.0, 1.0, 0.0, 0.0012634, -0.0]],
            "Head": [[0.0249271, 0.0749063, -0.001873, 0.9968772, 0.0, 0.0050091, 0.0], [0.0303159, 0.0733073, -0.0071222, 0.9968231, -0.0, 0.0050091, 0.0], [0.0345872, 0.0688519, -0.0119844, 0.9969551, 0.0, 0.0050091, 0.0], [0.0376119, 0.061733, -0.016254, 0.9972513, -0.0, 0.0050091, -0.0], [0.039295, 0.0522456, -0.0197731, 0.9976649, 0.0, 0.0050091, -0.0], [0.0395762, 0.0407718, -0.0224363, 0.9981323, 0.0, 0.0050091, -0.0], [0.0384324, 0.0277646, -0.0241901, 0.9985825, -0.0, 0.0050091, -0.0], [0.0358812, 0.0137285, -0.0250287, 0.9989483, -0.0, 0.0050091, 0.0], [0.0319845, -0.0007998, -0.0249846, 0.9991757, 0.0, 0.0050091, -0.0], [0.0268526, -0.0152715, -0.0241183, 0.9992318, 0.0, 0.0050091, 0.0], [0.0206448, -0.0291455, -0.0225071, 0.9991085, 0.0, 0.0050091, -0.0], [0.0135694, -0.0419075, -0.0202359, 0.9988244, 0.0, 0.0050091, 0.0], [0.005879, -0.0530866, -0.0173893, 0.9984212, 0.0, 0.0050091, -0.0], [-0.0021368, -0.0622718, -0.0140492, 0.9979581, -0.0, 0.0050091, -0.0], [-0.010162, -0.0691247, -0.0102947, 0.9975032, -0.0, 0.0050091, 0.0], [-0.0178677, -0.0733905, -0.0062064, 0.997124, -0.0, 0.0050091, 0.0], [-0.0249271, -0.0749063, -0.001873, 0.9968772, -0.0, 0.0050091, -0.0], [-0.0310324, -0.0736066, 0.0026013, 0.9968011, 0.0, 0.0050091, -0.0], [-0.0359111, -0.0695264, 0.0070917, 0.9969083, 0.0, 0.0050091, -0.0], [-0.0393417, -0.0628019, 0.011449, 0.9971846, -0.0, 0.0050091, 0.0], [-0.0411675, -0.0536681, 0.015502, 0.9975894, -0.0, 0.0050091, 0.0], [-0.0413065, -0.0424533, 0.0190641, 0.9980621, -0.0, 0.0050091, -0.0], [-0.039757, -0.0295708, 0.0219454, 0.9985306, 0.0, 0.0050091, 0.0], [-0.0365982, -0.015506, 0.0239682, 0.9989222, 0.0, 0.0050091, -0.0], [-0.0319845, -0.0007998, 0.0249846, 0.9991757, -0.0, 0.0050091, -0.0], [-0.0261354, 0.013972, 0.0248936, 0.9992507, -0.0, 0.0050091, 0.0], [-0.0193195, 0.0282223, 0.0236545, 0.999135, -0.0, 0.0050091, 0.0], [-0.0118379, 0.0413792, 0.0212952, 0.9988464, -0.0, 0.0050091, -0.0], [-0.004005, 0.0529119, 0.017914, 0.9984305, -0.0, 0.0050091, 0.0], [0.0038679, 0.0623552, 0.0136743, 0.9979528, -0.0, 0.0050091, 0.0], [0.0114867, 0.0693319, 0.0087922, 0.9974888, 0.0, 0.0050091, -0.0], [0.0185845, 0.0735683, 0.0035201, 0.9971108, 0.0, 0.0050091, 0.0], [0.0249271, 0.0749063, -0.001873, 0.9968772, -0.0, 0.0050091, 0.0]],
            "Arm.L": [[0.9379014, 0.2697909, 0.1867198, 0.112648, 0.0023272, 0.004189, 0.0], [0.9362216, 0.273228, 0.1840233, 0.1223563, 0.0023272, 0.004189, -0.0], [0.9306219, 0.2830372, 0.1760705, 0.151103, 0.0023272, 0.004189, -0.0], [0.9196049, 0.2976559, 0.1632086, 0.1977139, 0.0023272, 0.0041891, -0.0], [0.9012445, 0.3143991, 0.1457855, 0.260112, 0.0023272, 0.004189, -0.0], [0.8738676, 0.3296642, 0.1238047, 0.3351856, 0.0023272, 0.004189, 0.0], [0.8366518, 0.3396342, 0.0966139, 0.4187222, 0.0023272, 0.0041891, -0.0], [0.7898845, 0.3414218, 0.0629673, 0.5055185, 0.0023272, 0.004189, -0.0], [0.73485, 0.3341694, 0.0217227, 0.5897919, 0.0023272, 0.004189, -0.0], [0.6735972, 0.3194418, -0.0270237, 0.6659532, 0.0023272, 0.004189, -0.0], [0.6088504, 0.3005854, -0.0810727, 0.7296416, 0.0023272, 0.004189, 0.0], [0.5440339, 0.2813796, -0.1362462, 0.778646, 0.0023272, 0.004189, 0.0], [0.4831519, 0.2647328, -0.1875372, 0.81321, 0.0023272, 0.004189, -0.0], [0.4303988, 0.2520914, -0.2305561, 0.8354943, 0.0023272, 0.004189, -0.0], [0.3896267, 0.2436383, -0.262424, 0.8485076, 0.0023272, 0.0041891, 0.0], [0.3638769, 0.2389136, -0.2817883, 0.8550493, 0.0023272, 0.0041891, 0.0], [0.3550748, 0.2374075, -0.2882581, 0.8570104, 0.0023272, 0.004189, 0.0], [0.363877, 0.2389137, -0.2817884, 0.8550492, 0.0023272, 0.004189, -0.0], [0.3896267, 0.2436383, -0.262424, 0.8485076, 0.0023272, 0.004189, 0.0], [0.4303987, 0.2520913, -0.2305562, 0.8354943, 0.0023272, 0.004189, 0.0], [0.4831519, 0.2647328, -0.1875372, 0.81321, 0.0023272, 0.004189, -0.0], [0.5440339, 0.2813796, -0.1362464, 0.7786459, 0.0023272, 0.004189, 0.0], [0.6088504, 0.3005854, -0.0810726, 0.7296416, 0.0023272, 0.004189, -0.0], [0.6735972, 0.3194418, -0.0270236, 0.6659531, 0.0023272, 0.004189, 0.0], [0.7348499, 0.3341694, 0.0217227, 0.5897921, 0.0023272, 0.004189, -0.0], [0.7898844, 0.3414218, 0.0629672, 0.5055186, 0.0023272, 0.0041891, -0.0], [0.8366519, 0.3396341, 0.0966138, 0.4187222, 0.0023272, 0.004189, -0.0], [0.8738675, 0.3296642, 0.1238048, 0.3351858, 0.0023272, 0.004189, -0.0], [0.9012445, 0.314399, 0.1457855, 0.260112, 0.0023272, 0.004189, -0.0], [0.9196049, 0.2976559, 0.1632087, 0.1977139, 0.0023272, 0.004189, -0.0], [0.9306219, 0.2830372, 0.1760705, 0.151103, 0.0023272, 0.004189, -0.0], [0.9362216, 0.273228, 0.1840233, 0.1223562, 0.0023272, 0.004189, -0.0], [0.9379014, 0.2697909, 0.1867198, 0.112648, 0.0023272, 0.004189, 0.0]],
            "Hand.L": [[-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352744, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476386, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352744, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0]],
            "Arm.R": [[0.9379014, -0.2697909, -0.1867198, 0.112648, -0.0023272, 0.004189, 0.0], [0.9362216, -0.273228, -0.1840233, 0.1223563, -0.0023272, 0.004189, -0.0], [0.9306219, -0.2830372, -0.1760705, 0.151103, -0.0023272, 0.004189, -0.0], [0.9196048, -0.2976559, -0.1632087, 0.197714, -0.0023272, 0.004189, -0.0], [0.9012445, -0.314399, -0.1457855, 0.260112, -0.0023272, 0.004189, -0.0], [0.8738675, -0.3296642, -0.1238048, 0.3351858, -0.0023272, 0.004189, -0.0], [0.8366517, -0.3396342, -0.0966138, 0.4187224, -0.0023272, 0.0041891, -0.0], [0.7898844, -0.3414218, -0.0629672, 0.5055186, -0.0023272, 0.004189, -0.0], [0.73485, -0.3341693, -0.0217228, 0.589792, -0.0023272, 0.004189, -0.0], [0.6735972, -0.3194418, 0.0270237, 0.6659532, -0.0023272, 0.004189, -0.0], [0.6088505, -0.3005854, 0.0810727, 0.7296414, -0.0023272, 0.0041891, 0.0], [0.5440339, -0.2813797, 0.1362463, 0.7786459, -0.0023272, 0.004189, -0.0], [0.4831519, -0.2647329, 0.1875372, 0.81321, -0.0023272, 0.004189, -0.0], [0.4303989, -0.2520914, 0.2305561, 0.8354943, -0.0023272, 0.004189, -0.0], [0.3896267, -0.2436384, 0.262424, 0.8485075, -0.0023272, 0.004189, 0.0], [0.363877, -0.2389138, 0.2817883, 0.8550492, -0.0023272, 0.004189, -0.0], [0.3550748, -0.2374075, 0.2882581, 0.8570104, -0.0023272, 0.004189, 0.0], [0.363877, -0.2389137, 0.2817884, 0.8550492, -0.0023272, 0.004189, 0.0], [0.3896267, -0.2436383, 0.262424, 0.8485076, -0.0023272, 0.0041891, -0.0], [0.4303988, -0.2520913, 0.2305561, 0.8354943, -0.0023272, 0.004189, 0.0], [0.4831519, -0.2647329, 0.1875372, 0.81321, -0.0023272, 0.004189, -0.0], [0.5440339, -0.2813795, 0.1362463, 0.778646, -0.0023272, 0.004189, 0.0], [0.6088503, -0.3005854, 0.0810726, 0.7296416, -0.0023272, 0.004189, -0.0], [0.6735972, -0.3194418, 0.0270236, 0.6659532, -0.0023272, 0.004189, 0.0], [0.7348499, -0.3341694, -0.0217228, 0.5897921, -0.0023272, 0.004189, -0.0], [0.7898844, -0.3414218, -0.0629672, 0.5055185, -0.0023272, 0.004189, -0.0], [0.8366518, -0.3396342, -0.0966139, 0.4187221, -0.0023272, 0.004189, -0.0], [0.8738675, -0.3296642, -0.1238048, 0.3351858, -0.0023272, 0.004189, 0.0], [0.9012445, -0.3143992, -0.1457855, 0.2601119, -0.0023272, 0.004189, -0.0], [0.9196049, -0.2976559, -0.1632087, 0.1977141, -0.0023272, 0.004189, -0.0], [0.9306219, -0.2830372, -0.1760705, 0.151103, -0.0023272, 0.004189, -0.0], [0.9362216, -0.273228, -0.1840233, 0.1223562, -0.0023272, 0.004189, -0.0], [0.9379014, -0.2697909, -0.1867198, 0.112648, -0.0023272, 0.004189, 0.0]],
            "Hand.R": [[-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476386, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352744, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352744, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0]],
            "Rifle_Carry": [[0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0]],
            "Leg.L": [[0.9992001, 0.0399893, 1e-07, 2e-07, 0.0016402, -0.0001077, -0.0], [-0.9991997, -0.0399893, 3.45e-05, 0.000864, 0.0016402, -0.0001077, 0.0], [-0.9991943, -0.0399891, 0.0001369, 0.0034228, 0.0016402, -0.0001077, -0.0], [-0.9991714, -0.0399882, 0.0003032, 0.0075778, 0.0016402, -0.0001077, -0.0], [-0.9991133, -0.0399859, 0.000527, 0.0131693, 0.0016402, -0.0001077, -0.0], [-0.9990003, -0.0399813, 0.0007996, 0.0199821, 0.0016402, -0.0001077, -0.0], [-0.9988146, -0.0399739, 0.0011107, 0.0277536, 0.0016402, -0.0001077, 0.0], [-0.9985447, -0.0399631, 0.0014481, 0.0361842, 0.0016402, -0.0001077, 0.0], [-0.9981886, -0.0399489, 0.0017988, 0.044949, 0.0016402, -0.0001077, 0.0], [-0.9977555, -0.0399315, 0.0021495, 0.0537103, 0.0016402, -0.0001077, 0.0], [-0.9972665, -0.039912, 0.0024865, 0.062131, 0.0016402, -0.0001077, 0.0], [-0.996753, -0.0398914, 0.0027969, 0.0698877, 0.0016402, -0.0001077, 0.0], [-0.9962533, -0.0398714, 0.0030689, 0.076683, 0.0016402, -0.0001077, 0.0], [-0.9958085, -0.0398536, 0.003292, 0.0822571, 0.0016402, -0.0001077, 0.0], [-0.9954579, -0.0398396, 0.0034577, 0.0863974, 0.0016402, -0.0001077, 0.0], [-0.9952334, -0.0398306, 0.0035597, 0.0889463, 0.0016402, -0.0001077, 0.0], [-0.9951561, -0.0398275, 0.0035941, 0.0898068, 0.0016402, -0.0001077, -0.0], [-0.9952334, -0.0398306, 0.0035597, 0.0889463, 0.0016402, -0.0001077, 0.0], [-0.9954579, -0.0398396, 0.0034577, 0.0863974, 0.0016402, -0.0001077, 0.0], [-0.9958085, -0.0398536, 0.003292, 0.0822571, 0.0016402, -0.0001077, 0.0], [-0.9962533, -0.0398714, 0.0030689, 0.076683, 0.0016402, -0.0001077, 0.0], [-0.996753, -0.0398914, 0.0027969, 0.0698877, 0.0016402, -0.0001077, 0.0], [-0.9972665, -0.039912, 0.0024865, 0.062131, 0.0016402, -0.0001077, 0.0], [-0.9977555, -0.0399315, 0.0021495, 0.0537103, 0.0016402, -0.0001077, 0.0], [-0.9981886, -0.0399489, 0.0017988, 0.044949, 0.0016402, -0.0001077, 0.0], [-0.9985447, -0.0399631, 0.0014481, 0.0361842, 0.0016402, -0.0001077, 0.0], [-0.9988146, -0.0399739, 0.0011107, 0.0277536, 0.0016402, -0.0001077, 0.0], [-0.9990003, -0.0399813, 0.0007996, 0.0199821, 0.0016402, -0.0001077, -0.0], [-0.9991133, -0.0399859, 0.000527, 0.0131693, 0.0016402, -0.0001077, -0.0], [-0.9991714, -0.0399882, 0.0003032, 0.0075778, 0.0016402, -0.0001077, -0.0], [-0.9991943, -0.0399891, 0.0001369, 0.0034228, 0.0016402, -0.0001077, -0.0], [-0.9991997, -0.0399893, 3.45e-05, 0.000864, 0.0016402, -0.0001077, 0.0], [0.9992001, 0.0399893, 1e-07, 2e-07, 0.0016402, -0.0001077, -0.0]],
            "Leg.R": [[-0.9992001, 0.0399893, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [0.9991997, -0.0399893, -3.45e-05, 0.000864, -0.0016402, -0.0001077, -0.0], [0.9991943, -0.0399891, -0.0001369, 0.0034228, -0.0016402, -0.0001077, 0.0], [0.9991714, -0.0399882, -0.0003032, 0.0075778, -0.0016402, -0.0001077, 0.0], [0.9991133, -0.0399859, -0.000527, 0.0131693, -0.0016402, -0.0001077, 0.0], [0.9990003, -0.0399813, -0.0007996, 0.0199821, -0.0016402, -0.0001077, 0.0], [0.9988146, -0.0399739, -0.0011107, 0.0277536, -0.0016402, -0.0001077, -0.0], [0.9985447, -0.0399631, -0.0014481, 0.0361842, -0.0016402, -0.0001077, -0.0], [0.9981886, -0.0399489, -0.0017988, 0.044949, -0.0016402, -0.0001077, -0.0], [0.9977555, -0.0399315, -0.0021495, 0.0537103, -0.0016402, -0.0001077, -0.0], [0.9972665, -0.039912, -0.0024865, 0.062131, -0.0016402, -0.0001077, -0.0], [0.996753, -0.0398914, -0.0027969, 0.0698877, -0.0016402, -0.0001077, -0.0], [0.9962533, -0.0398714, -0.0030689, 0.076683, -0.0016402, -0.0001077, -0.0], [0.9958085, -0.0398536, -0.003292, 0.0822571, -0.0016402, -0.0001077, -0.0], [0.9954579, -0.0398396, -0.0034577, 0.0863974, -0.0016402, -0.0001077, -0.0], [0.9952334, -0.0398306, -0.0035597, 0.0889463, -0.0016402, -0.0001077, -0.0], [0.9951561, -0.0398275, -0.0035941, 0.0898068, -0.0016402, -0.0001077, 0.0], [0.9952334, -0.0398306, -0.0035597, 0.0889463, -0.0016402, -0.0001077, -0.0], [0.9954579, -0.0398396, -0.0034577, 0.0863974, -0.0016402, -0.0001077, -0.0], [0.9958085, -0.0398536, -0.003292, 0.0822571, -0.0016402, -0.0001077, -0.0], [0.9962533, -0.0398714, -0.0030689, 0.076683, -0.0016402, -0.0001077, -0.0], [0.996753, -0.0398914, -0.0027969, 0.0698877, -0.0016402, -0.0001077, -0.0], [0.9972665, -0.039912, -0.0024865, 0.062131, -0.0016402, -0.0001077, -0.0], [0.9977555, -0.0399315, -0.0021495, 0.0537103, -0.0016402, -0.0001077, -0.0], [0.9981886, -0.0399489, -0.0017988, 0.044949, -0.0016402, -0.0001077, -0.0], [0.9985447, -0.0399631, -0.0014481, 0.0361842, -0.0016402, -0.0001077, -0.0], [0.9988146, -0.0399739, -0.0011107, 0.0277536, -0.0016402, -0.0001077, -0.0], [0.9990003, -0.0399813, -0.0007996, 0.0199821, -0.0016402, -0.0001077, 0.0], [0.9991133, -0.0399859, -0.000527, 0.0131693, -0.0016402, -0.0001077, 0.0], [0.9991714, -0.0399882, -0.0003032, 0.0075778, -0.0016402, -0.0001077, 0.0], [0.9991943, -0.0399891, -0.0001369, 0.0034228, -0.0016402, -0.0001077, 0.0], [0.9991997, -0.0399893, -3.45e-05, 0.000864, -0.0016402, -0.0001077, -0.0], [-0.9992001, 0.0399893, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0]]
          },
          "FallApart": {
            "Pelvis": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0182822, 0.0, 0.0, 0.9998329, 0.0, 0.0042777, 0.0], [0.0683614, 0.0, 0.0, 0.9976606, 0.0, 0.0042777, 0.0], [0.1428271, 0.0, 0.0, 0.9897476, 0.0, 0.0042777, 0.0], [0.2337306, 0.0, 0.0, 0.9723014, 0.0, 0.0042777, 0.0], [0.3326618, 0.0, 0.0, 0.9430462, 0.0, 0.0042777, 0.0], [0.4312478, 0.0, 0.0, 0.9022335, 0.0, 0.0042777, 0.0], [0.5219089, 0.0, 0.0, 0.8530013, 0.0, 0.0042777, 0.0], [0.5985445, 0.0, 0.0, 0.8010896, 0.0, 0.0042777, 0.0], [0.6568136, 0.0, 0.0, 0.754053, 0.0, 0.0042777, 0.0], [0.6937745, 0.0, 0.0, 0.7201923, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0], [0.7068251, 0.0, 0.0, 0.7073883, 0.0, 0.0042777, 0.0]],
            "Torso": [[0.0898785, 0.0, 0.0, 0.9959528, 0.0, 0.0012634, -0.0], [0.0877451, 0.0082295, -0.0055189, 0.9960937, 0.0, 0.0012634, -0.0], [0.081888, 0.01627, -0.0107756, 0.9964504, 0.0, 0.0012634, 0.0], [0.0731297, 0.0239171, -0.0155453, 0.9969144, 0.0, 0.0012634, 0.0], [0.062302, 0.0309538, -0.0196529, 0.9973837, 0.0, 0.0012634, -0.0], [0.0502429, 0.0371588, -0.0229779, 0.997781, 0.0, 0.0012634, 0.0], [0.0377933, 0.042318, -0.0254553, 0.9980646, 0.0, 0.0012634, -0.0], [0.025792, 0.0462365, -0.0270705, 0.9982305, 0.0, 0.0012634, -0.0], [0.0150719, 0.0487514, -0.0278509, 0.9983088, 0.0, 0.0012634, -0.0], [0.0064567, 0.0497433, -0.0278532, 0.9983527, 0.0, 0.0012634, 0.0], [0.00076, 0.0491456, -0.0271492, 0.9984223, 0.0, 0.0012634, -0.0], [-0.0012136, 0.0469517, -0.0258101, 0.9985629, 0.0, 0.0012634, 0.0], [-0.0010308, 0.0432755, -0.0237911, 0.9987794, 0.0, 0.0012634, 0.0], [-0.0008066, 0.0382844, -0.0210492, 0.9990448, 0.0, 0.0012634, -0.0], [-0.000568, 0.0321289, -0.0176666, 0.9993274, 0.0, 0.0012634, -0.0], [-0.0003437, 0.024995, -0.0137453, 0.9995931, 0.0, 0.0012634, -0.0], [-0.0001608, 0.0170994, -0.009404, 0.9998096, 0.0, 0.0012634, -0.0], [-4.15e-05, 0.0086822, -0.0047751, 0.9999509, 0.0, 0.0012634, 0.0], [0.0, 0.0, -0.0, 1.0, 0.0, 0.0012634, -0.0], [-4.15e-05, -0.0086822, 0.0047751, 0.9999509, 0.0, 0.0012634, 0.0], [-0.0001608, -0.0170994, 0.009404, 0.9998096, 0.0, 0.0012634, -0.0], [-0.0003437, -0.024995, 0.0137453, 0.9995931, 0.0, 0.0012634, -0.0], [-0.000568, -0.0321289, 0.0176666, 0.9993274, 0.0, 0.0012634, -0.0], [-0.0008066, -0.0382844, 0.0210492, 0.9990448, 0.0, 0.0012634, -0.0], [-0.0010308, -0.0432755, 0.0237911, 0.9987794, 0.0, 0.0012634, 0.0], [-0.0012136, -0.0469517, 0.0258101, 0.9985629, 0.0, 0.0012634, 0.0], [-0.0013328, -0.0492024, 0.0270461, 0.9984217, 0.0, 0.0012634, -0.0], [-0.0013743, -0.0499603, 0.0274622, 0.9983726, 0.0, 0.0012634, -0.0], [-0.0013328, -0.0492024, 0.0270461, 0.9984217, 0.0, 0.0012634, -0.0], [-0.0012136, -0.0469517, 0.0258101, 0.9985629, 0.0, 0.0012634, 0.0], [-0.0010308, -0.0432755, 0.0237911, 0.9987794, 0.0, 0.0012634, 0.0], [-0.0008066, -0.0382844, 0.0210492, 0.9990448, 0.0, 0.0012634, -0.0], [-0.000568, -0.0321289, 0.0176666, 0.9993274, 0.0, 0.0012634, -0.0], [-0.0003437, -0.024995, 0.0137453, 0.9995931, 0.0, 0.0012634, -0.0], [-0.0001608, -0.0170994, 0.009404, 0.9998096, 0.0, 0.0012634, -0.0], [-4.15e-05, -0.0086822, 0.0047751, 0.9999509, 0.0, 0.0012634, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, 0.0012634, -0.0]],
            "Head": [[-0.0325942, 0.0, 0.0, 0.9994687, 0.0, 0.0050091, 0.0], [-0.0316327, 0.0001373, -0.004339, 0.9994901, -0.0, 0.0050091, -0.0], [-0.0290826, 0.0002487, -0.0085468, 0.9995404, 0.0, 0.0050091, -0.0], [-0.0254286, 0.0003179, -0.0124956, 0.9995985, -0.0, 0.0050091, 0.0], [-0.0211343, 0.0003397, -0.0160654, 0.9996475, 0.0, 0.0050091, -0.0], [-0.0166429, 0.0003188, -0.0191473, 0.9996781, 0.0, 0.0050091, -0.0], [-0.0123803, 0.0002681, -0.0216473, 0.999689, -0.0, 0.0050091, 0.0], [-0.0087573, 0.0002058, -0.0234893, 0.9996857, 0.0, 0.0050091, 0.0], [-0.0061729, 0.000152, -0.0246172, 0.9996779, 0.0, 0.0050091, 0.0], [-0.0050184, 0.0001255, -0.0249971, 0.999675, -0.0, 0.0050091, -0.0], [-0.005681, 0.0001399, -0.0246173, 0.9996808, -0.0, 0.0050091, 0.0], [-0.008548, 0.0002009, -0.0234893, 0.9996876, -0.0, 0.0050091, -0.0], [0.0278821, 0.0016197, -0.0833054, 0.9961326, -8.36e-05, 0.0058943, 0.0001402], [0.0614038, -0.001536, -0.1397987, 0.988273, -4.09e-05, 0.0067839, -0.0010311], [0.0913192, -0.0088618, -0.192997, 0.9769004, -2.1e-06, 0.0076592, -0.0021085], [0.1171455, -0.0198571, -0.242921, 0.962742, 3.21e-05, 0.0085105, -0.0030523], [0.1386281, -0.0339417, -0.2895657, 0.9464576, 6.35e-05, 0.0093294, -0.003826], [0.1557448, -0.0504828, -0.3328971, 0.9286413, 9.67e-05, 0.0101091, -0.0044], [0.1686953, -0.0688272, -0.3728614, 0.9098237, 0.0001388, 0.0108444, -0.0047585], [0.17788, -0.0883336, -0.409401, 0.8904756, 0.0002007, 0.011531, -0.0047212], [0.1838656, -0.108402, -0.4424742, 0.8710104, 0.0002929, 0.0121661, -0.0044639], [0.1873413, -0.1284953, -0.4720701, 0.8517876, 0.0004208, 0.0127475, -0.0039984], [0.1890691, -0.1481509, -0.4982196, 0.8331155, 0.0005856, 0.0132742, -0.0033509], [0.1898337, -0.1669831, -0.5210006, 0.8152534, 0.0007841, 0.0137464, -0.002555], [0.1903918, -0.1846759, -0.5405332, 0.798417, 0.0010079, 0.0141654, -0.0016511], [0.1914305, -0.2009699, -0.5569727, 0.7827815, 0.0012423, 0.0145334, -0.0007064], [0.1935298, -0.2156447, -0.5704962, 0.7684906, 0.0014467, 0.014855, -1.82e-05], [0.1971367, -0.2285035, -0.5812895, 0.7556625, 0.001544, 0.0151373, -0.0002221], [0.2025456, -0.2393583, -0.589534, 0.7444008, 0.0016236, 0.0153765, -0.0003588], [0.2098883, -0.2480237, -0.5953975, 0.7348013, 0.001684, 0.0155736, -0.0004291], [0.219132, -0.2543156, -0.5990254, 0.7269617, 0.0017231, 0.0157293, -0.0004388], [0.2300828, -0.2580585, -0.6005374, 0.7209873, 0.0017378, 0.0158438, -0.000398], [0.2423971, -0.2590985, -0.6000262, 0.7169939, 0.0017253, 0.0159163, -0.0003233], [0.2557205, -0.2583011, -0.5984936, 0.7139279, 0.001685, 0.0159712, -0.000395], [0.2697023, -0.2565845, -0.5968962, 0.7107321, 0.0016393, 0.0160317, -0.0004663], [0.2838931, -0.253936, -0.5952451, 0.7075341, 0.0015892, 0.0160957, -0.0005323], [0.2978436, -0.2503976, -0.5935634, 0.7044663, 0.001536, 0.0161609, -0.000594]],
            "Arm.L": [[0.7116936, 0.3321605, 0.0069514, 0.6189616, 0.0023272, 0.004189, -0.0], [0.7138168, 0.334078, 0.0101911, 0.6154298, 0.0023272, 0.004189, -0.0], [0.7195261, 0.3393611, 0.0189717, 0.6056043, 0.0023272, 0.004189, 0.0], [0.7277496, 0.3473123, 0.0317992, 0.5905451, 0.0023272, 0.004189, -0.0], [0.7374122, 0.3572048, 0.0471441, 0.5713192, 0.0023272, 0.004189, 0.0], [0.7475345, 0.3682593, 0.063535, 0.5491273, 0.0023272, 0.004189, 0.0], [0.7572982, 0.3796564, 0.0796478, 0.525373, 0.0023272, 0.004189, 0.0], [0.7660723, 0.3905711, 0.0943712, 0.5016789, 0.0023272, 0.004189, 0.0], [0.7734022, 0.4002196, 0.1068357, 0.4798537, 0.0023272, 0.004189, 0.0], [0.7789676, 0.4078904, 0.1163883, 0.461832, 0.0023272, 0.0041891, -0.0], [0.7825153, 0.4129436, 0.1225124, 0.4495979, 0.0023272, 0.004189, 0.0], [0.7837746, 0.4147685, 0.1246915, 0.4451029, 0.0023272, 0.0041891, -0.0], [0.8142017, 0.3823254, 0.1243426, 0.4188579, 0.0030847, 0.0048709, -0.0001484], [0.8407456, 0.3487927, 0.1254026, 0.3946706, 0.0039043, 0.0055044, -0.001087], [0.8635926, 0.3144611, 0.1275118, 0.3729115, 0.0046958, 0.0060794, -0.0019672], [0.8829533, 0.2796624, 0.1303415, 0.353827, 0.0054494, 0.0065925, -0.002761], [0.8990602, 0.2447668, 0.1336046, 0.3375351, 0.0061598, 0.0070434, -0.0034602], [0.9121676, 0.2101736, 0.1370621, 0.3240237, 0.0068237, 0.0074333, -0.0040019], [0.9225516, 0.1762955, 0.1405295, 0.3131612, 0.0074439, 0.0077656, -0.0043665], [0.9305084, 0.1435429, 0.1438799, 0.3047099, 0.0080294, 0.0080445, -0.0043674], [0.9363523, 0.1123053, 0.1470422, 0.2983462, 0.0085904, 0.0082754, -0.0041727], [0.9404101, 0.0829384, 0.1499974, 0.293685, 0.0091332, 0.008464, -0.003785], [0.9430145, 0.0557522, 0.1527695, 0.2903047, 0.0096617, 0.0086165, -0.0032208], [0.9444947, 0.0310061, 0.1554145, 0.2877754, 0.0101759, 0.0087394, -0.0025042], [0.9451669, 0.0089079, 0.158007, 0.2856815, 0.010672, 0.0088394, -0.001664], [0.945324, -0.0103835, 0.1606245, 0.2836451, 0.0111416, 0.0089233, -0.0007342], [0.9452255, -0.0267521, 0.1633352, 0.2813446, 0.0115486, 0.0089994, -2.7e-06], [0.9450899, -0.0401181, 0.1661846, 0.2785286, 0.0118142, 0.0090775, -0.0001483], [0.945089, -0.0504317, 0.1691864, 0.2750262, 0.0120307, 0.0091557, -0.0001992], [0.9453431, -0.0576688, 0.1723175, 0.2707535, 0.0121977, 0.0092359, -0.0001553], [0.9459211, -0.0618278, 0.1755161, 0.2657154, 0.0123134, 0.0093187, -2.39e-05], [0.9468419, -0.062931, 0.1786843, 0.260004, 0.0123745, 0.0094036, 0.0001808], [0.9480776, -0.0610262, 0.1816948, 0.2537943, 0.0123773, 0.0094883, 0.0004393], [0.9495167, -0.0573519, 0.1847366, 0.2469843, 0.0123367, 0.0095776, 0.0005812], [0.9510425, -0.0531519, 0.1880141, 0.2394656, 0.0122879, 0.0096755, 0.0007401], [0.952591, -0.0485214, 0.1914051, 0.231474, 0.0122316, 0.0097787, 0.0009132], [0.9541026, -0.0435812, 0.1947923, 0.22326, 0.0121687, 0.0098837, 0.0010917]],
            "Hand.L": [[-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476386, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476386, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352744, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, 0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0]],
            "Arm.R": [[0.7116936, -0.3321605, -0.0069514, 0.6189616, -0.0023272, 0.004189, -0.0], [0.7138169, -0.3340779, -0.0101911, 0.6154297, -0.0023272, 0.004189, -0.0], [0.7195261, -0.3393612, -0.0189717, 0.6056042, -0.0023272, 0.004189, -0.0], [0.7277498, -0.3473124, -0.0317993, 0.5905448, -0.0023272, 0.0041891, -0.0], [0.7374122, -0.3572048, -0.0471441, 0.5713192, -0.0023272, 0.004189, 0.0], [0.7475345, -0.3682593, -0.063535, 0.5491273, -0.0023272, 0.004189, -0.0], [0.7572982, -0.3796564, -0.0796479, 0.525373, -0.0023272, 0.004189, 0.0], [0.7660721, -0.3905711, -0.0943713, 0.5016792, -0.0023272, 0.004189, -0.0], [0.773402, -0.4002197, -0.1068356, 0.4798539, -0.0023272, 0.004189, 0.0], [0.7789676, -0.4078904, -0.1163882, 0.4618321, -0.0023272, 0.004189, -0.0], [0.7825154, -0.4129437, -0.1225124, 0.4495976, -0.0023272, 0.004189, 0.0], [0.7837746, -0.4147684, -0.1246915, 0.4451031, -0.0023272, 0.004189, -0.0], [0.8133046, -0.3769679, -0.1214697, 0.4262348, -0.0030299, 0.0047897, -0.0010461], [0.8391054, -0.3395927, -0.1203701, 0.4075416, -0.0037492, 0.0053588, -0.0020317], [0.8614751, -0.3032424, -0.1212586, 0.3888461, -0.0044862, 0.0058967, -0.002891], [0.8807158, -0.2684095, -0.1239568, 0.3700418, -0.0052356, 0.0064048, -0.0035839], [0.8971229, -0.2354765, -0.1282436, 0.3511055, -0.0059878, 0.0068848, -0.0040753], [0.9109792, -0.2047165, -0.133862, 0.3320981, -0.0067293, 0.0073381, -0.0043394], [0.9225516, -0.1762955, -0.1405295, 0.3131612, -0.0074439, 0.0077656, -0.0043665], [0.9320909, -0.1502797, -0.1479495, 0.2945055, -0.0081121, 0.0081666, -0.0039841], [0.939833, -0.1266454, -0.155824, 0.2763942, -0.0087158, 0.0085399, -0.0033774], [0.9459999, -0.1052941, -0.1638644, 0.2591251, -0.0092438, 0.0088831, -0.0025684], [0.9508008, -0.0860703, -0.171801, 0.2430107, -0.0096905, 0.0091933, -0.0015937], [0.9544324, -0.0687832, -0.1793892, 0.2283575, -0.0100564, 0.0094679, -0.0004975], [0.9570778, -0.0532276, -0.186413, 0.215451, -0.010348, 0.0097048, 0.0006727], [0.9589047, -0.0392059, -0.1926876, 0.2045391, -0.0105772, 0.0099028, 0.0018613], [0.9600634, -0.0265475, -0.1980586, 0.1958223, -0.010783, 0.010063, 0.0027729], [0.960685, -0.0151243, -0.2024018, 0.1894441, -0.0110459, 0.0101901, 0.0027273], [0.9608805, -0.0048636, -0.2056216, 0.1854854, -0.0112757, 0.0102784, 0.0026799], [0.9607398, 0.0042468, -0.207651, 0.1839621, -0.0114721, 0.0103279, 0.0026282], [0.9603335, 0.0121559, -0.2084514, 0.1848236, -0.0116346, 0.0103397, 0.0025667], [0.9597145, 0.0187538, -0.2080138, 0.187954, -0.0117622, 0.0103152, 0.0024878], [0.9589205, 0.0238788, -0.2063594, 0.1931759, -0.011853, 0.0102566, 0.0023823], [0.9579581, 0.0284442, -0.2039216, 0.199808, -0.0119358, 0.0101763, 0.0020966], [0.9568207, 0.0333711, -0.201137, 0.2071819, -0.0120191, 0.0100856, 0.0017779], [0.955526, 0.0384762, -0.1980676, 0.2150788, -0.012098, 0.0099871, 0.0014403], [0.9541026, 0.0435812, -0.1947923, 0.22326, -0.0121687, 0.0098837, 0.0010917]],
            "Hand.R": [[-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476386, 0.1419351, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794315, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476386, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352744, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0]],
            "Rifle_Carry": [[0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0]],
            "Leg.L": [[-0.958894, -0.0383762, 0.0112432, 0.2809326, 0.0016402, -0.0001077, -0.0], [-0.9607377, -0.03845, 0.0109882, 0.2745615, 0.0016402, -0.0001077, 0.0], [-0.9655755, -0.0386436, 0.0102867, 0.257031, 0.0016402, -0.0001077, 0.0], [-0.9722072, -0.038909, 0.0092321, 0.2306815, 0.0016402, -0.0001077, 0.0], [-0.9794114, -0.0391973, 0.0079191, 0.197874, 0.0016402, -0.0001077, 0.0], [-0.9861369, -0.0394665, 0.0064451, 0.1610433, 0.0016402, -0.0001077, -0.0], [-0.9916362, -0.0396866, 0.0049111, 0.1227127, 0.0016402, -0.0001077, 0.0], [-0.9955373, -0.0398427, 0.0034208, 0.0854769, 0.0016402, -0.0001077, 0.0], [-0.9978478, -0.0399352, 0.0020797, 0.0519673, 0.0016402, -0.0001077, 0.0], [-0.9988919, -0.039977, 0.0009931, 0.0248161, 0.0016402, -0.0001077, 0.0], [-0.9991781, -0.0399884, 0.0002654, 0.0066326, 0.0016402, -0.0001077, -0.0], [-0.9992001, -0.0399893, -1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [-0.9969297, -0.0701159, -0.0003651, 0.0348544, 0.0020551, -0.0006301, 0.0017199], [-0.992806, -0.0985702, 0.0012417, 0.0679608, 0.0024497, -0.0011403, 0.0009645], [-0.9871383, -0.1252738, 0.0045214, 0.099217, 0.0028257, -0.001638, 0.0002498], [-0.9802219, -0.1501816, 0.0091863, 0.1285546, 0.0031842, -0.0021208, -0.0003538], [-0.9723353, -0.1732762, 0.0149625, 0.1559342, 0.003526, -0.0025865, -0.000812], [-0.9637394, -0.194564, 0.0215924, 0.181342, 0.0038513, -0.0030327, -0.0012919], [-0.9546757, -0.2140708, 0.0288356, 0.2047845, 0.0041601, -0.0034577, -0.0015801], [-0.9453657, -0.2318379, 0.0364698, 0.226285, 0.0044521, -0.0038597, -0.0014855], [-0.9360113, -0.2479182, 0.0442917, 0.2458813, 0.0047268, -0.004237, -0.0011827], [-0.9267952, -0.2623727, 0.0521164, 0.2636192, 0.0049834, -0.0045882, -0.0006813], [-0.9178804, -0.2752682, 0.0597777, 0.2795528, 0.0052212, -0.0049119, -5.2e-06], [-0.9094117, -0.2866735, 0.0671271, 0.293739, 0.0054395, -0.0052073, 0.0008145], [-0.9015167, -0.2966577, 0.0740336, 0.3062368, 0.0056374, -0.0054734, 0.0017418], [-0.8943059, -0.3052873, 0.0803827, 0.3171042, 0.0058141, -0.0057095, 0.002736], [-0.8878745, -0.3126259, 0.0860758, 0.3263967, 0.0059689, -0.005915, 0.0035018], [-0.8823025, -0.3187308, 0.0910295, 0.3341655, 0.0061011, -0.0060887, 0.0033607], [-0.8776564, -0.3236525, 0.0951742, 0.3404558, 0.0062101, -0.0062313, 0.003276], [-0.873989, -0.3274347, 0.0984544, 0.3453062, 0.0062954, -0.0063424, 0.0032463], [-0.871341, -0.3301109, 0.1008275, 0.3487485, 0.0063566, -0.0064219, 0.0032651], [-0.8697408, -0.3317067, 0.1022632, 0.3508045, 0.0063934, -0.0064697, 0.0033208], [-0.8692057, -0.3322369, 0.1027438, 0.3514882, 0.0064057, -0.0064857, 0.0033984], [-0.8692057, -0.3322369, 0.1027438, 0.3514882, 0.0064057, -0.0064856, 0.0033308], [-0.8692057, -0.3322369, 0.1027438, 0.3514882, 0.0064057, -0.0064855, 0.0032557], [-0.8692057, -0.3322369, 0.1027438, 0.3514882, 0.0064057, -0.0064855, 0.0031769], [-0.8692057, -0.3322369, 0.1027438, 0.3514882, 0.0064057, -0.0064854, 0.0030931]],
            "Leg.R": [[0.958894, -0.0383762, -0.0112432, 0.2809326, -0.0016402, -0.0001077, 0.0], [0.9607377, -0.03845, -0.0109882, 0.2745615, -0.0016402, -0.0001077, -0.0], [0.9655755, -0.0386436, -0.0102867, 0.257031, -0.0016402, -0.0001077, -0.0], [0.9722072, -0.038909, -0.0092321, 0.2306815, -0.0016402, -0.0001077, -0.0], [0.9794114, -0.0391973, -0.0079191, 0.1978741, -0.0016402, -0.0001077, -0.0], [0.9861369, -0.0394665, -0.0064451, 0.1610434, -0.0016402, -0.0001077, -0.0], [0.9916362, -0.0396866, -0.0049111, 0.1227127, -0.0016402, -0.0001077, -0.0], [0.9955373, -0.0398427, -0.0034208, 0.0854769, -0.0016402, -0.0001077, -0.0], [0.9978478, -0.0399352, -0.0020797, 0.0519673, -0.0016402, -0.0001077, 0.0], [0.9988919, -0.039977, -0.0009931, 0.0248162, -0.0016402, -0.0001077, 0.0], [0.9991781, -0.0399885, -0.0002654, 0.0066326, -0.0016402, -0.0001077, -0.0], [-0.9992001, 0.0399893, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9969297, 0.0701159, 0.000365, 0.0348543, -0.0020551, -0.0006301, 0.0017199], [-0.992806, 0.0985702, -0.0012418, 0.0679607, -0.0024497, -0.0011403, 0.0009645], [-0.9871383, 0.1252738, -0.0045215, 0.0992169, -0.0028257, -0.001638, 0.0002498], [-0.9802219, 0.1501816, -0.0091864, 0.1285546, -0.0031842, -0.0021208, -0.0003538], [-0.9723353, 0.1732762, -0.0149627, 0.1559342, -0.003526, -0.0025865, -0.000812], [-0.9637394, 0.1945641, -0.0215926, 0.181342, -0.0038513, -0.0030327, -0.0012919], [-0.9546756, 0.2140708, -0.0288357, 0.2047845, -0.0041601, -0.0034577, -0.0015801], [-0.9453657, 0.2318379, -0.0364699, 0.226285, -0.0044521, -0.0038597, -0.0014855], [-0.9360114, 0.2479181, -0.0442918, 0.2458811, -0.0047268, -0.004237, -0.0011827], [-0.9267952, 0.2623728, -0.0521165, 0.2636192, -0.0049834, -0.0045882, -0.0006813], [-0.9178804, 0.2752682, -0.0597778, 0.2795526, -0.0052212, -0.0049119, -5.2e-06], [-0.9094117, 0.2866736, -0.0671272, 0.2937389, -0.0054395, -0.0052073, 0.0008145], [-0.9015167, 0.2966576, -0.0740337, 0.3062366, -0.0056374, -0.0054734, 0.0017418], [-0.8943059, 0.3052875, -0.0803828, 0.3171041, -0.0058141, -0.0057095, 0.002736], [-0.8878745, 0.3126259, -0.086076, 0.3263967, -0.0059689, -0.005915, 0.0035018], [-0.8823026, 0.3187307, -0.0910295, 0.3341653, -0.0061011, -0.0060887, 0.0033607], [-0.8776565, 0.3236526, -0.0951743, 0.3404557, -0.0062101, -0.0062313, 0.003276], [-0.873989, 0.3274347, -0.0984546, 0.3453064, -0.0062954, -0.0063424, 0.0032463], [-0.871341, 0.3301111, -0.1008276, 0.3487484, -0.0063566, -0.0064219, 0.0032651], [-0.8697408, 0.3317069, -0.1022633, 0.3508044, -0.0063934, -0.0064697, 0.0033208], [-0.8692056, 0.3322369, -0.1027439, 0.3514881, -0.0064057, -0.0064857, 0.0033984], [-0.8692056, 0.3322369, -0.1027439, 0.3514881, -0.0064057, -0.0064856, 0.0033308], [-0.8692056, 0.3322369, -0.1027439, 0.3514881, -0.0064057, -0.0064855, 0.0032557], [-0.8692056, 0.3322369, -0.1027439, 0.3514881, -0.0064057, -0.0064855, 0.0031769], [-0.8692056, 0.3322369, -0.1027439, 0.3514881, -0.0064057, -0.0064854, 0.0030931]]
          },
          "Idle": {
            "Pelvis": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0]],
            "Torso": [[0.0174991, 0.0, 0.0, 0.9998469, 0.0, 0.0012634, 0.0], [0.0191065, 0.0064564, -0.0037136, 0.9997897, 0.0, 0.0012634, 0.0], [0.0206394, 0.0127899, -0.0073836, 0.999678, 0.0, 0.0012634, 0.0], [0.0220751, 0.0188928, -0.0109454, 0.9995179, 0.0, 0.0012634, 0.0], [0.0233945, 0.0246616, -0.014335, 0.9993193, 0.0, 0.0012634, 0.0], [0.0245824, 0.0299994, -0.0174911, 0.9990945, 0.0, 0.0012634, 0.0], [0.0256273, 0.0348173, -0.0203561, 0.9988577, 0.0, 0.0012634, 0.0], [0.0265206, 0.0390354, -0.022877, 0.9986238, 0.0, 0.0012634, 0.0], [0.0272565, 0.0425843, -0.0250072, 0.9984079, 0.0, 0.0012634, 0.0], [0.0278315, 0.0454061, -0.0267069, 0.9982237, 0.0, 0.0012634, 0.0], [0.0282432, 0.0474549, -0.0279443, 0.9980829, 0.0, 0.0012634, 0.0], [0.0284906, 0.0486976, -0.0286962, 0.9979947, 0.0, 0.0012634, 0.0], [0.028573, 0.0491141, -0.0289484, 0.9979646, 0.0, 0.0012634, 0.0], [0.0284906, 0.0486976, -0.0286962, 0.9979947, 0.0, 0.0012634, 0.0], [0.0282432, 0.0474549, -0.0279443, 0.9980829, 0.0, 0.0012634, 0.0], [0.0278315, 0.0454061, -0.0267069, 0.9982237, 0.0, 0.0012634, 0.0], [0.0272565, 0.0425843, -0.0250072, 0.9984079, 0.0, 0.0012634, 0.0], [0.0265206, 0.0390354, -0.022877, 0.9986238, 0.0, 0.0012634, 0.0], [0.0256273, 0.0348173, -0.0203561, 0.9988577, 0.0, 0.0012634, 0.0], [0.0245824, 0.0299994, -0.0174911, 0.9990945, 0.0, 0.0012634, 0.0], [0.0233945, 0.0246616, -0.014335, 0.9993193, 0.0, 0.0012634, 0.0], [0.0220751, 0.0188928, -0.0109454, 0.9995179, 0.0, 0.0012634, 0.0], [0.0206394, 0.0127899, -0.0073836, 0.999678, 0.0, 0.0012634, 0.0], [0.0191065, 0.0064564, -0.0037136, 0.9997897, 0.0, 0.0012634, 0.0], [0.0174991, 0.0, -0.0, 0.9998469, 0.0, 0.0012634, 0.0], [0.0158439, -0.0064684, 0.0036925, 0.9998468, 0.0, 0.0012634, 0.0], [0.0141706, -0.0128374, 0.0073007, 0.9997905, 0.0, 0.0012634, 0.0], [0.0125118, -0.0189966, 0.0107641, 0.9996833, 0.0, 0.0012634, 0.0], [0.0109015, -0.0248388, 0.0140256, 0.9995337, 0.0, 0.0012634, 0.0], [0.0093749, -0.0302621, 0.0170325, 0.9993529, 0.0, 0.0012634, 0.0], [0.0079667, -0.0351717, 0.0197374, 0.9991546, 0.0, 0.0012634, 0.0], [0.0067101, -0.0394814, 0.0220984, 0.9989534, 0.0, 0.0012634, 0.0], [0.0056357, -0.0431157, 0.0240794, 0.998764, 0.0, 0.0012634, 0.0], [0.0047701, -0.0460108, 0.0256511, 0.9986002, 0.0, 0.0012634, 0.0], [0.0041354, -0.0481159, 0.0267904, 0.9984739, 0.0, 0.0012634, 0.0], [0.0037479, -0.0493939, 0.0274805, 0.9983942, 0.0, 0.0012634, 0.0], [0.0036176, -0.0498223, 0.0277116, 0.9983671, 0.0, 0.0012634, 0.0], [0.0037479, -0.0493939, 0.0274805, 0.9983942, 0.0, 0.0012634, 0.0], [0.0041354, -0.0481159, 0.0267904, 0.9984739, 0.0, 0.0012634, 0.0], [0.0047701, -0.0460108, 0.0256511, 0.9986002, 0.0, 0.0012634, 0.0], [0.0056357, -0.0431157, 0.0240794, 0.998764, 0.0, 0.0012634, 0.0], [0.0067101, -0.0394814, 0.0220984, 0.9989534, 0.0, 0.0012634, 0.0], [0.0079667, -0.0351717, 0.0197374, 0.9991546, 0.0, 0.0012634, 0.0], [0.0093749, -0.0302621, 0.0170325, 0.9993529, 0.0, 0.0012634, 0.0], [0.0109015, -0.0248388, 0.0140256, 0.9995337, 0.0, 0.0012634, 0.0], [0.0125118, -0.0189966, 0.0107641, 0.9996833, 0.0, 0.0012634, 0.0], [0.0141706, -0.0128374, 0.0073007, 0.9997905, 0.0, 0.0012634, 0.0], [0.0158439, -0.0064684, 0.0036925, 0.9998468, 0.0, 0.0012634, 0.0], [0.0174991, -0.0, 0.0, 0.9998469, 0.0, 0.0012634, 0.0]],
            "Head": [[0.0137996, 0.0, 0.0, 0.9999048, 0.0, 0.0050091, 0.0], [0.0124934, 0.0143153, -0.0034426, 0.9998136, 0.0, 0.0050091, -0.0], [0.0106886, 0.0283936, -0.0067771, 0.9995167, -0.0, 0.0050091, 0.0], [0.0084246, 0.0419947, -0.0099299, 0.999033, -0.0, 0.0050091, -0.0], [0.0057532, 0.0548863, -0.0128351, 0.9983935, -0.0, 0.0050091, -0.0], [0.0027365, 0.0668484, -0.015436, 0.99764, -0.0, 0.0050091, 0.0], [-0.0005553, 0.0776767, -0.0176871, 0.9968215, -0.0, 0.0050091, 0.0], [-0.004047, 0.0871867, -0.0195542, 0.9959918, -0.0, 0.0050091, -0.0], [-0.0076605, 0.0952163, -0.0210152, 0.9952053, -0.0, 0.0050091, -0.0], [-0.0113178, 0.1016281, -0.0220596, 0.9945135, 0.0, 0.0050091, 0.0], [-0.0149433, 0.106312, -0.0226871, 0.9939617, -0.0, 0.0050091, -0.0], [-0.0184658, 0.1091867, -0.0229067, 0.9935857, 0.0, 0.0050091, 0.0], [-0.0218205, 0.1102008, -0.0227348, 0.9934097, -0.0, 0.0050091, 0.0], [-0.0249498, 0.1093338, -0.0221936, 0.9934441, 0.0, 0.0050091, 0.0], [-0.0278045, 0.1065967, -0.0213095, 0.993685, 0.0, 0.0050091, -0.0], [-0.0303438, 0.1020315, -0.0201111, 0.9941149, -0.0, 0.0050091, -0.0], [-0.0325357, 0.0957119, -0.0186285, 0.9947028, -0.0, 0.0050091, -0.0], [-0.0343566, 0.0877415, -0.0168917, 0.9954073, 0.0, 0.0050091, -0.0], [-0.0357906, 0.0782534, -0.0149303, 0.996179, 0.0, 0.0050091, 0.0], [-0.0368293, 0.067408, -0.0127729, 0.9969637, -0.0, 0.0050091, 0.0], [-0.0374704, 0.0553905, -0.0104472, 0.9977067, -0.0, 0.0050091, -0.0], [-0.0377173, 0.0424085, -0.0079801, 0.9983563, -0.0, 0.0050091, -0.0], [-0.0375781, 0.0286877, -0.0053984, 0.9988673, -0.0, 0.0050091, 0.0], [-0.0370647, 0.0144683, -0.002729, 0.9992045, 0.0, 0.0050091, 0.0], [-0.0361921, 0.0, -0.0, 0.9993448, 0.0, 0.0050091, 0.0], [-0.0349778, -0.0144625, 0.0027593, 0.9992797, -0.0, 0.0050091, 0.0], [-0.0334414, -0.0286651, 0.0055171, 0.9990143, -0.0, 0.0050091, 0.0], [-0.0316038, -0.0423588, 0.0082396, 0.9985685, 0.0, 0.0050091, -0.0], [-0.0294876, -0.0553052, 0.0108899, 0.9979746, -0.0, 0.0050091, -0.0], [-0.0271171, -0.0672803, 0.0134288, 0.9972752, -0.0, 0.0050091, 0.0], [-0.0245181, -0.0780795, 0.0158147, 0.9965201, -0.0, 0.0050091, -0.0], [-0.0217188, -0.08752, 0.0180041, 0.9957632, -0.0, 0.0050091, 0.0], [-0.01875, -0.0954445, 0.0199529, 0.9950581, -0.0, 0.0050091, -0.0], [-0.0156459, -0.1017231, 0.0216171, 0.9944548, 0.0, 0.0050091, -0.0], [-0.0124445, -0.1062547, 0.0229543, 0.9939961, 0.0, 0.0050091, 0.0], [-0.0091882, -0.108968, 0.0239251, 0.9937148, -0.0, 0.0050091, 0.0], [-0.0059238, -0.109823, 0.024495, 0.9936317, 0.0, 0.0050091, -0.0], [-0.0027028, -0.1088095, 0.0246358, 0.9937537, -0.0, 0.0050091, 0.0], [0.0004194, -0.1059487, 0.0243274, 0.9940739, 0.0, 0.0050091, 0.0], [0.0033839, -0.1012909, 0.0235594, 0.9945721, -0.0, 0.0050091, 0.0], [0.0061297, -0.094916, 0.0223325, 0.9952159, 0.0, 0.0050091, 0.0], [0.0085957, -0.0869315, 0.0206593, 0.995963, -0.0, 0.0050091, 0.0], [0.0107222, -0.0774717, 0.0185647, 0.9967641, 0.0, 0.0050091, -0.0], [0.0124535, -0.0666949, 0.0160864, 0.997566, -0.0, 0.0050091, 0.0], [0.0137401, -0.0547819, 0.0132738, 0.9983156, -0.0, 0.0050091, -0.0], [0.0145414, -0.0419331, 0.0101868, 0.9989626, -0.0, 0.0050091, -0.0], [0.0148276, -0.0283653, 0.0068946, 0.9994639, -0.0, 0.0050091, 0.0], [0.0145814, -0.014308, 0.0034725, 0.9997853, -0.0, 0.0050091, 0.0], [0.0137996, -0.0, 0.0, 0.9999048, -0.0, 0.0050091, 0.0]],
            "Arm.L": [[-0.9431271, -0.2446871, -0.2236202, 0.0251696, 0.0023272, 0.0041891, -0.0], [-0.9430295, -0.2438111, -0.2245397, 0.0288724, 0.0023272, 0.0041891, -0.0], [-0.9429194, -0.2429462, -0.2254401, 0.0325115, 0.0023272, 0.004189, -0.0], [-0.9428, -0.2421075, -0.2263061, 0.0360244, 0.0023272, 0.0041891, -0.0], [-0.942675, -0.2413096, -0.2271236, 0.0393509, 0.0023272, 0.004189, -0.0], [-0.9425486, -0.2405672, -0.2278789, 0.0424345, 0.0023272, 0.0041891, -0.0], [-0.9424259, -0.2398934, -0.2285598, 0.0452224, 0.0023272, 0.004189, -0.0], [-0.9423115, -0.2393007, -0.2291553, 0.0476667, 0.0023272, 0.004189, -0.0], [-0.9422102, -0.2387999, -0.229656, 0.0497263, 0.0023272, 0.004189, -0.0], [-0.9421264, -0.2384004, -0.2300536, 0.0513657, 0.0023272, 0.004189, -0.0], [-0.9420637, -0.2381095, -0.2303422, 0.052557, 0.0023272, 0.004189, -0.0], [-0.9420249, -0.2379328, -0.2305173, 0.05328, 0.0023272, 0.004189, -0.0], [-0.9420118, -0.2378735, -0.230576, 0.0535223, 0.0023272, 0.004189, -0.0], [-0.9420249, -0.2379328, -0.2305173, 0.05328, 0.0023272, 0.004189, -0.0], [-0.9420637, -0.2381095, -0.2303422, 0.052557, 0.0023272, 0.004189, -0.0], [-0.9421264, -0.2384004, -0.2300536, 0.0513657, 0.0023272, 0.004189, -0.0], [-0.9422102, -0.2387999, -0.229656, 0.0497263, 0.0023272, 0.004189, -0.0], [-0.9423115, -0.2393007, -0.2291553, 0.0476667, 0.0023272, 0.004189, -0.0], [-0.9424259, -0.2398934, -0.2285598, 0.0452224, 0.0023272, 0.004189, -0.0], [-0.9425486, -0.2405672, -0.2278789, 0.0424345, 0.0023272, 0.0041891, -0.0], [-0.942675, -0.2413096, -0.2271236, 0.0393509, 0.0023272, 0.004189, -0.0], [-0.9428, -0.2421075, -0.2263061, 0.0360244, 0.0023272, 0.0041891, -0.0], [-0.9429194, -0.2429462, -0.2254401, 0.0325115, 0.0023272, 0.004189, -0.0], [-0.9430295, -0.2438111, -0.2245397, 0.0288724, 0.0023272, 0.0041891, -0.0], [-0.9431271, -0.2446871, -0.2236202, 0.0251696, 0.0023272, 0.0041891, -0.0], [-0.9432104, -0.2455592, -0.2226973, 0.0214664, 0.0023272, 0.004189, -0.0], [-0.9432783, -0.2464122, -0.2217869, 0.017826, 0.0023272, 0.004189, -0.0], [-0.9433306, -0.2472321, -0.2209047, 0.0143109, 0.0023272, 0.0041891, -0.0], [-0.9433682, -0.2480053, -0.2200664, 0.0109817, 0.0023272, 0.004189, -0.0], [-0.9433927, -0.2487192, -0.2192867, 0.007895, 0.0023272, 0.0041891, -0.0], [-0.9434063, -0.2493623, -0.2185796, 0.0051037, 0.0023272, 0.004189, -0.0], [-0.9434115, -0.2499242, -0.2179579, 0.0026557, 0.0023272, 0.004189, -0.0], [-0.9434109, -0.2503964, -0.217433, 0.0005931, 0.0023272, 0.004189, 0.0], [0.9434073, 0.2507715, 0.2170144, 0.0010491, 0.0023272, 0.0041891, -0.0], [0.9434029, 0.2510434, 0.2167097, 0.0022424, 0.0023272, 0.004189, -0.0], [0.9433995, 0.2512083, 0.2165246, 0.0029668, 0.0023272, 0.004189, -0.0], [0.9433983, 0.2512636, 0.2164626, 0.0032096, 0.0023272, 0.004189, -0.0], [0.9433995, 0.2512083, 0.2165246, 0.0029668, 0.0023272, 0.004189, -0.0], [0.9434029, 0.2510434, 0.2167097, 0.0022424, 0.0023272, 0.004189, -0.0], [0.9434073, 0.2507715, 0.2170144, 0.0010491, 0.0023272, 0.0041891, -0.0], [-0.9434109, -0.2503964, -0.217433, 0.0005931, 0.0023272, 0.004189, 0.0], [-0.9434115, -0.2499242, -0.2179579, 0.0026557, 0.0023272, 0.004189, -0.0], [-0.9434063, -0.2493623, -0.2185796, 0.0051037, 0.0023272, 0.004189, -0.0], [-0.9433927, -0.2487192, -0.2192867, 0.007895, 0.0023272, 0.0041891, -0.0], [-0.9433682, -0.2480053, -0.2200664, 0.0109817, 0.0023272, 0.004189, -0.0], [-0.9433306, -0.2472321, -0.2209047, 0.0143109, 0.0023272, 0.0041891, -0.0], [-0.9432783, -0.2464122, -0.2217869, 0.017826, 0.0023272, 0.004189, -0.0], [-0.9432104, -0.2455592, -0.2226973, 0.0214664, 0.0023272, 0.004189, -0.0], [-0.9431271, -0.2446871, -0.2236202, 0.0251696, 0.0023272, 0.0041891, -0.0]],
            "Hand.L": [[-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352744, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352744, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0]],
            "Arm.R": [[-0.9431271, 0.2446871, 0.2236202, 0.0251696, -0.0023272, 0.0041891, -0.0], [-0.9432104, 0.2455591, 0.2226973, 0.0214664, -0.0023272, 0.004189, -0.0], [-0.9432783, 0.2464122, 0.2217869, 0.017826, -0.0023272, 0.004189, -0.0], [-0.9433306, 0.2472321, 0.2209047, 0.014311, -0.0023272, 0.0041891, -0.0], [-0.9433682, 0.2480053, 0.2200664, 0.0109816, -0.0023272, 0.0041891, -0.0], [-0.9433927, 0.2487192, 0.2192867, 0.007895, -0.0023272, 0.004189, -0.0], [-0.9434063, 0.2493623, 0.2185796, 0.0051037, -0.0023272, 0.004189, -0.0], [-0.9434115, 0.2499243, 0.217958, 0.0026557, -0.0023272, 0.004189, -0.0], [-0.9434109, 0.2503964, 0.2174331, 0.000593, -0.0023272, 0.004189, -0.0], [0.9434074, -0.2507715, -0.2170143, 0.001049, -0.0023272, 0.004189, -0.0], [0.9434029, -0.2510435, -0.2167097, 0.0022424, -0.0023272, 0.004189, 0.0], [0.9433995, -0.2512083, -0.2165246, 0.0029668, -0.0023272, 0.004189, -0.0], [0.9433983, -0.2512635, -0.2164625, 0.0032096, -0.0023272, 0.004189, -0.0], [0.9433995, -0.2512083, -0.2165246, 0.0029668, -0.0023272, 0.004189, -0.0], [0.9434029, -0.2510435, -0.2167097, 0.0022424, -0.0023272, 0.004189, 0.0], [0.9434074, -0.2507715, -0.2170143, 0.001049, -0.0023272, 0.004189, -0.0], [-0.9434109, 0.2503964, 0.2174331, 0.000593, -0.0023272, 0.004189, -0.0], [-0.9434115, 0.2499243, 0.217958, 0.0026557, -0.0023272, 0.004189, -0.0], [-0.9434063, 0.2493623, 0.2185796, 0.0051037, -0.0023272, 0.004189, -0.0], [-0.9433927, 0.2487192, 0.2192867, 0.007895, -0.0023272, 0.004189, -0.0], [-0.9433682, 0.2480053, 0.2200664, 0.0109816, -0.0023272, 0.0041891, -0.0], [-0.9433306, 0.2472321, 0.2209047, 0.014311, -0.0023272, 0.0041891, -0.0], [-0.9432783, 0.2464122, 0.2217869, 0.017826, -0.0023272, 0.004189, -0.0], [-0.9432104, 0.2455591, 0.2226973, 0.0214664, -0.0023272, 0.004189, -0.0], [-0.9431271, 0.2446871, 0.2236202, 0.0251696, -0.0023272, 0.0041891, -0.0], [-0.9430295, 0.2438111, 0.2245397, 0.0288724, -0.0023272, 0.004189, -0.0], [-0.9429194, 0.2429462, 0.2254401, 0.0325115, -0.0023272, 0.004189, -0.0], [-0.9428, 0.2421074, 0.2263061, 0.0360243, -0.0023272, 0.0041891, -0.0], [-0.942675, 0.2413095, 0.2271236, 0.0393509, -0.0023272, 0.004189, -0.0], [-0.9425486, 0.2405672, 0.2278789, 0.0424345, -0.0023272, 0.0041891, -0.0], [-0.9424259, 0.2398934, 0.2285598, 0.0452224, -0.0023272, 0.004189, -0.0], [-0.9423114, 0.2393007, 0.2291554, 0.0476668, -0.0023272, 0.004189, -0.0], [-0.9422102, 0.2387999, 0.229656, 0.0497263, -0.0023272, 0.004189, -0.0], [-0.9421265, 0.2384004, 0.2300536, 0.0513657, -0.0023272, 0.004189, -0.0], [-0.9420637, 0.2381095, 0.2303422, 0.052557, -0.0023272, 0.004189, -0.0], [-0.9420249, 0.2379329, 0.2305172, 0.05328, -0.0023272, 0.004189, -0.0], [-0.9420118, 0.2378735, 0.230576, 0.0535223, -0.0023272, 0.004189, -0.0], [-0.9420249, 0.2379329, 0.2305172, 0.05328, -0.0023272, 0.004189, -0.0], [-0.9420637, 0.2381095, 0.2303422, 0.052557, -0.0023272, 0.004189, -0.0], [-0.9421265, 0.2384004, 0.2300536, 0.0513657, -0.0023272, 0.004189, -0.0], [-0.9422102, 0.2387999, 0.229656, 0.0497263, -0.0023272, 0.004189, -0.0], [-0.9423114, 0.2393007, 0.2291554, 0.0476668, -0.0023272, 0.004189, -0.0], [-0.9424259, 0.2398934, 0.2285598, 0.0452224, -0.0023272, 0.004189, -0.0], [-0.9425486, 0.2405672, 0.2278789, 0.0424345, -0.0023272, 0.0041891, -0.0], [-0.942675, 0.2413095, 0.2271236, 0.0393509, -0.0023272, 0.004189, -0.0], [-0.9428, 0.2421074, 0.2263061, 0.0360243, -0.0023272, 0.0041891, -0.0], [-0.9429194, 0.2429462, 0.2254401, 0.0325115, -0.0023272, 0.004189, -0.0], [-0.9430295, 0.2438111, 0.2245397, 0.0288724, -0.0023272, 0.004189, -0.0], [-0.9431271, 0.2446871, 0.2236202, 0.0251696, -0.0023272, 0.0041891, -0.0]],
            "Hand.R": [[-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352744, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352744, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0]],
            "Rifle_Carry": [[0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0]],
            "Leg.L": [[0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0]],
            "Leg.R": [[-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0]]
          },
          "PanicRun": {
            "Pelvis": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0]],
            "Torso": [[0.1345904, 0.0, 0.0, 0.9909014, 0.0, 0.0012634, 0.0], [0.134195, 0.0229176, -0.0169843, 0.9905443, 0.0, 0.0012634, 0.0], [0.1334046, 0.0396797, -0.0293991, 0.9898305, 0.0, 0.0012634, 0.0], [0.1330096, 0.0458096, -0.0339365, 0.9894738, 0.0, 0.0012634, -0.0], [0.1334046, 0.0396797, -0.0293991, 0.9898305, 0.0, 0.0012634, 0.0], [0.134195, 0.0229176, -0.0169843, 0.9905443, 0.0, 0.0012634, 0.0], [0.1345904, 0.0, -0.0, 0.9909014, 0.0, 0.0012634, 0.0], [0.134195, -0.0229176, 0.0169843, 0.9905443, 0.0, 0.0012634, 0.0], [0.1334046, -0.0396797, 0.0293991, 0.9898305, 0.0, 0.0012634, 0.0], [0.1330096, -0.0458096, 0.0339365, 0.9894738, 0.0, 0.0012634, -0.0], [0.1334046, -0.0396797, 0.0293991, 0.9898305, 0.0, 0.0012634, 0.0], [0.134195, -0.0229176, 0.0169843, 0.9905443, 0.0, 0.0012634, 0.0], [0.1345904, -0.0, 0.0, 0.9909014, 0.0, 0.0012634, 0.0]],
            "Head": [[-0.0596027, 0.2372548, 0.0145858, 0.9695076, 0.0, 0.0050091, -0.0], [-0.0658805, 0.2066957, 0.0011458, 0.9761841, -0.0, 0.0050091, 0.0], [-0.0758692, 0.1209445, -0.012598, 0.9896755, -0.0, 0.0050091, -0.0], [-0.0862656, 0.0021571, -0.0249042, 0.9959585, 0.0, 0.0050091, -0.0], [-0.0954269, -0.1169772, -0.0332057, 0.9879815, -0.0, 0.0050091, -0.0], [-0.102947, -0.2038144, -0.0344108, 0.9729736, -0.0, 0.0050091, 0.0], [-0.1079834, -0.2362293, -0.0264253, 0.9653171, 0.0, 0.0050091, -0.0], [-0.1080756, -0.2064524, -0.0100921, 0.9724172, 0.0, 0.0050091, 0.0], [-0.1005848, -0.1212215, 0.0095707, 0.9874697, 0.0, 0.0050091, -0.0], [-0.0862656, -0.0021571, 0.0249041, 0.9959585, -0.0, 0.0050091, -0.0], [-0.0707001, 0.1177706, 0.0302712, 0.9900582, -0.0, 0.0050091, -0.0], [-0.0607327, 0.205113, 0.0255559, 0.9765179, 0.0, 0.0050091, 0.0], [-0.0596027, 0.2372548, 0.0145858, 0.9695076, -0.0, 0.0050091, -0.0]],
            "Arm.L": [[0.4636381, 0.2244723, -0.2737691, 0.8122207, 0.0023272, 0.004189, 0.0], [0.544685, 0.2441303, -0.1972363, 0.7776995, 0.0023272, 0.004189, 0.0], [0.5982322, 0.2638609, -0.1389795, 0.7437609, 0.0023272, 0.004189, -0.0], [0.616514, 0.2721261, -0.117617, 0.7293997, 0.0023272, 0.004189, 0.0], [0.5982322, 0.2638609, -0.1389795, 0.7437609, 0.0023272, 0.004189, -0.0], [0.544685, 0.2441303, -0.1972363, 0.7776995, 0.0023272, 0.004189, 0.0], [0.4636381, 0.2244723, -0.2737691, 0.8122207, 0.0023272, 0.004189, 0.0], [0.3745459, 0.2131705, -0.342696, 0.8347654, 0.0023272, 0.0041891, 0.0], [0.3049123, 0.2094783, -0.3861278, 0.8450164, 0.0023272, 0.0041891, -0.0], [0.2785932, 0.208901, -0.4002658, 0.8476636, 0.0023272, 0.0041891, 0.0], [0.3049123, 0.2094783, -0.3861278, 0.8450164, 0.0023272, 0.0041891, -0.0], [0.3745459, 0.2131705, -0.342696, 0.8347654, 0.0023272, 0.0041891, 0.0], [0.4636381, 0.2244723, -0.2737691, 0.8122207, 0.0023272, 0.004189, 0.0]],
            "Hand.L": [[-0.0476385, -0.141935, 0.1352744, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352744, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352744, 0.9794314, -0.0, 0.0031526, -0.0]],
            "Arm.R": [[0.4636381, -0.2244723, 0.2737691, 0.8122207, -0.0023272, 0.004189, 0.0], [0.3745459, -0.2131705, 0.342696, 0.8347654, -0.0023272, 0.0041891, 0.0], [0.3049123, -0.2094783, 0.3861278, 0.8450164, -0.0023272, 0.0041891, -0.0], [0.2785932, -0.208901, 0.4002658, 0.8476636, -0.0023272, 0.0041891, 0.0], [0.3049123, -0.2094783, 0.3861278, 0.8450164, -0.0023272, 0.0041891, -0.0], [0.3745459, -0.2131705, 0.342696, 0.8347654, -0.0023272, 0.0041891, 0.0], [0.4636381, -0.2244723, 0.2737691, 0.8122207, -0.0023272, 0.004189, 0.0], [0.544685, -0.2441303, 0.1972363, 0.7776995, -0.0023272, 0.004189, 0.0], [0.5982322, -0.2638609, 0.1389795, 0.7437609, -0.0023272, 0.004189, -0.0], [0.616514, -0.2721261, 0.117617, 0.7293997, -0.0023272, 0.004189, 0.0], [0.5982322, -0.2638609, 0.1389795, 0.7437609, -0.0023272, 0.004189, -0.0], [0.544685, -0.2441303, 0.1972363, 0.7776995, -0.0023272, 0.004189, 0.0], [0.4636381, -0.2244723, 0.2737691, 0.8122207, -0.0023272, 0.004189, 0.0]],
            "Hand.R": [[-0.0476385, 0.141935, -0.1352744, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352744, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352744, 0.9794314, 0.0, 0.0031526, -0.0]],
            "Rifle_Carry": [[-0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0]],
            "Leg.L": [[0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [-0.9785215, -0.007339, 0.001545, 0.2060085, 0.0016402, -0.0001077, 0.0], [-0.9360815, -0.0070207, 0.0026378, 0.3517032, 0.0016402, -0.0001077, 0.0], [-0.9150904, -0.0068633, 0.0030238, 0.4031789, 0.0016402, -0.0001077, 0.0], [-0.9360815, -0.0070207, 0.0026378, 0.3517032, 0.0016402, -0.0001077, 0.0], [-0.9785215, -0.007339, 0.001545, 0.2060085, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9785215, 0.0073391, 0.0015452, 0.2060085, 0.0016402, -0.0001077, 0.0], [0.9360815, 0.0070208, 0.0026379, 0.3517032, 0.0016402, -0.0001077, 0.0], [0.9150905, 0.0068633, 0.003024, 0.4031788, 0.0016402, -0.0001077, 0.0], [0.9360815, 0.0070208, 0.0026379, 0.3517032, 0.0016402, -0.0001077, 0.0], [0.9785215, 0.0073391, 0.0015452, 0.2060085, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0]],
            "Leg.R": [[-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [0.9785215, -0.007339, -0.001545, 0.2060085, -0.0016402, -0.0001077, -0.0], [0.9360815, -0.0070207, -0.0026378, 0.3517032, -0.0016402, -0.0001077, -0.0], [0.9150904, -0.0068633, -0.0030238, 0.4031789, -0.0016402, -0.0001077, -0.0], [0.9360815, -0.0070207, -0.0026378, 0.3517032, -0.0016402, -0.0001077, -0.0], [0.9785215, -0.007339, -0.001545, 0.2060085, -0.0016402, -0.0001077, -0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9785215, 0.0073391, -0.0015452, 0.2060085, -0.0016402, -0.0001077, -0.0], [-0.9360815, 0.0070208, -0.0026379, 0.3517032, -0.0016402, -0.0001077, -0.0], [-0.9150905, 0.0068633, -0.003024, 0.4031788, -0.0016402, -0.0001077, -0.0], [-0.9360815, 0.0070208, -0.0026379, 0.3517032, -0.0016402, -0.0001077, -0.0], [-0.9785215, 0.0073391, -0.0015452, 0.2060085, -0.0016402, -0.0001077, -0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0]]
          },
          "ZombieChase": {
            "Pelvis": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0]],
            "Torso": [[0.1937666, 0.0, 0.0, 0.9810477, 0.0, 0.0012634, 0.0], [0.1935227, 0.0167306, -0.0140294, 0.9808528, 0.0, 0.0012634, 0.0], [0.1929345, 0.0309062, -0.0259117, 0.9803824, 0.0, 0.0012634, 0.0], [0.1923465, 0.0403706, -0.0338407, 0.9799122, 0.0, 0.0012634, 0.0], [0.192103, 0.0436922, -0.0366223, 0.9797174, 0.0, 0.0012634, 0.0], [0.1923465, 0.0403706, -0.0338407, 0.9799122, 0.0, 0.0012634, 0.0], [0.1929345, 0.0309062, -0.0259117, 0.9803824, 0.0, 0.0012634, 0.0], [0.1935227, 0.0167306, -0.0140294, 0.9808528, 0.0, 0.0012634, 0.0], [0.1937666, 0.0, -0.0, 0.9810477, 0.0, 0.0012634, 0.0], [0.1935227, -0.0167306, 0.0140294, 0.9808528, 0.0, 0.0012634, 0.0], [0.1929345, -0.0309062, 0.0259117, 0.9803824, 0.0, 0.0012634, 0.0], [0.1923465, -0.0403706, 0.0338407, 0.9799122, 0.0, 0.0012634, 0.0], [0.192103, -0.0436922, 0.0366223, 0.9797174, 0.0, 0.0012634, 0.0], [0.1923465, -0.0403706, 0.0338407, 0.9799122, 0.0, 0.0012634, 0.0], [0.1929345, -0.0309062, 0.0259117, 0.9803824, 0.0, 0.0012634, 0.0], [0.1935227, -0.0167306, 0.0140294, 0.9808528, 0.0, 0.0012634, 0.0], [0.1937666, -0.0, 0.0, 0.9810477, 0.0, 0.0012634, 0.0]],
            "Head": [[-0.0996345, 0.0, 0.0, 0.9950241, 0.0, 0.0050091, -0.0], [-0.101802, 0.0371281, -0.0058212, 0.9940946, -0.0, 0.0050091, 0.0], [-0.1078396, 0.0686152, -0.0103601, 0.9917436, -0.0, 0.0050091, -0.0], [-0.1165159, 0.0896965, -0.0127776, 0.9890477, 0.0, 0.0050091, -0.0], [-0.126229, 0.0971876, -0.0128874, 0.9871448, -0.0, 0.0050091, -0.0], [-0.1354181, 0.0899246, -0.0110591, 0.9866374, 0.0, 0.0050091, -0.0], [-0.1428283, 0.0689385, -0.0079282, 0.9873119, -0.0, 0.0050091, -0.0], [-0.1475982, 0.0373573, -0.0041005, 0.9883331, 0.0, 0.0050091, 0.0], [-0.1492404, 0.0, -0.0, 0.988801, 0.0, 0.0050091, -0.0], [-0.1475982, -0.0373573, 0.0041005, 0.9883331, -0.0, 0.0050091, 0.0], [-0.1428283, -0.0689385, 0.0079282, 0.9873119, 0.0, 0.0050091, -0.0], [-0.1354181, -0.0899246, 0.0110591, 0.9866374, -0.0, 0.0050091, -0.0], [-0.126229, -0.0971876, 0.0128874, 0.9871448, 0.0, 0.0050091, -0.0], [-0.1165159, -0.0896965, 0.0127776, 0.9890477, -0.0, 0.0050091, -0.0], [-0.1078396, -0.0686152, 0.0103601, 0.9917436, 0.0, 0.0050091, -0.0], [-0.101802, -0.0371281, 0.0058212, 0.9940946, 0.0, 0.0050091, 0.0], [-0.0996345, -0.0, 0.0, 0.9950241, 0.0, 0.0050091, -0.0]],
            "Arm.L": [[0.7099802, 0.3527311, -0.0266416, 0.608933, 0.0023272, 0.0041891, -0.0], [0.7039043, 0.3530024, -0.0295229, 0.6156595, 0.0023272, 0.004189, -0.0], [0.6862548, 0.3535995, -0.0377126, 0.6345074, 0.0023272, 0.004189, 0.0], [0.6589032, 0.3540082, -0.0499155, 0.6618409, 0.0023272, 0.0041891, -0.0], [0.6252505, 0.3537418, -0.0642027, 0.6926808, 0.0023272, 0.004189, -0.0], [0.5901673, 0.3526653, -0.0783432, 0.7219363, 0.0023272, 0.0041891, -0.0], [0.5593646, 0.3511215, -0.0901917, 0.7454464, 0.0023272, 0.004189, -0.0], [0.5382668, 0.349768, -0.0980272, 0.7604746, 0.0023272, 0.0041891, -0.0], [0.5307639, 0.3492317, -0.1007618, 0.7656199, 0.0023272, 0.004189, 0.0], [0.5382668, 0.3497681, -0.0980272, 0.7604746, 0.0023272, 0.004189, -0.0], [0.5593646, 0.3511215, -0.0901918, 0.7454464, 0.0023272, 0.004189, 0.0], [0.5901673, 0.3526655, -0.0783432, 0.7219362, 0.0023272, 0.0041891, -0.0], [0.6252506, 0.3537419, -0.0642027, 0.6926807, 0.0023272, 0.004189, -0.0], [0.6589032, 0.3540081, -0.0499155, 0.661841, 0.0023272, 0.0041891, -0.0], [0.6862548, 0.3535995, -0.0377126, 0.6345074, 0.0023272, 0.004189, -0.0], [0.7039043, 0.3530025, -0.029523, 0.6156595, 0.0023272, 0.004189, -0.0], [0.7099802, 0.3527311, -0.0266416, 0.608933, 0.0023272, 0.0041891, -0.0]],
            "Hand.L": [[-0.0476385, -0.141935, 0.1352744, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352744, 0.9794315, -0.0, 0.0031526, -0.0]],
            "Arm.R": [[0.5307639, -0.3492317, 0.1007618, 0.7656199, -0.0023272, 0.004189, 0.0], [0.5382668, -0.3497681, 0.0980272, 0.7604746, -0.0023272, 0.004189, -0.0], [0.5593646, -0.3511215, 0.0901918, 0.7454464, -0.0023272, 0.004189, 0.0], [0.5901673, -0.3526655, 0.0783432, 0.7219362, -0.0023272, 0.0041891, -0.0], [0.6252506, -0.3537419, 0.0642027, 0.6926807, -0.0023272, 0.004189, -0.0], [0.6589032, -0.3540081, 0.0499155, 0.661841, -0.0023272, 0.0041891, -0.0], [0.6862548, -0.3535995, 0.0377126, 0.6345074, -0.0023272, 0.004189, -0.0], [0.7039043, -0.3530025, 0.029523, 0.6156595, -0.0023272, 0.004189, -0.0], [0.7099802, -0.3527311, 0.0266416, 0.608933, -0.0023272, 0.0041891, -0.0], [0.7039043, -0.3530024, 0.0295229, 0.6156595, -0.0023272, 0.004189, -0.0], [0.6862548, -0.3535995, 0.0377126, 0.6345074, -0.0023272, 0.004189, 0.0], [0.6589032, -0.3540082, 0.0499155, 0.6618409, -0.0023272, 0.0041891, -0.0], [0.6252505, -0.3537418, 0.0642027, 0.6926808, -0.0023272, 0.004189, -0.0], [0.5901673, -0.3526653, 0.0783432, 0.7219363, -0.0023272, 0.0041891, -0.0], [0.5593646, -0.3511215, 0.0901917, 0.7454464, -0.0023272, 0.004189, -0.0], [0.5382668, -0.349768, 0.0980272, 0.7604746, -0.0023272, 0.0041891, -0.0], [0.5307639, -0.3492317, 0.1007618, 0.7656199, -0.0023272, 0.004189, 0.0]],
            "Hand.R": [[-0.0476385, 0.1419351, -0.1352745, 0.9794315, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352744, 0.9794315, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794315, 0.0, 0.0031526, 0.0]],
            "Rifle_Carry": [[0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0]],
            "Leg.L": [[0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [-0.9929435, -0.0074472, 0.0008876, 0.1183506, 0.0016402, -0.0001077, -0.0], [-0.9760436, -0.0073204, 0.0016308, 0.2174458, 0.0016402, -0.0001077, 0.0], [-0.9592393, -0.0071944, 0.0021187, 0.2824955, 0.0016402, -0.0001077, 0.0], [-0.9523067, -0.0071424, 0.0022878, 0.3050502, 0.0016402, -0.0001077, 0.0], [-0.9592393, -0.0071944, 0.0021187, 0.2824955, 0.0016402, -0.0001077, 0.0], [-0.9760436, -0.0073204, 0.0016308, 0.2174458, 0.0016402, -0.0001077, 0.0], [-0.9929435, -0.0074472, 0.0008876, 0.1183506, 0.0016402, -0.0001077, -0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9929435, 0.0074472, 0.0008877, 0.1183507, 0.0016402, -0.0001077, -0.0], [0.9760436, 0.0073205, 0.0016309, 0.2174457, 0.0016402, -0.0001077, 0.0], [0.9592394, 0.0071945, 0.0021188, 0.2824953, 0.0016402, -0.0001077, 0.0], [0.9523067, 0.0071425, 0.002288, 0.3050502, 0.0016402, -0.0001077, 0.0], [0.9592394, 0.0071945, 0.0021188, 0.2824953, 0.0016402, -0.0001077, 0.0], [0.9760436, 0.0073205, 0.0016309, 0.2174457, 0.0016402, -0.0001077, 0.0], [0.9929435, 0.0074472, 0.0008877, 0.1183507, 0.0016402, -0.0001077, -0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0]],
            "Leg.R": [[-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [0.9929435, -0.0074472, -0.0008876, 0.1183506, -0.0016402, -0.0001077, 0.0], [0.9760436, -0.0073204, -0.0016308, 0.2174458, -0.0016402, -0.0001077, -0.0], [0.9592393, -0.0071944, -0.0021187, 0.2824955, -0.0016402, -0.0001077, -0.0], [0.9523067, -0.0071424, -0.0022878, 0.3050502, -0.0016402, -0.0001077, -0.0], [0.9592393, -0.0071944, -0.0021187, 0.2824955, -0.0016402, -0.0001077, -0.0], [0.9760436, -0.0073204, -0.0016308, 0.2174458, -0.0016402, -0.0001077, -0.0], [0.9929435, -0.0074472, -0.0008876, 0.1183506, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9929435, 0.0074472, -0.0008877, 0.1183507, -0.0016402, -0.0001077, 0.0], [-0.9760436, 0.0073205, -0.0016309, 0.2174457, -0.0016402, -0.0001077, -0.0], [-0.9592394, 0.0071945, -0.0021188, 0.2824953, -0.0016402, -0.0001077, -0.0], [-0.9523067, 0.0071425, -0.002288, 0.3050502, -0.0016402, -0.0001077, -0.0], [-0.9592394, 0.0071945, -0.0021188, 0.2824953, -0.0016402, -0.0001077, -0.0], [-0.9760436, 0.0073205, -0.0016309, 0.2174457, -0.0016402, -0.0001077, -0.0], [-0.9929435, 0.0074472, -0.0008877, 0.1183507, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0]]
          }
        },
        "Officer_Story": {
          "Celebrate": {
            "Pelvis": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0]],
            "Torso": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0012634, -0.0], [-0.0098061, 0.0098061, -0.0052693, 0.99989, 0.0, 0.0012634, -0.0], [-0.0193298, 0.0193298, -0.0101537, 0.9995747, 0.0, 0.0012634, 0.0], [-0.0281851, 0.0281852, -0.0144944, 0.9991001, 0.0, 0.0012634, 0.0], [-0.0360061, 0.0360061, -0.0181707, 0.9985374, 0.0, 0.0012634, -0.0], [-0.0424642, 0.0424642, -0.021097, 0.9979722, 0.0, 0.0012634, -0.0], [-0.0472852, 0.0472852, -0.0232181, 0.9974914, 0.0, 0.0012634, -0.0], [-0.0502633, 0.0502633, -0.0245015, 0.9971694, 0.0, 0.0012634, 0.0], [-0.0512704, 0.0512704, -0.0249309, 0.9970562, 0.0, 0.0012634, 0.0], [-0.0502633, 0.0502633, -0.0245015, 0.9971694, 0.0, 0.0012634, 0.0], [-0.0472852, 0.0472852, -0.0232181, 0.9974914, 0.0, 0.0012634, -0.0], [-0.0424642, 0.0424642, -0.021097, 0.9979722, 0.0, 0.0012634, -0.0], [-0.0360061, 0.0360061, -0.0181707, 0.9985374, 0.0, 0.0012634, -0.0], [-0.0281851, 0.0281852, -0.0144944, 0.9991001, 0.0, 0.0012634, -0.0], [-0.0193298, 0.0193298, -0.0101537, 0.9995747, 0.0, 0.0012634, -0.0], [-0.0098061, 0.0098061, -0.0052693, 0.99989, 0.0, 0.0012634, 0.0], [0.0, 0.0, -0.0, 1.0, 0.0, 0.0012634, 0.0], [0.0097014, -0.0097014, 0.0054596, 0.999891, 0.0, 0.0012634, 0.0], [0.0189271, -0.0189271, 0.0108858, 0.9995825, 0.0, 0.0012634, -0.0], [0.0273368, -0.0273368, 0.0160372, 0.9991238, 0.0, 0.0012634, -0.0], [0.0346323, -0.0346323, 0.0206692, 0.998586, 0.0, 0.0012634, -0.0], [0.0405653, -0.0405653, 0.0245508, 0.9980512, 0.0, 0.0012634, -0.0], [0.0449416, -0.0449416, 0.0274815, 0.9975998, 0.0, 0.0012634, -0.0], [0.0476225, -0.0476225, 0.0293056, 0.997299, 0.0, 0.0012634, 0.0], [0.0485253, -0.0485253, 0.0299248, 0.9971936, 0.0, 0.0012634, 0.0], [0.0476225, -0.0476225, 0.0293056, 0.997299, 0.0, 0.0012634, 0.0], [0.0449416, -0.0449416, 0.0274815, 0.9975998, 0.0, 0.0012634, -0.0], [0.0405653, -0.0405653, 0.0245508, 0.9980512, 0.0, 0.0012634, -0.0], [0.0346323, -0.0346323, 0.0206692, 0.998586, 0.0, 0.0012634, -0.0], [0.0273368, -0.0273368, 0.0160372, 0.9991238, 0.0, 0.0012634, 0.0], [0.0189271, -0.0189271, 0.0108858, 0.9995825, 0.0, 0.0012634, 0.0], [0.0097014, -0.0097014, 0.0054596, 0.999891, 0.0, 0.0012634, -0.0], [0.0, -0.0, 0.0, 1.0, 0.0, 0.0012634, -0.0]],
            "Head": [[0.0249271, 0.0749063, -0.001873, 0.9968772, 0.0, 0.0050091, 0.0], [0.0303159, 0.0733073, -0.0071222, 0.9968231, -0.0, 0.0050091, 0.0], [0.0345872, 0.0688519, -0.0119844, 0.9969551, 0.0, 0.0050091, 0.0], [0.0376119, 0.061733, -0.016254, 0.9972513, -0.0, 0.0050091, -0.0], [0.039295, 0.0522456, -0.0197731, 0.9976649, 0.0, 0.0050091, -0.0], [0.0395762, 0.0407718, -0.0224363, 0.9981323, 0.0, 0.0050091, -0.0], [0.0384324, 0.0277646, -0.0241901, 0.9985825, -0.0, 0.0050091, -0.0], [0.0358812, 0.0137285, -0.0250287, 0.9989483, -0.0, 0.0050091, 0.0], [0.0319845, -0.0007998, -0.0249846, 0.9991757, 0.0, 0.0050091, -0.0], [0.0268526, -0.0152715, -0.0241183, 0.9992318, 0.0, 0.0050091, 0.0], [0.0206448, -0.0291455, -0.0225071, 0.9991085, 0.0, 0.0050091, -0.0], [0.0135694, -0.0419075, -0.0202359, 0.9988244, 0.0, 0.0050091, 0.0], [0.005879, -0.0530866, -0.0173893, 0.9984212, 0.0, 0.0050091, -0.0], [-0.0021368, -0.0622718, -0.0140492, 0.9979581, -0.0, 0.0050091, -0.0], [-0.010162, -0.0691247, -0.0102947, 0.9975032, -0.0, 0.0050091, 0.0], [-0.0178677, -0.0733905, -0.0062064, 0.997124, -0.0, 0.0050091, 0.0], [-0.0249271, -0.0749063, -0.001873, 0.9968772, -0.0, 0.0050091, -0.0], [-0.0310324, -0.0736066, 0.0026013, 0.9968011, 0.0, 0.0050091, -0.0], [-0.0359111, -0.0695264, 0.0070917, 0.9969083, 0.0, 0.0050091, -0.0], [-0.0393417, -0.0628019, 0.011449, 0.9971846, -0.0, 0.0050091, 0.0], [-0.0411675, -0.0536681, 0.015502, 0.9975894, -0.0, 0.0050091, 0.0], [-0.0413065, -0.0424533, 0.0190641, 0.9980621, -0.0, 0.0050091, -0.0], [-0.039757, -0.0295708, 0.0219454, 0.9985306, 0.0, 0.0050091, 0.0], [-0.0365982, -0.015506, 0.0239682, 0.9989222, 0.0, 0.0050091, -0.0], [-0.0319845, -0.0007998, 0.0249846, 0.9991757, -0.0, 0.0050091, -0.0], [-0.0261354, 0.013972, 0.0248936, 0.9992507, -0.0, 0.0050091, 0.0], [-0.0193195, 0.0282223, 0.0236545, 0.999135, -0.0, 0.0050091, 0.0], [-0.0118379, 0.0413792, 0.0212952, 0.9988464, -0.0, 0.0050091, -0.0], [-0.004005, 0.0529119, 0.017914, 0.9984305, -0.0, 0.0050091, 0.0], [0.0038679, 0.0623552, 0.0136743, 0.9979528, -0.0, 0.0050091, 0.0], [0.0114867, 0.0693319, 0.0087922, 0.9974888, 0.0, 0.0050091, -0.0], [0.0185845, 0.0735683, 0.0035201, 0.9971108, 0.0, 0.0050091, 0.0], [0.0249271, 0.0749063, -0.001873, 0.9968772, -0.0, 0.0050091, 0.0]],
            "Arm.L": [[0.9379014, 0.2697909, 0.1867198, 0.112648, 0.0023272, 0.004189, 0.0], [0.9362216, 0.273228, 0.1840233, 0.1223563, 0.0023272, 0.004189, -0.0], [0.9306219, 0.2830372, 0.1760705, 0.151103, 0.0023272, 0.004189, -0.0], [0.9196049, 0.2976559, 0.1632086, 0.1977139, 0.0023272, 0.0041891, -0.0], [0.9012445, 0.3143991, 0.1457855, 0.260112, 0.0023272, 0.004189, -0.0], [0.8738676, 0.3296642, 0.1238047, 0.3351856, 0.0023272, 0.004189, 0.0], [0.8366518, 0.3396342, 0.0966139, 0.4187222, 0.0023272, 0.0041891, -0.0], [0.7898845, 0.3414218, 0.0629673, 0.5055185, 0.0023272, 0.004189, -0.0], [0.73485, 0.3341694, 0.0217227, 0.5897919, 0.0023272, 0.004189, -0.0], [0.6735972, 0.3194418, -0.0270237, 0.6659532, 0.0023272, 0.004189, -0.0], [0.6088504, 0.3005854, -0.0810727, 0.7296416, 0.0023272, 0.004189, 0.0], [0.5440339, 0.2813796, -0.1362462, 0.778646, 0.0023272, 0.004189, 0.0], [0.4831519, 0.2647328, -0.1875372, 0.81321, 0.0023272, 0.004189, -0.0], [0.4303988, 0.2520914, -0.2305561, 0.8354943, 0.0023272, 0.004189, -0.0], [0.3896267, 0.2436383, -0.262424, 0.8485076, 0.0023272, 0.0041891, 0.0], [0.3638769, 0.2389136, -0.2817883, 0.8550493, 0.0023272, 0.0041891, 0.0], [0.3550748, 0.2374075, -0.2882581, 0.8570104, 0.0023272, 0.004189, 0.0], [0.363877, 0.2389137, -0.2817884, 0.8550492, 0.0023272, 0.004189, -0.0], [0.3896267, 0.2436383, -0.262424, 0.8485076, 0.0023272, 0.004189, 0.0], [0.4303987, 0.2520913, -0.2305562, 0.8354943, 0.0023272, 0.004189, 0.0], [0.4831519, 0.2647328, -0.1875372, 0.81321, 0.0023272, 0.004189, -0.0], [0.5440339, 0.2813796, -0.1362464, 0.7786459, 0.0023272, 0.004189, 0.0], [0.6088504, 0.3005854, -0.0810726, 0.7296416, 0.0023272, 0.004189, -0.0], [0.6735972, 0.3194418, -0.0270236, 0.6659531, 0.0023272, 0.004189, 0.0], [0.7348499, 0.3341694, 0.0217227, 0.5897921, 0.0023272, 0.004189, -0.0], [0.7898844, 0.3414218, 0.0629672, 0.5055186, 0.0023272, 0.0041891, -0.0], [0.8366519, 0.3396341, 0.0966138, 0.4187222, 0.0023272, 0.004189, -0.0], [0.8738675, 0.3296642, 0.1238048, 0.3351858, 0.0023272, 0.004189, -0.0], [0.9012445, 0.314399, 0.1457855, 0.260112, 0.0023272, 0.004189, -0.0], [0.9196049, 0.2976559, 0.1632087, 0.1977139, 0.0023272, 0.004189, -0.0], [0.9306219, 0.2830372, 0.1760705, 0.151103, 0.0023272, 0.004189, -0.0], [0.9362216, 0.273228, 0.1840233, 0.1223562, 0.0023272, 0.004189, -0.0], [0.9379014, 0.2697909, 0.1867198, 0.112648, 0.0023272, 0.004189, 0.0]],
            "Hand.L": [[-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352744, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476386, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352744, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0]],
            "Arm.R": [[0.9379014, -0.2697909, -0.1867198, 0.112648, -0.0023272, 0.004189, 0.0], [0.9362216, -0.273228, -0.1840233, 0.1223563, -0.0023272, 0.004189, -0.0], [0.9306219, -0.2830372, -0.1760705, 0.151103, -0.0023272, 0.004189, -0.0], [0.9196048, -0.2976559, -0.1632087, 0.197714, -0.0023272, 0.004189, -0.0], [0.9012445, -0.314399, -0.1457855, 0.260112, -0.0023272, 0.004189, -0.0], [0.8738675, -0.3296642, -0.1238048, 0.3351858, -0.0023272, 0.004189, -0.0], [0.8366517, -0.3396342, -0.0966138, 0.4187224, -0.0023272, 0.0041891, -0.0], [0.7898844, -0.3414218, -0.0629672, 0.5055186, -0.0023272, 0.004189, -0.0], [0.73485, -0.3341693, -0.0217228, 0.589792, -0.0023272, 0.004189, -0.0], [0.6735972, -0.3194418, 0.0270237, 0.6659532, -0.0023272, 0.004189, -0.0], [0.6088505, -0.3005854, 0.0810727, 0.7296414, -0.0023272, 0.0041891, 0.0], [0.5440339, -0.2813797, 0.1362463, 0.7786459, -0.0023272, 0.004189, -0.0], [0.4831519, -0.2647329, 0.1875372, 0.81321, -0.0023272, 0.004189, -0.0], [0.4303989, -0.2520914, 0.2305561, 0.8354943, -0.0023272, 0.004189, -0.0], [0.3896267, -0.2436384, 0.262424, 0.8485075, -0.0023272, 0.004189, 0.0], [0.363877, -0.2389138, 0.2817883, 0.8550492, -0.0023272, 0.004189, -0.0], [0.3550748, -0.2374075, 0.2882581, 0.8570104, -0.0023272, 0.004189, 0.0], [0.363877, -0.2389137, 0.2817884, 0.8550492, -0.0023272, 0.004189, 0.0], [0.3896267, -0.2436383, 0.262424, 0.8485076, -0.0023272, 0.0041891, -0.0], [0.4303988, -0.2520913, 0.2305561, 0.8354943, -0.0023272, 0.004189, 0.0], [0.4831519, -0.2647329, 0.1875372, 0.81321, -0.0023272, 0.004189, -0.0], [0.5440339, -0.2813795, 0.1362463, 0.778646, -0.0023272, 0.004189, 0.0], [0.6088503, -0.3005854, 0.0810726, 0.7296416, -0.0023272, 0.004189, -0.0], [0.6735972, -0.3194418, 0.0270236, 0.6659532, -0.0023272, 0.004189, 0.0], [0.7348499, -0.3341694, -0.0217228, 0.5897921, -0.0023272, 0.004189, -0.0], [0.7898844, -0.3414218, -0.0629672, 0.5055185, -0.0023272, 0.004189, -0.0], [0.8366518, -0.3396342, -0.0966139, 0.4187221, -0.0023272, 0.004189, -0.0], [0.8738675, -0.3296642, -0.1238048, 0.3351858, -0.0023272, 0.004189, 0.0], [0.9012445, -0.3143992, -0.1457855, 0.2601119, -0.0023272, 0.004189, -0.0], [0.9196049, -0.2976559, -0.1632087, 0.1977141, -0.0023272, 0.004189, -0.0], [0.9306219, -0.2830372, -0.1760705, 0.151103, -0.0023272, 0.004189, -0.0], [0.9362216, -0.273228, -0.1840233, 0.1223562, -0.0023272, 0.004189, -0.0], [0.9379014, -0.2697909, -0.1867198, 0.112648, -0.0023272, 0.004189, 0.0]],
            "Hand.R": [[-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476386, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352744, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352744, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0]],
            "Rifle_Carry": [[0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0]],
            "Leg.L": [[0.9992001, 0.0399893, 1e-07, 2e-07, 0.0016402, -0.0001077, -0.0], [-0.9991997, -0.0399893, 3.45e-05, 0.000864, 0.0016402, -0.0001077, 0.0], [-0.9991943, -0.0399891, 0.0001369, 0.0034228, 0.0016402, -0.0001077, -0.0], [-0.9991714, -0.0399882, 0.0003032, 0.0075778, 0.0016402, -0.0001077, -0.0], [-0.9991133, -0.0399859, 0.000527, 0.0131693, 0.0016402, -0.0001077, -0.0], [-0.9990003, -0.0399813, 0.0007996, 0.0199821, 0.0016402, -0.0001077, -0.0], [-0.9988146, -0.0399739, 0.0011107, 0.0277536, 0.0016402, -0.0001077, 0.0], [-0.9985447, -0.0399631, 0.0014481, 0.0361842, 0.0016402, -0.0001077, 0.0], [-0.9981886, -0.0399489, 0.0017988, 0.044949, 0.0016402, -0.0001077, 0.0], [-0.9977555, -0.0399315, 0.0021495, 0.0537103, 0.0016402, -0.0001077, 0.0], [-0.9972665, -0.039912, 0.0024865, 0.062131, 0.0016402, -0.0001077, 0.0], [-0.996753, -0.0398914, 0.0027969, 0.0698877, 0.0016402, -0.0001077, 0.0], [-0.9962533, -0.0398714, 0.0030689, 0.076683, 0.0016402, -0.0001077, 0.0], [-0.9958085, -0.0398536, 0.003292, 0.0822571, 0.0016402, -0.0001077, 0.0], [-0.9954579, -0.0398396, 0.0034577, 0.0863974, 0.0016402, -0.0001077, 0.0], [-0.9952334, -0.0398306, 0.0035597, 0.0889463, 0.0016402, -0.0001077, 0.0], [-0.9951561, -0.0398275, 0.0035941, 0.0898068, 0.0016402, -0.0001077, -0.0], [-0.9952334, -0.0398306, 0.0035597, 0.0889463, 0.0016402, -0.0001077, 0.0], [-0.9954579, -0.0398396, 0.0034577, 0.0863974, 0.0016402, -0.0001077, 0.0], [-0.9958085, -0.0398536, 0.003292, 0.0822571, 0.0016402, -0.0001077, 0.0], [-0.9962533, -0.0398714, 0.0030689, 0.076683, 0.0016402, -0.0001077, 0.0], [-0.996753, -0.0398914, 0.0027969, 0.0698877, 0.0016402, -0.0001077, 0.0], [-0.9972665, -0.039912, 0.0024865, 0.062131, 0.0016402, -0.0001077, 0.0], [-0.9977555, -0.0399315, 0.0021495, 0.0537103, 0.0016402, -0.0001077, 0.0], [-0.9981886, -0.0399489, 0.0017988, 0.044949, 0.0016402, -0.0001077, 0.0], [-0.9985447, -0.0399631, 0.0014481, 0.0361842, 0.0016402, -0.0001077, 0.0], [-0.9988146, -0.0399739, 0.0011107, 0.0277536, 0.0016402, -0.0001077, 0.0], [-0.9990003, -0.0399813, 0.0007996, 0.0199821, 0.0016402, -0.0001077, -0.0], [-0.9991133, -0.0399859, 0.000527, 0.0131693, 0.0016402, -0.0001077, -0.0], [-0.9991714, -0.0399882, 0.0003032, 0.0075778, 0.0016402, -0.0001077, -0.0], [-0.9991943, -0.0399891, 0.0001369, 0.0034228, 0.0016402, -0.0001077, -0.0], [-0.9991997, -0.0399893, 3.45e-05, 0.000864, 0.0016402, -0.0001077, 0.0], [0.9992001, 0.0399893, 1e-07, 2e-07, 0.0016402, -0.0001077, -0.0]],
            "Leg.R": [[-0.9992001, 0.0399893, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [0.9991997, -0.0399893, -3.45e-05, 0.000864, -0.0016402, -0.0001077, -0.0], [0.9991943, -0.0399891, -0.0001369, 0.0034228, -0.0016402, -0.0001077, 0.0], [0.9991714, -0.0399882, -0.0003032, 0.0075778, -0.0016402, -0.0001077, 0.0], [0.9991133, -0.0399859, -0.000527, 0.0131693, -0.0016402, -0.0001077, 0.0], [0.9990003, -0.0399813, -0.0007996, 0.0199821, -0.0016402, -0.0001077, 0.0], [0.9988146, -0.0399739, -0.0011107, 0.0277536, -0.0016402, -0.0001077, -0.0], [0.9985447, -0.0399631, -0.0014481, 0.0361842, -0.0016402, -0.0001077, -0.0], [0.9981886, -0.0399489, -0.0017988, 0.044949, -0.0016402, -0.0001077, -0.0], [0.9977555, -0.0399315, -0.0021495, 0.0537103, -0.0016402, -0.0001077, -0.0], [0.9972665, -0.039912, -0.0024865, 0.062131, -0.0016402, -0.0001077, -0.0], [0.996753, -0.0398914, -0.0027969, 0.0698877, -0.0016402, -0.0001077, -0.0], [0.9962533, -0.0398714, -0.0030689, 0.076683, -0.0016402, -0.0001077, -0.0], [0.9958085, -0.0398536, -0.003292, 0.0822571, -0.0016402, -0.0001077, -0.0], [0.9954579, -0.0398396, -0.0034577, 0.0863974, -0.0016402, -0.0001077, -0.0], [0.9952334, -0.0398306, -0.0035597, 0.0889463, -0.0016402, -0.0001077, -0.0], [0.9951561, -0.0398275, -0.0035941, 0.0898068, -0.0016402, -0.0001077, 0.0], [0.9952334, -0.0398306, -0.0035597, 0.0889463, -0.0016402, -0.0001077, -0.0], [0.9954579, -0.0398396, -0.0034577, 0.0863974, -0.0016402, -0.0001077, -0.0], [0.9958085, -0.0398536, -0.003292, 0.0822571, -0.0016402, -0.0001077, -0.0], [0.9962533, -0.0398714, -0.0030689, 0.076683, -0.0016402, -0.0001077, -0.0], [0.996753, -0.0398914, -0.0027969, 0.0698877, -0.0016402, -0.0001077, -0.0], [0.9972665, -0.039912, -0.0024865, 0.062131, -0.0016402, -0.0001077, -0.0], [0.9977555, -0.0399315, -0.0021495, 0.0537103, -0.0016402, -0.0001077, -0.0], [0.9981886, -0.0399489, -0.0017988, 0.044949, -0.0016402, -0.0001077, -0.0], [0.9985447, -0.0399631, -0.0014481, 0.0361842, -0.0016402, -0.0001077, -0.0], [0.9988146, -0.0399739, -0.0011107, 0.0277536, -0.0016402, -0.0001077, -0.0], [0.9990003, -0.0399813, -0.0007996, 0.0199821, -0.0016402, -0.0001077, 0.0], [0.9991133, -0.0399859, -0.000527, 0.0131693, -0.0016402, -0.0001077, 0.0], [0.9991714, -0.0399882, -0.0003032, 0.0075778, -0.0016402, -0.0001077, 0.0], [0.9991943, -0.0399891, -0.0001369, 0.0034228, -0.0016402, -0.0001077, 0.0], [0.9991997, -0.0399893, -3.45e-05, 0.000864, -0.0016402, -0.0001077, -0.0], [-0.9992001, 0.0399893, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0]]
          },
          "Idle": {
            "Pelvis": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0]],
            "Torso": [[0.0174991, 0.0, 0.0, 0.9998469, 0.0, 0.0012634, 0.0], [0.0191065, 0.0064564, -0.0037136, 0.9997897, 0.0, 0.0012634, 0.0], [0.0206394, 0.0127899, -0.0073836, 0.999678, 0.0, 0.0012634, 0.0], [0.0220751, 0.0188928, -0.0109454, 0.9995179, 0.0, 0.0012634, 0.0], [0.0233945, 0.0246616, -0.014335, 0.9993193, 0.0, 0.0012634, 0.0], [0.0245824, 0.0299994, -0.0174911, 0.9990945, 0.0, 0.0012634, 0.0], [0.0256273, 0.0348173, -0.0203561, 0.9988577, 0.0, 0.0012634, 0.0], [0.0265206, 0.0390354, -0.022877, 0.9986238, 0.0, 0.0012634, 0.0], [0.0272565, 0.0425843, -0.0250072, 0.9984079, 0.0, 0.0012634, 0.0], [0.0278315, 0.0454061, -0.0267069, 0.9982237, 0.0, 0.0012634, 0.0], [0.0282432, 0.0474549, -0.0279443, 0.9980829, 0.0, 0.0012634, 0.0], [0.0284906, 0.0486976, -0.0286962, 0.9979947, 0.0, 0.0012634, 0.0], [0.028573, 0.0491141, -0.0289484, 0.9979646, 0.0, 0.0012634, 0.0], [0.0284906, 0.0486976, -0.0286962, 0.9979947, 0.0, 0.0012634, 0.0], [0.0282432, 0.0474549, -0.0279443, 0.9980829, 0.0, 0.0012634, 0.0], [0.0278315, 0.0454061, -0.0267069, 0.9982237, 0.0, 0.0012634, 0.0], [0.0272565, 0.0425843, -0.0250072, 0.9984079, 0.0, 0.0012634, 0.0], [0.0265206, 0.0390354, -0.022877, 0.9986238, 0.0, 0.0012634, 0.0], [0.0256273, 0.0348173, -0.0203561, 0.9988577, 0.0, 0.0012634, 0.0], [0.0245824, 0.0299994, -0.0174911, 0.9990945, 0.0, 0.0012634, 0.0], [0.0233945, 0.0246616, -0.014335, 0.9993193, 0.0, 0.0012634, 0.0], [0.0220751, 0.0188928, -0.0109454, 0.9995179, 0.0, 0.0012634, 0.0], [0.0206394, 0.0127899, -0.0073836, 0.999678, 0.0, 0.0012634, 0.0], [0.0191065, 0.0064564, -0.0037136, 0.9997897, 0.0, 0.0012634, 0.0], [0.0174991, 0.0, -0.0, 0.9998469, 0.0, 0.0012634, 0.0], [0.0158439, -0.0064684, 0.0036925, 0.9998468, 0.0, 0.0012634, 0.0], [0.0141706, -0.0128374, 0.0073007, 0.9997905, 0.0, 0.0012634, 0.0], [0.0125118, -0.0189966, 0.0107641, 0.9996833, 0.0, 0.0012634, 0.0], [0.0109015, -0.0248388, 0.0140256, 0.9995337, 0.0, 0.0012634, 0.0], [0.0093749, -0.0302621, 0.0170325, 0.9993529, 0.0, 0.0012634, 0.0], [0.0079667, -0.0351717, 0.0197374, 0.9991546, 0.0, 0.0012634, 0.0], [0.0067101, -0.0394814, 0.0220984, 0.9989534, 0.0, 0.0012634, 0.0], [0.0056357, -0.0431157, 0.0240794, 0.998764, 0.0, 0.0012634, 0.0], [0.0047701, -0.0460108, 0.0256511, 0.9986002, 0.0, 0.0012634, 0.0], [0.0041354, -0.0481159, 0.0267904, 0.9984739, 0.0, 0.0012634, 0.0], [0.0037479, -0.0493939, 0.0274805, 0.9983942, 0.0, 0.0012634, 0.0], [0.0036176, -0.0498223, 0.0277116, 0.9983671, 0.0, 0.0012634, 0.0], [0.0037479, -0.0493939, 0.0274805, 0.9983942, 0.0, 0.0012634, 0.0], [0.0041354, -0.0481159, 0.0267904, 0.9984739, 0.0, 0.0012634, 0.0], [0.0047701, -0.0460108, 0.0256511, 0.9986002, 0.0, 0.0012634, 0.0], [0.0056357, -0.0431157, 0.0240794, 0.998764, 0.0, 0.0012634, 0.0], [0.0067101, -0.0394814, 0.0220984, 0.9989534, 0.0, 0.0012634, 0.0], [0.0079667, -0.0351717, 0.0197374, 0.9991546, 0.0, 0.0012634, 0.0], [0.0093749, -0.0302621, 0.0170325, 0.9993529, 0.0, 0.0012634, 0.0], [0.0109015, -0.0248388, 0.0140256, 0.9995337, 0.0, 0.0012634, 0.0], [0.0125118, -0.0189966, 0.0107641, 0.9996833, 0.0, 0.0012634, 0.0], [0.0141706, -0.0128374, 0.0073007, 0.9997905, 0.0, 0.0012634, 0.0], [0.0158439, -0.0064684, 0.0036925, 0.9998468, 0.0, 0.0012634, 0.0], [0.0174991, -0.0, 0.0, 0.9998469, 0.0, 0.0012634, 0.0]],
            "Head": [[0.0137996, 0.0, 0.0, 0.9999048, 0.0, 0.0050091, 0.0], [0.0124934, 0.0143153, -0.0034426, 0.9998136, 0.0, 0.0050091, -0.0], [0.0106886, 0.0283936, -0.0067771, 0.9995167, -0.0, 0.0050091, 0.0], [0.0084246, 0.0419947, -0.0099299, 0.999033, -0.0, 0.0050091, -0.0], [0.0057532, 0.0548863, -0.0128351, 0.9983935, -0.0, 0.0050091, -0.0], [0.0027365, 0.0668484, -0.015436, 0.99764, -0.0, 0.0050091, 0.0], [-0.0005553, 0.0776767, -0.0176871, 0.9968215, -0.0, 0.0050091, 0.0], [-0.004047, 0.0871867, -0.0195542, 0.9959918, -0.0, 0.0050091, -0.0], [-0.0076605, 0.0952163, -0.0210152, 0.9952053, -0.0, 0.0050091, -0.0], [-0.0113178, 0.1016281, -0.0220596, 0.9945135, 0.0, 0.0050091, 0.0], [-0.0149433, 0.106312, -0.0226871, 0.9939617, -0.0, 0.0050091, -0.0], [-0.0184658, 0.1091867, -0.0229067, 0.9935857, 0.0, 0.0050091, 0.0], [-0.0218205, 0.1102008, -0.0227348, 0.9934097, -0.0, 0.0050091, 0.0], [-0.0249498, 0.1093338, -0.0221936, 0.9934441, 0.0, 0.0050091, 0.0], [-0.0278045, 0.1065967, -0.0213095, 0.993685, 0.0, 0.0050091, -0.0], [-0.0303438, 0.1020315, -0.0201111, 0.9941149, -0.0, 0.0050091, -0.0], [-0.0325357, 0.0957119, -0.0186285, 0.9947028, -0.0, 0.0050091, -0.0], [-0.0343566, 0.0877415, -0.0168917, 0.9954073, 0.0, 0.0050091, -0.0], [-0.0357906, 0.0782534, -0.0149303, 0.996179, 0.0, 0.0050091, 0.0], [-0.0368293, 0.067408, -0.0127729, 0.9969637, -0.0, 0.0050091, 0.0], [-0.0374704, 0.0553905, -0.0104472, 0.9977067, -0.0, 0.0050091, -0.0], [-0.0377173, 0.0424085, -0.0079801, 0.9983563, -0.0, 0.0050091, -0.0], [-0.0375781, 0.0286877, -0.0053984, 0.9988673, -0.0, 0.0050091, 0.0], [-0.0370647, 0.0144683, -0.002729, 0.9992045, 0.0, 0.0050091, 0.0], [-0.0361921, 0.0, -0.0, 0.9993448, 0.0, 0.0050091, 0.0], [-0.0349778, -0.0144625, 0.0027593, 0.9992797, -0.0, 0.0050091, 0.0], [-0.0334414, -0.0286651, 0.0055171, 0.9990143, -0.0, 0.0050091, 0.0], [-0.0316038, -0.0423588, 0.0082396, 0.9985685, 0.0, 0.0050091, -0.0], [-0.0294876, -0.0553052, 0.0108899, 0.9979746, -0.0, 0.0050091, -0.0], [-0.0271171, -0.0672803, 0.0134288, 0.9972752, -0.0, 0.0050091, 0.0], [-0.0245181, -0.0780795, 0.0158147, 0.9965201, -0.0, 0.0050091, -0.0], [-0.0217188, -0.08752, 0.0180041, 0.9957632, -0.0, 0.0050091, 0.0], [-0.01875, -0.0954445, 0.0199529, 0.9950581, -0.0, 0.0050091, -0.0], [-0.0156459, -0.1017231, 0.0216171, 0.9944548, 0.0, 0.0050091, -0.0], [-0.0124445, -0.1062547, 0.0229543, 0.9939961, 0.0, 0.0050091, 0.0], [-0.0091882, -0.108968, 0.0239251, 0.9937148, -0.0, 0.0050091, 0.0], [-0.0059238, -0.109823, 0.024495, 0.9936317, 0.0, 0.0050091, -0.0], [-0.0027028, -0.1088095, 0.0246358, 0.9937537, -0.0, 0.0050091, 0.0], [0.0004194, -0.1059487, 0.0243274, 0.9940739, 0.0, 0.0050091, 0.0], [0.0033839, -0.1012909, 0.0235594, 0.9945721, -0.0, 0.0050091, 0.0], [0.0061297, -0.094916, 0.0223325, 0.9952159, 0.0, 0.0050091, 0.0], [0.0085957, -0.0869315, 0.0206593, 0.995963, -0.0, 0.0050091, 0.0], [0.0107222, -0.0774717, 0.0185647, 0.9967641, 0.0, 0.0050091, -0.0], [0.0124535, -0.0666949, 0.0160864, 0.997566, -0.0, 0.0050091, 0.0], [0.0137401, -0.0547819, 0.0132738, 0.9983156, -0.0, 0.0050091, -0.0], [0.0145414, -0.0419331, 0.0101868, 0.9989626, -0.0, 0.0050091, -0.0], [0.0148276, -0.0283653, 0.0068946, 0.9994639, -0.0, 0.0050091, 0.0], [0.0145814, -0.014308, 0.0034725, 0.9997853, -0.0, 0.0050091, 0.0], [0.0137996, -0.0, 0.0, 0.9999048, -0.0, 0.0050091, 0.0]],
            "Arm.L": [[-0.9431271, -0.2446871, -0.2236202, 0.0251696, 0.0023272, 0.0041891, -0.0], [-0.9430295, -0.2438111, -0.2245397, 0.0288724, 0.0023272, 0.0041891, -0.0], [-0.9429194, -0.2429462, -0.2254401, 0.0325115, 0.0023272, 0.004189, -0.0], [-0.9428, -0.2421075, -0.2263061, 0.0360244, 0.0023272, 0.0041891, -0.0], [-0.942675, -0.2413096, -0.2271236, 0.0393509, 0.0023272, 0.004189, -0.0], [-0.9425486, -0.2405672, -0.2278789, 0.0424345, 0.0023272, 0.0041891, -0.0], [-0.9424259, -0.2398934, -0.2285598, 0.0452224, 0.0023272, 0.004189, -0.0], [-0.9423115, -0.2393007, -0.2291553, 0.0476667, 0.0023272, 0.004189, -0.0], [-0.9422102, -0.2387999, -0.229656, 0.0497263, 0.0023272, 0.004189, -0.0], [-0.9421264, -0.2384004, -0.2300536, 0.0513657, 0.0023272, 0.004189, -0.0], [-0.9420637, -0.2381095, -0.2303422, 0.052557, 0.0023272, 0.004189, -0.0], [-0.9420249, -0.2379328, -0.2305173, 0.05328, 0.0023272, 0.004189, -0.0], [-0.9420118, -0.2378735, -0.230576, 0.0535223, 0.0023272, 0.004189, -0.0], [-0.9420249, -0.2379328, -0.2305173, 0.05328, 0.0023272, 0.004189, -0.0], [-0.9420637, -0.2381095, -0.2303422, 0.052557, 0.0023272, 0.004189, -0.0], [-0.9421264, -0.2384004, -0.2300536, 0.0513657, 0.0023272, 0.004189, -0.0], [-0.9422102, -0.2387999, -0.229656, 0.0497263, 0.0023272, 0.004189, -0.0], [-0.9423115, -0.2393007, -0.2291553, 0.0476667, 0.0023272, 0.004189, -0.0], [-0.9424259, -0.2398934, -0.2285598, 0.0452224, 0.0023272, 0.004189, -0.0], [-0.9425486, -0.2405672, -0.2278789, 0.0424345, 0.0023272, 0.0041891, -0.0], [-0.942675, -0.2413096, -0.2271236, 0.0393509, 0.0023272, 0.004189, -0.0], [-0.9428, -0.2421075, -0.2263061, 0.0360244, 0.0023272, 0.0041891, -0.0], [-0.9429194, -0.2429462, -0.2254401, 0.0325115, 0.0023272, 0.004189, -0.0], [-0.9430295, -0.2438111, -0.2245397, 0.0288724, 0.0023272, 0.0041891, -0.0], [-0.9431271, -0.2446871, -0.2236202, 0.0251696, 0.0023272, 0.0041891, -0.0], [-0.9432104, -0.2455592, -0.2226973, 0.0214664, 0.0023272, 0.004189, -0.0], [-0.9432783, -0.2464122, -0.2217869, 0.017826, 0.0023272, 0.004189, -0.0], [-0.9433306, -0.2472321, -0.2209047, 0.0143109, 0.0023272, 0.0041891, -0.0], [-0.9433682, -0.2480053, -0.2200664, 0.0109817, 0.0023272, 0.004189, -0.0], [-0.9433927, -0.2487192, -0.2192867, 0.007895, 0.0023272, 0.0041891, -0.0], [-0.9434063, -0.2493623, -0.2185796, 0.0051037, 0.0023272, 0.004189, -0.0], [-0.9434115, -0.2499242, -0.2179579, 0.0026557, 0.0023272, 0.004189, -0.0], [-0.9434109, -0.2503964, -0.217433, 0.0005931, 0.0023272, 0.004189, 0.0], [0.9434073, 0.2507715, 0.2170144, 0.0010491, 0.0023272, 0.0041891, -0.0], [0.9434029, 0.2510434, 0.2167097, 0.0022424, 0.0023272, 0.004189, -0.0], [0.9433995, 0.2512083, 0.2165246, 0.0029668, 0.0023272, 0.004189, -0.0], [0.9433983, 0.2512636, 0.2164626, 0.0032096, 0.0023272, 0.004189, -0.0], [0.9433995, 0.2512083, 0.2165246, 0.0029668, 0.0023272, 0.004189, -0.0], [0.9434029, 0.2510434, 0.2167097, 0.0022424, 0.0023272, 0.004189, -0.0], [0.9434073, 0.2507715, 0.2170144, 0.0010491, 0.0023272, 0.0041891, -0.0], [-0.9434109, -0.2503964, -0.217433, 0.0005931, 0.0023272, 0.004189, 0.0], [-0.9434115, -0.2499242, -0.2179579, 0.0026557, 0.0023272, 0.004189, -0.0], [-0.9434063, -0.2493623, -0.2185796, 0.0051037, 0.0023272, 0.004189, -0.0], [-0.9433927, -0.2487192, -0.2192867, 0.007895, 0.0023272, 0.0041891, -0.0], [-0.9433682, -0.2480053, -0.2200664, 0.0109817, 0.0023272, 0.004189, -0.0], [-0.9433306, -0.2472321, -0.2209047, 0.0143109, 0.0023272, 0.0041891, -0.0], [-0.9432783, -0.2464122, -0.2217869, 0.017826, 0.0023272, 0.004189, -0.0], [-0.9432104, -0.2455592, -0.2226973, 0.0214664, 0.0023272, 0.004189, -0.0], [-0.9431271, -0.2446871, -0.2236202, 0.0251696, 0.0023272, 0.0041891, -0.0]],
            "Hand.L": [[-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352744, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352744, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0]],
            "Arm.R": [[-0.9431271, 0.2446871, 0.2236202, 0.0251696, -0.0023272, 0.0041891, -0.0], [-0.9432104, 0.2455591, 0.2226973, 0.0214664, -0.0023272, 0.004189, -0.0], [-0.9432783, 0.2464122, 0.2217869, 0.017826, -0.0023272, 0.004189, -0.0], [-0.9433306, 0.2472321, 0.2209047, 0.014311, -0.0023272, 0.0041891, -0.0], [-0.9433682, 0.2480053, 0.2200664, 0.0109816, -0.0023272, 0.0041891, -0.0], [-0.9433927, 0.2487192, 0.2192867, 0.007895, -0.0023272, 0.004189, -0.0], [-0.9434063, 0.2493623, 0.2185796, 0.0051037, -0.0023272, 0.004189, -0.0], [-0.9434115, 0.2499243, 0.217958, 0.0026557, -0.0023272, 0.004189, -0.0], [-0.9434109, 0.2503964, 0.2174331, 0.000593, -0.0023272, 0.004189, -0.0], [0.9434074, -0.2507715, -0.2170143, 0.001049, -0.0023272, 0.004189, -0.0], [0.9434029, -0.2510435, -0.2167097, 0.0022424, -0.0023272, 0.004189, 0.0], [0.9433995, -0.2512083, -0.2165246, 0.0029668, -0.0023272, 0.004189, -0.0], [0.9433983, -0.2512635, -0.2164625, 0.0032096, -0.0023272, 0.004189, -0.0], [0.9433995, -0.2512083, -0.2165246, 0.0029668, -0.0023272, 0.004189, -0.0], [0.9434029, -0.2510435, -0.2167097, 0.0022424, -0.0023272, 0.004189, 0.0], [0.9434074, -0.2507715, -0.2170143, 0.001049, -0.0023272, 0.004189, -0.0], [-0.9434109, 0.2503964, 0.2174331, 0.000593, -0.0023272, 0.004189, -0.0], [-0.9434115, 0.2499243, 0.217958, 0.0026557, -0.0023272, 0.004189, -0.0], [-0.9434063, 0.2493623, 0.2185796, 0.0051037, -0.0023272, 0.004189, -0.0], [-0.9433927, 0.2487192, 0.2192867, 0.007895, -0.0023272, 0.004189, -0.0], [-0.9433682, 0.2480053, 0.2200664, 0.0109816, -0.0023272, 0.0041891, -0.0], [-0.9433306, 0.2472321, 0.2209047, 0.014311, -0.0023272, 0.0041891, -0.0], [-0.9432783, 0.2464122, 0.2217869, 0.017826, -0.0023272, 0.004189, -0.0], [-0.9432104, 0.2455591, 0.2226973, 0.0214664, -0.0023272, 0.004189, -0.0], [-0.9431271, 0.2446871, 0.2236202, 0.0251696, -0.0023272, 0.0041891, -0.0], [-0.9430295, 0.2438111, 0.2245397, 0.0288724, -0.0023272, 0.004189, -0.0], [-0.9429194, 0.2429462, 0.2254401, 0.0325115, -0.0023272, 0.004189, -0.0], [-0.9428, 0.2421074, 0.2263061, 0.0360243, -0.0023272, 0.0041891, -0.0], [-0.942675, 0.2413095, 0.2271236, 0.0393509, -0.0023272, 0.004189, -0.0], [-0.9425486, 0.2405672, 0.2278789, 0.0424345, -0.0023272, 0.0041891, -0.0], [-0.9424259, 0.2398934, 0.2285598, 0.0452224, -0.0023272, 0.004189, -0.0], [-0.9423114, 0.2393007, 0.2291554, 0.0476668, -0.0023272, 0.004189, -0.0], [-0.9422102, 0.2387999, 0.229656, 0.0497263, -0.0023272, 0.004189, -0.0], [-0.9421265, 0.2384004, 0.2300536, 0.0513657, -0.0023272, 0.004189, -0.0], [-0.9420637, 0.2381095, 0.2303422, 0.052557, -0.0023272, 0.004189, -0.0], [-0.9420249, 0.2379329, 0.2305172, 0.05328, -0.0023272, 0.004189, -0.0], [-0.9420118, 0.2378735, 0.230576, 0.0535223, -0.0023272, 0.004189, -0.0], [-0.9420249, 0.2379329, 0.2305172, 0.05328, -0.0023272, 0.004189, -0.0], [-0.9420637, 0.2381095, 0.2303422, 0.052557, -0.0023272, 0.004189, -0.0], [-0.9421265, 0.2384004, 0.2300536, 0.0513657, -0.0023272, 0.004189, -0.0], [-0.9422102, 0.2387999, 0.229656, 0.0497263, -0.0023272, 0.004189, -0.0], [-0.9423114, 0.2393007, 0.2291554, 0.0476668, -0.0023272, 0.004189, -0.0], [-0.9424259, 0.2398934, 0.2285598, 0.0452224, -0.0023272, 0.004189, -0.0], [-0.9425486, 0.2405672, 0.2278789, 0.0424345, -0.0023272, 0.0041891, -0.0], [-0.942675, 0.2413095, 0.2271236, 0.0393509, -0.0023272, 0.004189, -0.0], [-0.9428, 0.2421074, 0.2263061, 0.0360243, -0.0023272, 0.0041891, -0.0], [-0.9429194, 0.2429462, 0.2254401, 0.0325115, -0.0023272, 0.004189, -0.0], [-0.9430295, 0.2438111, 0.2245397, 0.0288724, -0.0023272, 0.004189, -0.0], [-0.9431271, 0.2446871, 0.2236202, 0.0251696, -0.0023272, 0.0041891, -0.0]],
            "Hand.R": [[-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352744, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352744, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0]],
            "Rifle_Carry": [[0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0]],
            "Leg.L": [[0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0]],
            "Leg.R": [[-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0]]
          },
          "PanicRun": {
            "Pelvis": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0]],
            "Torso": [[0.1345904, 0.0, 0.0, 0.9909014, 0.0, 0.0012634, 0.0], [0.134195, 0.0229176, -0.0169843, 0.9905443, 0.0, 0.0012634, 0.0], [0.1334046, 0.0396797, -0.0293991, 0.9898305, 0.0, 0.0012634, 0.0], [0.1330096, 0.0458096, -0.0339365, 0.9894738, 0.0, 0.0012634, -0.0], [0.1334046, 0.0396797, -0.0293991, 0.9898305, 0.0, 0.0012634, 0.0], [0.134195, 0.0229176, -0.0169843, 0.9905443, 0.0, 0.0012634, 0.0], [0.1345904, 0.0, -0.0, 0.9909014, 0.0, 0.0012634, 0.0], [0.134195, -0.0229176, 0.0169843, 0.9905443, 0.0, 0.0012634, 0.0], [0.1334046, -0.0396797, 0.0293991, 0.9898305, 0.0, 0.0012634, 0.0], [0.1330096, -0.0458096, 0.0339365, 0.9894738, 0.0, 0.0012634, -0.0], [0.1334046, -0.0396797, 0.0293991, 0.9898305, 0.0, 0.0012634, 0.0], [0.134195, -0.0229176, 0.0169843, 0.9905443, 0.0, 0.0012634, 0.0], [0.1345904, -0.0, 0.0, 0.9909014, 0.0, 0.0012634, 0.0]],
            "Head": [[-0.0596027, 0.2372548, 0.0145858, 0.9695076, 0.0, 0.0050091, -0.0], [-0.0658805, 0.2066957, 0.0011458, 0.9761841, -0.0, 0.0050091, 0.0], [-0.0758692, 0.1209445, -0.012598, 0.9896755, -0.0, 0.0050091, -0.0], [-0.0862656, 0.0021571, -0.0249042, 0.9959585, 0.0, 0.0050091, -0.0], [-0.0954269, -0.1169772, -0.0332057, 0.9879815, -0.0, 0.0050091, -0.0], [-0.102947, -0.2038144, -0.0344108, 0.9729736, -0.0, 0.0050091, 0.0], [-0.1079834, -0.2362293, -0.0264253, 0.9653171, 0.0, 0.0050091, -0.0], [-0.1080756, -0.2064524, -0.0100921, 0.9724172, 0.0, 0.0050091, 0.0], [-0.1005848, -0.1212215, 0.0095707, 0.9874697, 0.0, 0.0050091, -0.0], [-0.0862656, -0.0021571, 0.0249041, 0.9959585, -0.0, 0.0050091, -0.0], [-0.0707001, 0.1177706, 0.0302712, 0.9900582, -0.0, 0.0050091, -0.0], [-0.0607327, 0.205113, 0.0255559, 0.9765179, 0.0, 0.0050091, 0.0], [-0.0596027, 0.2372548, 0.0145858, 0.9695076, -0.0, 0.0050091, -0.0]],
            "Arm.L": [[0.4636381, 0.2244723, -0.2737691, 0.8122207, 0.0023272, 0.004189, 0.0], [0.544685, 0.2441303, -0.1972363, 0.7776995, 0.0023272, 0.004189, 0.0], [0.5982322, 0.2638609, -0.1389795, 0.7437609, 0.0023272, 0.004189, -0.0], [0.616514, 0.2721261, -0.117617, 0.7293997, 0.0023272, 0.004189, 0.0], [0.5982322, 0.2638609, -0.1389795, 0.7437609, 0.0023272, 0.004189, -0.0], [0.544685, 0.2441303, -0.1972363, 0.7776995, 0.0023272, 0.004189, 0.0], [0.4636381, 0.2244723, -0.2737691, 0.8122207, 0.0023272, 0.004189, 0.0], [0.3745459, 0.2131705, -0.342696, 0.8347654, 0.0023272, 0.0041891, 0.0], [0.3049123, 0.2094783, -0.3861278, 0.8450164, 0.0023272, 0.0041891, -0.0], [0.2785932, 0.208901, -0.4002658, 0.8476636, 0.0023272, 0.0041891, 0.0], [0.3049123, 0.2094783, -0.3861278, 0.8450164, 0.0023272, 0.0041891, -0.0], [0.3745459, 0.2131705, -0.342696, 0.8347654, 0.0023272, 0.0041891, 0.0], [0.4636381, 0.2244723, -0.2737691, 0.8122207, 0.0023272, 0.004189, 0.0]],
            "Hand.L": [[-0.0476385, -0.141935, 0.1352744, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352744, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352744, 0.9794314, -0.0, 0.0031526, -0.0]],
            "Arm.R": [[0.4636381, -0.2244723, 0.2737691, 0.8122207, -0.0023272, 0.004189, 0.0], [0.3745459, -0.2131705, 0.342696, 0.8347654, -0.0023272, 0.0041891, 0.0], [0.3049123, -0.2094783, 0.3861278, 0.8450164, -0.0023272, 0.0041891, -0.0], [0.2785932, -0.208901, 0.4002658, 0.8476636, -0.0023272, 0.0041891, 0.0], [0.3049123, -0.2094783, 0.3861278, 0.8450164, -0.0023272, 0.0041891, -0.0], [0.3745459, -0.2131705, 0.342696, 0.8347654, -0.0023272, 0.0041891, 0.0], [0.4636381, -0.2244723, 0.2737691, 0.8122207, -0.0023272, 0.004189, 0.0], [0.544685, -0.2441303, 0.1972363, 0.7776995, -0.0023272, 0.004189, 0.0], [0.5982322, -0.2638609, 0.1389795, 0.7437609, -0.0023272, 0.004189, -0.0], [0.616514, -0.2721261, 0.117617, 0.7293997, -0.0023272, 0.004189, 0.0], [0.5982322, -0.2638609, 0.1389795, 0.7437609, -0.0023272, 0.004189, -0.0], [0.544685, -0.2441303, 0.1972363, 0.7776995, -0.0023272, 0.004189, 0.0], [0.4636381, -0.2244723, 0.2737691, 0.8122207, -0.0023272, 0.004189, 0.0]],
            "Hand.R": [[-0.0476385, 0.141935, -0.1352744, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352744, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352744, 0.9794314, 0.0, 0.0031526, -0.0]],
            "Rifle_Carry": [[-0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0]],
            "Leg.L": [[0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [-0.9785215, -0.007339, 0.001545, 0.2060085, 0.0016402, -0.0001077, 0.0], [-0.9360815, -0.0070207, 0.0026378, 0.3517032, 0.0016402, -0.0001077, 0.0], [-0.9150904, -0.0068633, 0.0030238, 0.4031789, 0.0016402, -0.0001077, 0.0], [-0.9360815, -0.0070207, 0.0026378, 0.3517032, 0.0016402, -0.0001077, 0.0], [-0.9785215, -0.007339, 0.001545, 0.2060085, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9785215, 0.0073391, 0.0015452, 0.2060085, 0.0016402, -0.0001077, 0.0], [0.9360815, 0.0070208, 0.0026379, 0.3517032, 0.0016402, -0.0001077, 0.0], [0.9150905, 0.0068633, 0.003024, 0.4031788, 0.0016402, -0.0001077, 0.0], [0.9360815, 0.0070208, 0.0026379, 0.3517032, 0.0016402, -0.0001077, 0.0], [0.9785215, 0.0073391, 0.0015452, 0.2060085, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0]],
            "Leg.R": [[-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [0.9785215, -0.007339, -0.001545, 0.2060085, -0.0016402, -0.0001077, -0.0], [0.9360815, -0.0070207, -0.0026378, 0.3517032, -0.0016402, -0.0001077, -0.0], [0.9150904, -0.0068633, -0.0030238, 0.4031789, -0.0016402, -0.0001077, -0.0], [0.9360815, -0.0070207, -0.0026378, 0.3517032, -0.0016402, -0.0001077, -0.0], [0.9785215, -0.007339, -0.001545, 0.2060085, -0.0016402, -0.0001077, -0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9785215, 0.0073391, -0.0015452, 0.2060085, -0.0016402, -0.0001077, -0.0], [-0.9360815, 0.0070208, -0.0026379, 0.3517032, -0.0016402, -0.0001077, -0.0], [-0.9150905, 0.0068633, -0.003024, 0.4031788, -0.0016402, -0.0001077, -0.0], [-0.9360815, 0.0070208, -0.0026379, 0.3517032, -0.0016402, -0.0001077, -0.0], [-0.9785215, 0.0073391, -0.0015452, 0.2060085, -0.0016402, -0.0001077, -0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0]]
          },
          "ZombieChase": {
            "Pelvis": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0]],
            "Torso": [[0.1937666, 0.0, 0.0, 0.9810477, 0.0, 0.0012634, 0.0], [0.1935227, 0.0167306, -0.0140294, 0.9808528, 0.0, 0.0012634, 0.0], [0.1929345, 0.0309062, -0.0259117, 0.9803824, 0.0, 0.0012634, 0.0], [0.1923465, 0.0403706, -0.0338407, 0.9799122, 0.0, 0.0012634, 0.0], [0.192103, 0.0436922, -0.0366223, 0.9797174, 0.0, 0.0012634, 0.0], [0.1923465, 0.0403706, -0.0338407, 0.9799122, 0.0, 0.0012634, 0.0], [0.1929345, 0.0309062, -0.0259117, 0.9803824, 0.0, 0.0012634, 0.0], [0.1935227, 0.0167306, -0.0140294, 0.9808528, 0.0, 0.0012634, 0.0], [0.1937666, 0.0, -0.0, 0.9810477, 0.0, 0.0012634, 0.0], [0.1935227, -0.0167306, 0.0140294, 0.9808528, 0.0, 0.0012634, 0.0], [0.1929345, -0.0309062, 0.0259117, 0.9803824, 0.0, 0.0012634, 0.0], [0.1923465, -0.0403706, 0.0338407, 0.9799122, 0.0, 0.0012634, 0.0], [0.192103, -0.0436922, 0.0366223, 0.9797174, 0.0, 0.0012634, 0.0], [0.1923465, -0.0403706, 0.0338407, 0.9799122, 0.0, 0.0012634, 0.0], [0.1929345, -0.0309062, 0.0259117, 0.9803824, 0.0, 0.0012634, 0.0], [0.1935227, -0.0167306, 0.0140294, 0.9808528, 0.0, 0.0012634, 0.0], [0.1937666, -0.0, 0.0, 0.9810477, 0.0, 0.0012634, 0.0]],
            "Head": [[-0.0996345, 0.0, 0.0, 0.9950241, 0.0, 0.0050091, -0.0], [-0.101802, 0.0371281, -0.0058212, 0.9940946, -0.0, 0.0050091, 0.0], [-0.1078396, 0.0686152, -0.0103601, 0.9917436, -0.0, 0.0050091, -0.0], [-0.1165159, 0.0896965, -0.0127776, 0.9890477, 0.0, 0.0050091, -0.0], [-0.126229, 0.0971876, -0.0128874, 0.9871448, -0.0, 0.0050091, -0.0], [-0.1354181, 0.0899246, -0.0110591, 0.9866374, 0.0, 0.0050091, -0.0], [-0.1428283, 0.0689385, -0.0079282, 0.9873119, -0.0, 0.0050091, -0.0], [-0.1475982, 0.0373573, -0.0041005, 0.9883331, 0.0, 0.0050091, 0.0], [-0.1492404, 0.0, -0.0, 0.988801, 0.0, 0.0050091, -0.0], [-0.1475982, -0.0373573, 0.0041005, 0.9883331, -0.0, 0.0050091, 0.0], [-0.1428283, -0.0689385, 0.0079282, 0.9873119, 0.0, 0.0050091, -0.0], [-0.1354181, -0.0899246, 0.0110591, 0.9866374, -0.0, 0.0050091, -0.0], [-0.126229, -0.0971876, 0.0128874, 0.9871448, 0.0, 0.0050091, -0.0], [-0.1165159, -0.0896965, 0.0127776, 0.9890477, -0.0, 0.0050091, -0.0], [-0.1078396, -0.0686152, 0.0103601, 0.9917436, 0.0, 0.0050091, -0.0], [-0.101802, -0.0371281, 0.0058212, 0.9940946, 0.0, 0.0050091, 0.0], [-0.0996345, -0.0, 0.0, 0.9950241, 0.0, 0.0050091, -0.0]],
            "Arm.L": [[0.7099802, 0.3527311, -0.0266416, 0.608933, 0.0023272, 0.0041891, -0.0], [0.7039043, 0.3530024, -0.0295229, 0.6156595, 0.0023272, 0.004189, -0.0], [0.6862548, 0.3535995, -0.0377126, 0.6345074, 0.0023272, 0.004189, 0.0], [0.6589032, 0.3540082, -0.0499155, 0.6618409, 0.0023272, 0.0041891, -0.0], [0.6252505, 0.3537418, -0.0642027, 0.6926808, 0.0023272, 0.004189, -0.0], [0.5901673, 0.3526653, -0.0783432, 0.7219363, 0.0023272, 0.0041891, -0.0], [0.5593646, 0.3511215, -0.0901917, 0.7454464, 0.0023272, 0.004189, -0.0], [0.5382668, 0.349768, -0.0980272, 0.7604746, 0.0023272, 0.0041891, -0.0], [0.5307639, 0.3492317, -0.1007618, 0.7656199, 0.0023272, 0.004189, 0.0], [0.5382668, 0.3497681, -0.0980272, 0.7604746, 0.0023272, 0.004189, -0.0], [0.5593646, 0.3511215, -0.0901918, 0.7454464, 0.0023272, 0.004189, 0.0], [0.5901673, 0.3526655, -0.0783432, 0.7219362, 0.0023272, 0.0041891, -0.0], [0.6252506, 0.3537419, -0.0642027, 0.6926807, 0.0023272, 0.004189, -0.0], [0.6589032, 0.3540081, -0.0499155, 0.661841, 0.0023272, 0.0041891, -0.0], [0.6862548, 0.3535995, -0.0377126, 0.6345074, 0.0023272, 0.004189, -0.0], [0.7039043, 0.3530025, -0.029523, 0.6156595, 0.0023272, 0.004189, -0.0], [0.7099802, 0.3527311, -0.0266416, 0.608933, 0.0023272, 0.0041891, -0.0]],
            "Hand.L": [[-0.0476385, -0.141935, 0.1352744, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352744, 0.9794315, -0.0, 0.0031526, -0.0]],
            "Arm.R": [[0.5307639, -0.3492317, 0.1007618, 0.7656199, -0.0023272, 0.004189, 0.0], [0.5382668, -0.3497681, 0.0980272, 0.7604746, -0.0023272, 0.004189, -0.0], [0.5593646, -0.3511215, 0.0901918, 0.7454464, -0.0023272, 0.004189, 0.0], [0.5901673, -0.3526655, 0.0783432, 0.7219362, -0.0023272, 0.0041891, -0.0], [0.6252506, -0.3537419, 0.0642027, 0.6926807, -0.0023272, 0.004189, -0.0], [0.6589032, -0.3540081, 0.0499155, 0.661841, -0.0023272, 0.0041891, -0.0], [0.6862548, -0.3535995, 0.0377126, 0.6345074, -0.0023272, 0.004189, -0.0], [0.7039043, -0.3530025, 0.029523, 0.6156595, -0.0023272, 0.004189, -0.0], [0.7099802, -0.3527311, 0.0266416, 0.608933, -0.0023272, 0.0041891, -0.0], [0.7039043, -0.3530024, 0.0295229, 0.6156595, -0.0023272, 0.004189, -0.0], [0.6862548, -0.3535995, 0.0377126, 0.6345074, -0.0023272, 0.004189, 0.0], [0.6589032, -0.3540082, 0.0499155, 0.6618409, -0.0023272, 0.0041891, -0.0], [0.6252505, -0.3537418, 0.0642027, 0.6926808, -0.0023272, 0.004189, -0.0], [0.5901673, -0.3526653, 0.0783432, 0.7219363, -0.0023272, 0.0041891, -0.0], [0.5593646, -0.3511215, 0.0901917, 0.7454464, -0.0023272, 0.004189, -0.0], [0.5382668, -0.349768, 0.0980272, 0.7604746, -0.0023272, 0.0041891, -0.0], [0.5307639, -0.3492317, 0.1007618, 0.7656199, -0.0023272, 0.004189, 0.0]],
            "Hand.R": [[-0.0476385, 0.1419351, -0.1352745, 0.9794315, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352744, 0.9794315, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794315, 0.0, 0.0031526, 0.0]],
            "Rifle_Carry": [[0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0]],
            "Leg.L": [[0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [-0.9929435, -0.0074472, 0.0008876, 0.1183506, 0.0016402, -0.0001077, -0.0], [-0.9760436, -0.0073204, 0.0016308, 0.2174458, 0.0016402, -0.0001077, 0.0], [-0.9592393, -0.0071944, 0.0021187, 0.2824955, 0.0016402, -0.0001077, 0.0], [-0.9523067, -0.0071424, 0.0022878, 0.3050502, 0.0016402, -0.0001077, 0.0], [-0.9592393, -0.0071944, 0.0021187, 0.2824955, 0.0016402, -0.0001077, 0.0], [-0.9760436, -0.0073204, 0.0016308, 0.2174458, 0.0016402, -0.0001077, 0.0], [-0.9929435, -0.0074472, 0.0008876, 0.1183506, 0.0016402, -0.0001077, -0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9929435, 0.0074472, 0.0008877, 0.1183507, 0.0016402, -0.0001077, -0.0], [0.9760436, 0.0073205, 0.0016309, 0.2174457, 0.0016402, -0.0001077, 0.0], [0.9592394, 0.0071945, 0.0021188, 0.2824953, 0.0016402, -0.0001077, 0.0], [0.9523067, 0.0071425, 0.002288, 0.3050502, 0.0016402, -0.0001077, 0.0], [0.9592394, 0.0071945, 0.0021188, 0.2824953, 0.0016402, -0.0001077, 0.0], [0.9760436, 0.0073205, 0.0016309, 0.2174457, 0.0016402, -0.0001077, 0.0], [0.9929435, 0.0074472, 0.0008877, 0.1183507, 0.0016402, -0.0001077, -0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0]],
            "Leg.R": [[-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [0.9929435, -0.0074472, -0.0008876, 0.1183506, -0.0016402, -0.0001077, 0.0], [0.9760436, -0.0073204, -0.0016308, 0.2174458, -0.0016402, -0.0001077, -0.0], [0.9592393, -0.0071944, -0.0021187, 0.2824955, -0.0016402, -0.0001077, -0.0], [0.9523067, -0.0071424, -0.0022878, 0.3050502, -0.0016402, -0.0001077, -0.0], [0.9592393, -0.0071944, -0.0021187, 0.2824955, -0.0016402, -0.0001077, -0.0], [0.9760436, -0.0073204, -0.0016308, 0.2174458, -0.0016402, -0.0001077, -0.0], [0.9929435, -0.0074472, -0.0008876, 0.1183506, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9929435, 0.0074472, -0.0008877, 0.1183507, -0.0016402, -0.0001077, 0.0], [-0.9760436, 0.0073205, -0.0016309, 0.2174457, -0.0016402, -0.0001077, -0.0], [-0.9592394, 0.0071945, -0.0021188, 0.2824953, -0.0016402, -0.0001077, -0.0], [-0.9523067, 0.0071425, -0.002288, 0.3050502, -0.0016402, -0.0001077, -0.0], [-0.9592394, 0.0071945, -0.0021188, 0.2824953, -0.0016402, -0.0001077, -0.0], [-0.9760436, 0.0073205, -0.0016309, 0.2174457, -0.0016402, -0.0001077, -0.0], [-0.9929435, 0.0074472, -0.0008877, 0.1183507, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0]]
          }
        },
        "Zombie_Story": {
          "Celebrate": {
            "Pelvis": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0]],
            "Torso": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0012634, -0.0], [-0.0098061, 0.0098061, -0.0052693, 0.99989, 0.0, 0.0012634, -0.0], [-0.0193298, 0.0193298, -0.0101537, 0.9995747, 0.0, 0.0012634, 0.0], [-0.0281851, 0.0281852, -0.0144944, 0.9991001, 0.0, 0.0012634, 0.0], [-0.0360061, 0.0360061, -0.0181707, 0.9985374, 0.0, 0.0012634, -0.0], [-0.0424642, 0.0424642, -0.021097, 0.9979722, 0.0, 0.0012634, -0.0], [-0.0472852, 0.0472852, -0.0232181, 0.9974914, 0.0, 0.0012634, -0.0], [-0.0502633, 0.0502633, -0.0245015, 0.9971694, 0.0, 0.0012634, 0.0], [-0.0512704, 0.0512704, -0.0249309, 0.9970562, 0.0, 0.0012634, 0.0], [-0.0502633, 0.0502633, -0.0245015, 0.9971694, 0.0, 0.0012634, 0.0], [-0.0472852, 0.0472852, -0.0232181, 0.9974914, 0.0, 0.0012634, -0.0], [-0.0424642, 0.0424642, -0.021097, 0.9979722, 0.0, 0.0012634, -0.0], [-0.0360061, 0.0360061, -0.0181707, 0.9985374, 0.0, 0.0012634, -0.0], [-0.0281851, 0.0281852, -0.0144944, 0.9991001, 0.0, 0.0012634, -0.0], [-0.0193298, 0.0193298, -0.0101537, 0.9995747, 0.0, 0.0012634, -0.0], [-0.0098061, 0.0098061, -0.0052693, 0.99989, 0.0, 0.0012634, 0.0], [0.0, 0.0, -0.0, 1.0, 0.0, 0.0012634, 0.0], [0.0097014, -0.0097014, 0.0054596, 0.999891, 0.0, 0.0012634, 0.0], [0.0189271, -0.0189271, 0.0108858, 0.9995825, 0.0, 0.0012634, -0.0], [0.0273368, -0.0273368, 0.0160372, 0.9991238, 0.0, 0.0012634, -0.0], [0.0346323, -0.0346323, 0.0206692, 0.998586, 0.0, 0.0012634, -0.0], [0.0405653, -0.0405653, 0.0245508, 0.9980512, 0.0, 0.0012634, -0.0], [0.0449416, -0.0449416, 0.0274815, 0.9975998, 0.0, 0.0012634, -0.0], [0.0476225, -0.0476225, 0.0293056, 0.997299, 0.0, 0.0012634, 0.0], [0.0485253, -0.0485253, 0.0299248, 0.9971936, 0.0, 0.0012634, 0.0], [0.0476225, -0.0476225, 0.0293056, 0.997299, 0.0, 0.0012634, 0.0], [0.0449416, -0.0449416, 0.0274815, 0.9975998, 0.0, 0.0012634, -0.0], [0.0405653, -0.0405653, 0.0245508, 0.9980512, 0.0, 0.0012634, -0.0], [0.0346323, -0.0346323, 0.0206692, 0.998586, 0.0, 0.0012634, -0.0], [0.0273368, -0.0273368, 0.0160372, 0.9991238, 0.0, 0.0012634, 0.0], [0.0189271, -0.0189271, 0.0108858, 0.9995825, 0.0, 0.0012634, 0.0], [0.0097014, -0.0097014, 0.0054596, 0.999891, 0.0, 0.0012634, -0.0], [0.0, -0.0, 0.0, 1.0, 0.0, 0.0012634, -0.0]],
            "Head": [[0.0249271, 0.0749063, -0.001873, 0.9968772, 0.0, 0.0050091, 0.0], [0.0303159, 0.0733073, -0.0071222, 0.9968231, -0.0, 0.0050091, 0.0], [0.0345872, 0.0688519, -0.0119844, 0.9969551, 0.0, 0.0050091, 0.0], [0.0376119, 0.061733, -0.016254, 0.9972513, -0.0, 0.0050091, -0.0], [0.039295, 0.0522456, -0.0197731, 0.9976649, 0.0, 0.0050091, -0.0], [0.0395762, 0.0407718, -0.0224363, 0.9981323, 0.0, 0.0050091, -0.0], [0.0384324, 0.0277646, -0.0241901, 0.9985825, -0.0, 0.0050091, -0.0], [0.0358812, 0.0137285, -0.0250287, 0.9989483, -0.0, 0.0050091, 0.0], [0.0319845, -0.0007998, -0.0249846, 0.9991757, 0.0, 0.0050091, -0.0], [0.0268526, -0.0152715, -0.0241183, 0.9992318, 0.0, 0.0050091, 0.0], [0.0206448, -0.0291455, -0.0225071, 0.9991085, 0.0, 0.0050091, -0.0], [0.0135694, -0.0419075, -0.0202359, 0.9988244, 0.0, 0.0050091, 0.0], [0.005879, -0.0530866, -0.0173893, 0.9984212, 0.0, 0.0050091, -0.0], [-0.0021368, -0.0622718, -0.0140492, 0.9979581, -0.0, 0.0050091, -0.0], [-0.010162, -0.0691247, -0.0102947, 0.9975032, -0.0, 0.0050091, 0.0], [-0.0178677, -0.0733905, -0.0062064, 0.997124, -0.0, 0.0050091, 0.0], [-0.0249271, -0.0749063, -0.001873, 0.9968772, -0.0, 0.0050091, -0.0], [-0.0310324, -0.0736066, 0.0026013, 0.9968011, 0.0, 0.0050091, -0.0], [-0.0359111, -0.0695264, 0.0070917, 0.9969083, 0.0, 0.0050091, -0.0], [-0.0393417, -0.0628019, 0.011449, 0.9971846, -0.0, 0.0050091, 0.0], [-0.0411675, -0.0536681, 0.015502, 0.9975894, -0.0, 0.0050091, 0.0], [-0.0413065, -0.0424533, 0.0190641, 0.9980621, -0.0, 0.0050091, -0.0], [-0.039757, -0.0295708, 0.0219454, 0.9985306, 0.0, 0.0050091, 0.0], [-0.0365982, -0.015506, 0.0239682, 0.9989222, 0.0, 0.0050091, -0.0], [-0.0319845, -0.0007998, 0.0249846, 0.9991757, -0.0, 0.0050091, -0.0], [-0.0261354, 0.013972, 0.0248936, 0.9992507, -0.0, 0.0050091, 0.0], [-0.0193195, 0.0282223, 0.0236545, 0.999135, -0.0, 0.0050091, 0.0], [-0.0118379, 0.0413792, 0.0212952, 0.9988464, -0.0, 0.0050091, -0.0], [-0.004005, 0.0529119, 0.017914, 0.9984305, -0.0, 0.0050091, 0.0], [0.0038679, 0.0623552, 0.0136743, 0.9979528, -0.0, 0.0050091, 0.0], [0.0114867, 0.0693319, 0.0087922, 0.9974888, 0.0, 0.0050091, -0.0], [0.0185845, 0.0735683, 0.0035201, 0.9971108, 0.0, 0.0050091, 0.0], [0.0249271, 0.0749063, -0.001873, 0.9968772, -0.0, 0.0050091, 0.0]],
            "Arm.L": [[0.9379014, 0.2697909, 0.1867198, 0.112648, 0.0023272, 0.004189, 0.0], [0.9362216, 0.273228, 0.1840233, 0.1223563, 0.0023272, 0.004189, -0.0], [0.9306219, 0.2830372, 0.1760705, 0.151103, 0.0023272, 0.004189, -0.0], [0.9196049, 0.2976559, 0.1632086, 0.1977139, 0.0023272, 0.0041891, -0.0], [0.9012445, 0.3143991, 0.1457855, 0.260112, 0.0023272, 0.004189, -0.0], [0.8738676, 0.3296642, 0.1238047, 0.3351856, 0.0023272, 0.004189, 0.0], [0.8366518, 0.3396342, 0.0966139, 0.4187222, 0.0023272, 0.0041891, -0.0], [0.7898845, 0.3414218, 0.0629673, 0.5055185, 0.0023272, 0.004189, -0.0], [0.73485, 0.3341694, 0.0217227, 0.5897919, 0.0023272, 0.004189, -0.0], [0.6735972, 0.3194418, -0.0270237, 0.6659532, 0.0023272, 0.004189, -0.0], [0.6088504, 0.3005854, -0.0810727, 0.7296416, 0.0023272, 0.004189, 0.0], [0.5440339, 0.2813796, -0.1362462, 0.778646, 0.0023272, 0.004189, 0.0], [0.4831519, 0.2647328, -0.1875372, 0.81321, 0.0023272, 0.004189, -0.0], [0.4303988, 0.2520914, -0.2305561, 0.8354943, 0.0023272, 0.004189, -0.0], [0.3896267, 0.2436383, -0.262424, 0.8485076, 0.0023272, 0.0041891, 0.0], [0.3638769, 0.2389136, -0.2817883, 0.8550493, 0.0023272, 0.0041891, 0.0], [0.3550748, 0.2374075, -0.2882581, 0.8570104, 0.0023272, 0.004189, 0.0], [0.363877, 0.2389137, -0.2817884, 0.8550492, 0.0023272, 0.004189, -0.0], [0.3896267, 0.2436383, -0.262424, 0.8485076, 0.0023272, 0.004189, 0.0], [0.4303987, 0.2520913, -0.2305562, 0.8354943, 0.0023272, 0.004189, 0.0], [0.4831519, 0.2647328, -0.1875372, 0.81321, 0.0023272, 0.004189, -0.0], [0.5440339, 0.2813796, -0.1362464, 0.7786459, 0.0023272, 0.004189, 0.0], [0.6088504, 0.3005854, -0.0810726, 0.7296416, 0.0023272, 0.004189, -0.0], [0.6735972, 0.3194418, -0.0270236, 0.6659531, 0.0023272, 0.004189, 0.0], [0.7348499, 0.3341694, 0.0217227, 0.5897921, 0.0023272, 0.004189, -0.0], [0.7898844, 0.3414218, 0.0629672, 0.5055186, 0.0023272, 0.0041891, -0.0], [0.8366519, 0.3396341, 0.0966138, 0.4187222, 0.0023272, 0.004189, -0.0], [0.8738675, 0.3296642, 0.1238048, 0.3351858, 0.0023272, 0.004189, -0.0], [0.9012445, 0.314399, 0.1457855, 0.260112, 0.0023272, 0.004189, -0.0], [0.9196049, 0.2976559, 0.1632087, 0.1977139, 0.0023272, 0.004189, -0.0], [0.9306219, 0.2830372, 0.1760705, 0.151103, 0.0023272, 0.004189, -0.0], [0.9362216, 0.273228, 0.1840233, 0.1223562, 0.0023272, 0.004189, -0.0], [0.9379014, 0.2697909, 0.1867198, 0.112648, 0.0023272, 0.004189, 0.0]],
            "Hand.L": [[-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352744, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476386, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352744, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0]],
            "Arm.R": [[0.9379014, -0.2697909, -0.1867198, 0.112648, -0.0023272, 0.004189, 0.0], [0.9362216, -0.273228, -0.1840233, 0.1223563, -0.0023272, 0.004189, -0.0], [0.9306219, -0.2830372, -0.1760705, 0.151103, -0.0023272, 0.004189, -0.0], [0.9196048, -0.2976559, -0.1632087, 0.197714, -0.0023272, 0.004189, -0.0], [0.9012445, -0.314399, -0.1457855, 0.260112, -0.0023272, 0.004189, -0.0], [0.8738675, -0.3296642, -0.1238048, 0.3351858, -0.0023272, 0.004189, -0.0], [0.8366517, -0.3396342, -0.0966138, 0.4187224, -0.0023272, 0.0041891, -0.0], [0.7898844, -0.3414218, -0.0629672, 0.5055186, -0.0023272, 0.004189, -0.0], [0.73485, -0.3341693, -0.0217228, 0.589792, -0.0023272, 0.004189, -0.0], [0.6735972, -0.3194418, 0.0270237, 0.6659532, -0.0023272, 0.004189, -0.0], [0.6088505, -0.3005854, 0.0810727, 0.7296414, -0.0023272, 0.0041891, 0.0], [0.5440339, -0.2813797, 0.1362463, 0.7786459, -0.0023272, 0.004189, -0.0], [0.4831519, -0.2647329, 0.1875372, 0.81321, -0.0023272, 0.004189, -0.0], [0.4303989, -0.2520914, 0.2305561, 0.8354943, -0.0023272, 0.004189, -0.0], [0.3896267, -0.2436384, 0.262424, 0.8485075, -0.0023272, 0.004189, 0.0], [0.363877, -0.2389138, 0.2817883, 0.8550492, -0.0023272, 0.004189, -0.0], [0.3550748, -0.2374075, 0.2882581, 0.8570104, -0.0023272, 0.004189, 0.0], [0.363877, -0.2389137, 0.2817884, 0.8550492, -0.0023272, 0.004189, 0.0], [0.3896267, -0.2436383, 0.262424, 0.8485076, -0.0023272, 0.0041891, -0.0], [0.4303988, -0.2520913, 0.2305561, 0.8354943, -0.0023272, 0.004189, 0.0], [0.4831519, -0.2647329, 0.1875372, 0.81321, -0.0023272, 0.004189, -0.0], [0.5440339, -0.2813795, 0.1362463, 0.778646, -0.0023272, 0.004189, 0.0], [0.6088503, -0.3005854, 0.0810726, 0.7296416, -0.0023272, 0.004189, -0.0], [0.6735972, -0.3194418, 0.0270236, 0.6659532, -0.0023272, 0.004189, 0.0], [0.7348499, -0.3341694, -0.0217228, 0.5897921, -0.0023272, 0.004189, -0.0], [0.7898844, -0.3414218, -0.0629672, 0.5055185, -0.0023272, 0.004189, -0.0], [0.8366518, -0.3396342, -0.0966139, 0.4187221, -0.0023272, 0.004189, -0.0], [0.8738675, -0.3296642, -0.1238048, 0.3351858, -0.0023272, 0.004189, 0.0], [0.9012445, -0.3143992, -0.1457855, 0.2601119, -0.0023272, 0.004189, -0.0], [0.9196049, -0.2976559, -0.1632087, 0.1977141, -0.0023272, 0.004189, -0.0], [0.9306219, -0.2830372, -0.1760705, 0.151103, -0.0023272, 0.004189, -0.0], [0.9362216, -0.273228, -0.1840233, 0.1223562, -0.0023272, 0.004189, -0.0], [0.9379014, -0.2697909, -0.1867198, 0.112648, -0.0023272, 0.004189, 0.0]],
            "Hand.R": [[-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476386, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352744, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352744, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0]],
            "Rifle_Carry": [[0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0]],
            "Leg.L": [[0.9992001, 0.0399893, 1e-07, 2e-07, 0.0016402, -0.0001077, -0.0], [-0.9991997, -0.0399893, 3.45e-05, 0.000864, 0.0016402, -0.0001077, 0.0], [-0.9991943, -0.0399891, 0.0001369, 0.0034228, 0.0016402, -0.0001077, -0.0], [-0.9991714, -0.0399882, 0.0003032, 0.0075778, 0.0016402, -0.0001077, -0.0], [-0.9991133, -0.0399859, 0.000527, 0.0131693, 0.0016402, -0.0001077, -0.0], [-0.9990003, -0.0399813, 0.0007996, 0.0199821, 0.0016402, -0.0001077, -0.0], [-0.9988146, -0.0399739, 0.0011107, 0.0277536, 0.0016402, -0.0001077, 0.0], [-0.9985447, -0.0399631, 0.0014481, 0.0361842, 0.0016402, -0.0001077, 0.0], [-0.9981886, -0.0399489, 0.0017988, 0.044949, 0.0016402, -0.0001077, 0.0], [-0.9977555, -0.0399315, 0.0021495, 0.0537103, 0.0016402, -0.0001077, 0.0], [-0.9972665, -0.039912, 0.0024865, 0.062131, 0.0016402, -0.0001077, 0.0], [-0.996753, -0.0398914, 0.0027969, 0.0698877, 0.0016402, -0.0001077, 0.0], [-0.9962533, -0.0398714, 0.0030689, 0.076683, 0.0016402, -0.0001077, 0.0], [-0.9958085, -0.0398536, 0.003292, 0.0822571, 0.0016402, -0.0001077, 0.0], [-0.9954579, -0.0398396, 0.0034577, 0.0863974, 0.0016402, -0.0001077, 0.0], [-0.9952334, -0.0398306, 0.0035597, 0.0889463, 0.0016402, -0.0001077, 0.0], [-0.9951561, -0.0398275, 0.0035941, 0.0898068, 0.0016402, -0.0001077, -0.0], [-0.9952334, -0.0398306, 0.0035597, 0.0889463, 0.0016402, -0.0001077, 0.0], [-0.9954579, -0.0398396, 0.0034577, 0.0863974, 0.0016402, -0.0001077, 0.0], [-0.9958085, -0.0398536, 0.003292, 0.0822571, 0.0016402, -0.0001077, 0.0], [-0.9962533, -0.0398714, 0.0030689, 0.076683, 0.0016402, -0.0001077, 0.0], [-0.996753, -0.0398914, 0.0027969, 0.0698877, 0.0016402, -0.0001077, 0.0], [-0.9972665, -0.039912, 0.0024865, 0.062131, 0.0016402, -0.0001077, 0.0], [-0.9977555, -0.0399315, 0.0021495, 0.0537103, 0.0016402, -0.0001077, 0.0], [-0.9981886, -0.0399489, 0.0017988, 0.044949, 0.0016402, -0.0001077, 0.0], [-0.9985447, -0.0399631, 0.0014481, 0.0361842, 0.0016402, -0.0001077, 0.0], [-0.9988146, -0.0399739, 0.0011107, 0.0277536, 0.0016402, -0.0001077, 0.0], [-0.9990003, -0.0399813, 0.0007996, 0.0199821, 0.0016402, -0.0001077, -0.0], [-0.9991133, -0.0399859, 0.000527, 0.0131693, 0.0016402, -0.0001077, -0.0], [-0.9991714, -0.0399882, 0.0003032, 0.0075778, 0.0016402, -0.0001077, -0.0], [-0.9991943, -0.0399891, 0.0001369, 0.0034228, 0.0016402, -0.0001077, -0.0], [-0.9991997, -0.0399893, 3.45e-05, 0.000864, 0.0016402, -0.0001077, 0.0], [0.9992001, 0.0399893, 1e-07, 2e-07, 0.0016402, -0.0001077, -0.0]],
            "Leg.R": [[-0.9992001, 0.0399893, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [0.9991997, -0.0399893, -3.45e-05, 0.000864, -0.0016402, -0.0001077, -0.0], [0.9991943, -0.0399891, -0.0001369, 0.0034228, -0.0016402, -0.0001077, 0.0], [0.9991714, -0.0399882, -0.0003032, 0.0075778, -0.0016402, -0.0001077, 0.0], [0.9991133, -0.0399859, -0.000527, 0.0131693, -0.0016402, -0.0001077, 0.0], [0.9990003, -0.0399813, -0.0007996, 0.0199821, -0.0016402, -0.0001077, 0.0], [0.9988146, -0.0399739, -0.0011107, 0.0277536, -0.0016402, -0.0001077, -0.0], [0.9985447, -0.0399631, -0.0014481, 0.0361842, -0.0016402, -0.0001077, -0.0], [0.9981886, -0.0399489, -0.0017988, 0.044949, -0.0016402, -0.0001077, -0.0], [0.9977555, -0.0399315, -0.0021495, 0.0537103, -0.0016402, -0.0001077, -0.0], [0.9972665, -0.039912, -0.0024865, 0.062131, -0.0016402, -0.0001077, -0.0], [0.996753, -0.0398914, -0.0027969, 0.0698877, -0.0016402, -0.0001077, -0.0], [0.9962533, -0.0398714, -0.0030689, 0.076683, -0.0016402, -0.0001077, -0.0], [0.9958085, -0.0398536, -0.003292, 0.0822571, -0.0016402, -0.0001077, -0.0], [0.9954579, -0.0398396, -0.0034577, 0.0863974, -0.0016402, -0.0001077, -0.0], [0.9952334, -0.0398306, -0.0035597, 0.0889463, -0.0016402, -0.0001077, -0.0], [0.9951561, -0.0398275, -0.0035941, 0.0898068, -0.0016402, -0.0001077, 0.0], [0.9952334, -0.0398306, -0.0035597, 0.0889463, -0.0016402, -0.0001077, -0.0], [0.9954579, -0.0398396, -0.0034577, 0.0863974, -0.0016402, -0.0001077, -0.0], [0.9958085, -0.0398536, -0.003292, 0.0822571, -0.0016402, -0.0001077, -0.0], [0.9962533, -0.0398714, -0.0030689, 0.076683, -0.0016402, -0.0001077, -0.0], [0.996753, -0.0398914, -0.0027969, 0.0698877, -0.0016402, -0.0001077, -0.0], [0.9972665, -0.039912, -0.0024865, 0.062131, -0.0016402, -0.0001077, -0.0], [0.9977555, -0.0399315, -0.0021495, 0.0537103, -0.0016402, -0.0001077, -0.0], [0.9981886, -0.0399489, -0.0017988, 0.044949, -0.0016402, -0.0001077, -0.0], [0.9985447, -0.0399631, -0.0014481, 0.0361842, -0.0016402, -0.0001077, -0.0], [0.9988146, -0.0399739, -0.0011107, 0.0277536, -0.0016402, -0.0001077, -0.0], [0.9990003, -0.0399813, -0.0007996, 0.0199821, -0.0016402, -0.0001077, 0.0], [0.9991133, -0.0399859, -0.000527, 0.0131693, -0.0016402, -0.0001077, 0.0], [0.9991714, -0.0399882, -0.0003032, 0.0075778, -0.0016402, -0.0001077, 0.0], [0.9991943, -0.0399891, -0.0001369, 0.0034228, -0.0016402, -0.0001077, 0.0], [0.9991997, -0.0399893, -3.45e-05, 0.000864, -0.0016402, -0.0001077, -0.0], [-0.9992001, 0.0399893, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0]]
          },
          "Idle": {
            "Pelvis": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0]],
            "Torso": [[0.0174991, 0.0, 0.0, 0.9998469, 0.0, 0.0012634, 0.0], [0.0191065, 0.0064564, -0.0037136, 0.9997897, 0.0, 0.0012634, 0.0], [0.0206394, 0.0127899, -0.0073836, 0.999678, 0.0, 0.0012634, 0.0], [0.0220751, 0.0188928, -0.0109454, 0.9995179, 0.0, 0.0012634, 0.0], [0.0233945, 0.0246616, -0.014335, 0.9993193, 0.0, 0.0012634, 0.0], [0.0245824, 0.0299994, -0.0174911, 0.9990945, 0.0, 0.0012634, 0.0], [0.0256273, 0.0348173, -0.0203561, 0.9988577, 0.0, 0.0012634, 0.0], [0.0265206, 0.0390354, -0.022877, 0.9986238, 0.0, 0.0012634, 0.0], [0.0272565, 0.0425843, -0.0250072, 0.9984079, 0.0, 0.0012634, 0.0], [0.0278315, 0.0454061, -0.0267069, 0.9982237, 0.0, 0.0012634, 0.0], [0.0282432, 0.0474549, -0.0279443, 0.9980829, 0.0, 0.0012634, 0.0], [0.0284906, 0.0486976, -0.0286962, 0.9979947, 0.0, 0.0012634, 0.0], [0.028573, 0.0491141, -0.0289484, 0.9979646, 0.0, 0.0012634, 0.0], [0.0284906, 0.0486976, -0.0286962, 0.9979947, 0.0, 0.0012634, 0.0], [0.0282432, 0.0474549, -0.0279443, 0.9980829, 0.0, 0.0012634, 0.0], [0.0278315, 0.0454061, -0.0267069, 0.9982237, 0.0, 0.0012634, 0.0], [0.0272565, 0.0425843, -0.0250072, 0.9984079, 0.0, 0.0012634, 0.0], [0.0265206, 0.0390354, -0.022877, 0.9986238, 0.0, 0.0012634, 0.0], [0.0256273, 0.0348173, -0.0203561, 0.9988577, 0.0, 0.0012634, 0.0], [0.0245824, 0.0299994, -0.0174911, 0.9990945, 0.0, 0.0012634, 0.0], [0.0233945, 0.0246616, -0.014335, 0.9993193, 0.0, 0.0012634, 0.0], [0.0220751, 0.0188928, -0.0109454, 0.9995179, 0.0, 0.0012634, 0.0], [0.0206394, 0.0127899, -0.0073836, 0.999678, 0.0, 0.0012634, 0.0], [0.0191065, 0.0064564, -0.0037136, 0.9997897, 0.0, 0.0012634, 0.0], [0.0174991, 0.0, -0.0, 0.9998469, 0.0, 0.0012634, 0.0], [0.0158439, -0.0064684, 0.0036925, 0.9998468, 0.0, 0.0012634, 0.0], [0.0141706, -0.0128374, 0.0073007, 0.9997905, 0.0, 0.0012634, 0.0], [0.0125118, -0.0189966, 0.0107641, 0.9996833, 0.0, 0.0012634, 0.0], [0.0109015, -0.0248388, 0.0140256, 0.9995337, 0.0, 0.0012634, 0.0], [0.0093749, -0.0302621, 0.0170325, 0.9993529, 0.0, 0.0012634, 0.0], [0.0079667, -0.0351717, 0.0197374, 0.9991546, 0.0, 0.0012634, 0.0], [0.0067101, -0.0394814, 0.0220984, 0.9989534, 0.0, 0.0012634, 0.0], [0.0056357, -0.0431157, 0.0240794, 0.998764, 0.0, 0.0012634, 0.0], [0.0047701, -0.0460108, 0.0256511, 0.9986002, 0.0, 0.0012634, 0.0], [0.0041354, -0.0481159, 0.0267904, 0.9984739, 0.0, 0.0012634, 0.0], [0.0037479, -0.0493939, 0.0274805, 0.9983942, 0.0, 0.0012634, 0.0], [0.0036176, -0.0498223, 0.0277116, 0.9983671, 0.0, 0.0012634, 0.0], [0.0037479, -0.0493939, 0.0274805, 0.9983942, 0.0, 0.0012634, 0.0], [0.0041354, -0.0481159, 0.0267904, 0.9984739, 0.0, 0.0012634, 0.0], [0.0047701, -0.0460108, 0.0256511, 0.9986002, 0.0, 0.0012634, 0.0], [0.0056357, -0.0431157, 0.0240794, 0.998764, 0.0, 0.0012634, 0.0], [0.0067101, -0.0394814, 0.0220984, 0.9989534, 0.0, 0.0012634, 0.0], [0.0079667, -0.0351717, 0.0197374, 0.9991546, 0.0, 0.0012634, 0.0], [0.0093749, -0.0302621, 0.0170325, 0.9993529, 0.0, 0.0012634, 0.0], [0.0109015, -0.0248388, 0.0140256, 0.9995337, 0.0, 0.0012634, 0.0], [0.0125118, -0.0189966, 0.0107641, 0.9996833, 0.0, 0.0012634, 0.0], [0.0141706, -0.0128374, 0.0073007, 0.9997905, 0.0, 0.0012634, 0.0], [0.0158439, -0.0064684, 0.0036925, 0.9998468, 0.0, 0.0012634, 0.0], [0.0174991, -0.0, 0.0, 0.9998469, 0.0, 0.0012634, 0.0]],
            "Head": [[0.0137996, 0.0, 0.0, 0.9999048, 0.0, 0.0050091, 0.0], [0.0124934, 0.0143153, -0.0034426, 0.9998136, 0.0, 0.0050091, -0.0], [0.0106886, 0.0283936, -0.0067771, 0.9995167, -0.0, 0.0050091, 0.0], [0.0084246, 0.0419947, -0.0099299, 0.999033, -0.0, 0.0050091, -0.0], [0.0057532, 0.0548863, -0.0128351, 0.9983935, -0.0, 0.0050091, -0.0], [0.0027365, 0.0668484, -0.015436, 0.99764, -0.0, 0.0050091, 0.0], [-0.0005553, 0.0776767, -0.0176871, 0.9968215, -0.0, 0.0050091, 0.0], [-0.004047, 0.0871867, -0.0195542, 0.9959918, -0.0, 0.0050091, -0.0], [-0.0076605, 0.0952163, -0.0210152, 0.9952053, -0.0, 0.0050091, -0.0], [-0.0113178, 0.1016281, -0.0220596, 0.9945135, 0.0, 0.0050091, 0.0], [-0.0149433, 0.106312, -0.0226871, 0.9939617, -0.0, 0.0050091, -0.0], [-0.0184658, 0.1091867, -0.0229067, 0.9935857, 0.0, 0.0050091, 0.0], [-0.0218205, 0.1102008, -0.0227348, 0.9934097, -0.0, 0.0050091, 0.0], [-0.0249498, 0.1093338, -0.0221936, 0.9934441, 0.0, 0.0050091, 0.0], [-0.0278045, 0.1065967, -0.0213095, 0.993685, 0.0, 0.0050091, -0.0], [-0.0303438, 0.1020315, -0.0201111, 0.9941149, -0.0, 0.0050091, -0.0], [-0.0325357, 0.0957119, -0.0186285, 0.9947028, -0.0, 0.0050091, -0.0], [-0.0343566, 0.0877415, -0.0168917, 0.9954073, 0.0, 0.0050091, -0.0], [-0.0357906, 0.0782534, -0.0149303, 0.996179, 0.0, 0.0050091, 0.0], [-0.0368293, 0.067408, -0.0127729, 0.9969637, -0.0, 0.0050091, 0.0], [-0.0374704, 0.0553905, -0.0104472, 0.9977067, -0.0, 0.0050091, -0.0], [-0.0377173, 0.0424085, -0.0079801, 0.9983563, -0.0, 0.0050091, -0.0], [-0.0375781, 0.0286877, -0.0053984, 0.9988673, -0.0, 0.0050091, 0.0], [-0.0370647, 0.0144683, -0.002729, 0.9992045, 0.0, 0.0050091, 0.0], [-0.0361921, 0.0, -0.0, 0.9993448, 0.0, 0.0050091, 0.0], [-0.0349778, -0.0144625, 0.0027593, 0.9992797, -0.0, 0.0050091, 0.0], [-0.0334414, -0.0286651, 0.0055171, 0.9990143, -0.0, 0.0050091, 0.0], [-0.0316038, -0.0423588, 0.0082396, 0.9985685, 0.0, 0.0050091, -0.0], [-0.0294876, -0.0553052, 0.0108899, 0.9979746, -0.0, 0.0050091, -0.0], [-0.0271171, -0.0672803, 0.0134288, 0.9972752, -0.0, 0.0050091, 0.0], [-0.0245181, -0.0780795, 0.0158147, 0.9965201, -0.0, 0.0050091, -0.0], [-0.0217188, -0.08752, 0.0180041, 0.9957632, -0.0, 0.0050091, 0.0], [-0.01875, -0.0954445, 0.0199529, 0.9950581, -0.0, 0.0050091, -0.0], [-0.0156459, -0.1017231, 0.0216171, 0.9944548, 0.0, 0.0050091, -0.0], [-0.0124445, -0.1062547, 0.0229543, 0.9939961, 0.0, 0.0050091, 0.0], [-0.0091882, -0.108968, 0.0239251, 0.9937148, -0.0, 0.0050091, 0.0], [-0.0059238, -0.109823, 0.024495, 0.9936317, 0.0, 0.0050091, -0.0], [-0.0027028, -0.1088095, 0.0246358, 0.9937537, -0.0, 0.0050091, 0.0], [0.0004194, -0.1059487, 0.0243274, 0.9940739, 0.0, 0.0050091, 0.0], [0.0033839, -0.1012909, 0.0235594, 0.9945721, -0.0, 0.0050091, 0.0], [0.0061297, -0.094916, 0.0223325, 0.9952159, 0.0, 0.0050091, 0.0], [0.0085957, -0.0869315, 0.0206593, 0.995963, -0.0, 0.0050091, 0.0], [0.0107222, -0.0774717, 0.0185647, 0.9967641, 0.0, 0.0050091, -0.0], [0.0124535, -0.0666949, 0.0160864, 0.997566, -0.0, 0.0050091, 0.0], [0.0137401, -0.0547819, 0.0132738, 0.9983156, -0.0, 0.0050091, -0.0], [0.0145414, -0.0419331, 0.0101868, 0.9989626, -0.0, 0.0050091, -0.0], [0.0148276, -0.0283653, 0.0068946, 0.9994639, -0.0, 0.0050091, 0.0], [0.0145814, -0.014308, 0.0034725, 0.9997853, -0.0, 0.0050091, 0.0], [0.0137996, -0.0, 0.0, 0.9999048, -0.0, 0.0050091, 0.0]],
            "Arm.L": [[-0.9431271, -0.2446871, -0.2236202, 0.0251696, 0.0023272, 0.0041891, -0.0], [-0.9430295, -0.2438111, -0.2245397, 0.0288724, 0.0023272, 0.0041891, -0.0], [-0.9429194, -0.2429462, -0.2254401, 0.0325115, 0.0023272, 0.004189, -0.0], [-0.9428, -0.2421075, -0.2263061, 0.0360244, 0.0023272, 0.0041891, -0.0], [-0.942675, -0.2413096, -0.2271236, 0.0393509, 0.0023272, 0.004189, -0.0], [-0.9425486, -0.2405672, -0.2278789, 0.0424345, 0.0023272, 0.0041891, -0.0], [-0.9424259, -0.2398934, -0.2285598, 0.0452224, 0.0023272, 0.004189, -0.0], [-0.9423115, -0.2393007, -0.2291553, 0.0476667, 0.0023272, 0.004189, -0.0], [-0.9422102, -0.2387999, -0.229656, 0.0497263, 0.0023272, 0.004189, -0.0], [-0.9421264, -0.2384004, -0.2300536, 0.0513657, 0.0023272, 0.004189, -0.0], [-0.9420637, -0.2381095, -0.2303422, 0.052557, 0.0023272, 0.004189, -0.0], [-0.9420249, -0.2379328, -0.2305173, 0.05328, 0.0023272, 0.004189, -0.0], [-0.9420118, -0.2378735, -0.230576, 0.0535223, 0.0023272, 0.004189, -0.0], [-0.9420249, -0.2379328, -0.2305173, 0.05328, 0.0023272, 0.004189, -0.0], [-0.9420637, -0.2381095, -0.2303422, 0.052557, 0.0023272, 0.004189, -0.0], [-0.9421264, -0.2384004, -0.2300536, 0.0513657, 0.0023272, 0.004189, -0.0], [-0.9422102, -0.2387999, -0.229656, 0.0497263, 0.0023272, 0.004189, -0.0], [-0.9423115, -0.2393007, -0.2291553, 0.0476667, 0.0023272, 0.004189, -0.0], [-0.9424259, -0.2398934, -0.2285598, 0.0452224, 0.0023272, 0.004189, -0.0], [-0.9425486, -0.2405672, -0.2278789, 0.0424345, 0.0023272, 0.0041891, -0.0], [-0.942675, -0.2413096, -0.2271236, 0.0393509, 0.0023272, 0.004189, -0.0], [-0.9428, -0.2421075, -0.2263061, 0.0360244, 0.0023272, 0.0041891, -0.0], [-0.9429194, -0.2429462, -0.2254401, 0.0325115, 0.0023272, 0.004189, -0.0], [-0.9430295, -0.2438111, -0.2245397, 0.0288724, 0.0023272, 0.0041891, -0.0], [-0.9431271, -0.2446871, -0.2236202, 0.0251696, 0.0023272, 0.0041891, -0.0], [-0.9432104, -0.2455592, -0.2226973, 0.0214664, 0.0023272, 0.004189, -0.0], [-0.9432783, -0.2464122, -0.2217869, 0.017826, 0.0023272, 0.004189, -0.0], [-0.9433306, -0.2472321, -0.2209047, 0.0143109, 0.0023272, 0.0041891, -0.0], [-0.9433682, -0.2480053, -0.2200664, 0.0109817, 0.0023272, 0.004189, -0.0], [-0.9433927, -0.2487192, -0.2192867, 0.007895, 0.0023272, 0.0041891, -0.0], [-0.9434063, -0.2493623, -0.2185796, 0.0051037, 0.0023272, 0.004189, -0.0], [-0.9434115, -0.2499242, -0.2179579, 0.0026557, 0.0023272, 0.004189, -0.0], [-0.9434109, -0.2503964, -0.217433, 0.0005931, 0.0023272, 0.004189, 0.0], [0.9434073, 0.2507715, 0.2170144, 0.0010491, 0.0023272, 0.0041891, -0.0], [0.9434029, 0.2510434, 0.2167097, 0.0022424, 0.0023272, 0.004189, -0.0], [0.9433995, 0.2512083, 0.2165246, 0.0029668, 0.0023272, 0.004189, -0.0], [0.9433983, 0.2512636, 0.2164626, 0.0032096, 0.0023272, 0.004189, -0.0], [0.9433995, 0.2512083, 0.2165246, 0.0029668, 0.0023272, 0.004189, -0.0], [0.9434029, 0.2510434, 0.2167097, 0.0022424, 0.0023272, 0.004189, -0.0], [0.9434073, 0.2507715, 0.2170144, 0.0010491, 0.0023272, 0.0041891, -0.0], [-0.9434109, -0.2503964, -0.217433, 0.0005931, 0.0023272, 0.004189, 0.0], [-0.9434115, -0.2499242, -0.2179579, 0.0026557, 0.0023272, 0.004189, -0.0], [-0.9434063, -0.2493623, -0.2185796, 0.0051037, 0.0023272, 0.004189, -0.0], [-0.9433927, -0.2487192, -0.2192867, 0.007895, 0.0023272, 0.0041891, -0.0], [-0.9433682, -0.2480053, -0.2200664, 0.0109817, 0.0023272, 0.004189, -0.0], [-0.9433306, -0.2472321, -0.2209047, 0.0143109, 0.0023272, 0.0041891, -0.0], [-0.9432783, -0.2464122, -0.2217869, 0.017826, 0.0023272, 0.004189, -0.0], [-0.9432104, -0.2455592, -0.2226973, 0.0214664, 0.0023272, 0.004189, -0.0], [-0.9431271, -0.2446871, -0.2236202, 0.0251696, 0.0023272, 0.0041891, -0.0]],
            "Hand.L": [[-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352744, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352744, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0]],
            "Arm.R": [[-0.9431271, 0.2446871, 0.2236202, 0.0251696, -0.0023272, 0.0041891, -0.0], [-0.9432104, 0.2455591, 0.2226973, 0.0214664, -0.0023272, 0.004189, -0.0], [-0.9432783, 0.2464122, 0.2217869, 0.017826, -0.0023272, 0.004189, -0.0], [-0.9433306, 0.2472321, 0.2209047, 0.014311, -0.0023272, 0.0041891, -0.0], [-0.9433682, 0.2480053, 0.2200664, 0.0109816, -0.0023272, 0.0041891, -0.0], [-0.9433927, 0.2487192, 0.2192867, 0.007895, -0.0023272, 0.004189, -0.0], [-0.9434063, 0.2493623, 0.2185796, 0.0051037, -0.0023272, 0.004189, -0.0], [-0.9434115, 0.2499243, 0.217958, 0.0026557, -0.0023272, 0.004189, -0.0], [-0.9434109, 0.2503964, 0.2174331, 0.000593, -0.0023272, 0.004189, -0.0], [0.9434074, -0.2507715, -0.2170143, 0.001049, -0.0023272, 0.004189, -0.0], [0.9434029, -0.2510435, -0.2167097, 0.0022424, -0.0023272, 0.004189, 0.0], [0.9433995, -0.2512083, -0.2165246, 0.0029668, -0.0023272, 0.004189, -0.0], [0.9433983, -0.2512635, -0.2164625, 0.0032096, -0.0023272, 0.004189, -0.0], [0.9433995, -0.2512083, -0.2165246, 0.0029668, -0.0023272, 0.004189, -0.0], [0.9434029, -0.2510435, -0.2167097, 0.0022424, -0.0023272, 0.004189, 0.0], [0.9434074, -0.2507715, -0.2170143, 0.001049, -0.0023272, 0.004189, -0.0], [-0.9434109, 0.2503964, 0.2174331, 0.000593, -0.0023272, 0.004189, -0.0], [-0.9434115, 0.2499243, 0.217958, 0.0026557, -0.0023272, 0.004189, -0.0], [-0.9434063, 0.2493623, 0.2185796, 0.0051037, -0.0023272, 0.004189, -0.0], [-0.9433927, 0.2487192, 0.2192867, 0.007895, -0.0023272, 0.004189, -0.0], [-0.9433682, 0.2480053, 0.2200664, 0.0109816, -0.0023272, 0.0041891, -0.0], [-0.9433306, 0.2472321, 0.2209047, 0.014311, -0.0023272, 0.0041891, -0.0], [-0.9432783, 0.2464122, 0.2217869, 0.017826, -0.0023272, 0.004189, -0.0], [-0.9432104, 0.2455591, 0.2226973, 0.0214664, -0.0023272, 0.004189, -0.0], [-0.9431271, 0.2446871, 0.2236202, 0.0251696, -0.0023272, 0.0041891, -0.0], [-0.9430295, 0.2438111, 0.2245397, 0.0288724, -0.0023272, 0.004189, -0.0], [-0.9429194, 0.2429462, 0.2254401, 0.0325115, -0.0023272, 0.004189, -0.0], [-0.9428, 0.2421074, 0.2263061, 0.0360243, -0.0023272, 0.0041891, -0.0], [-0.942675, 0.2413095, 0.2271236, 0.0393509, -0.0023272, 0.004189, -0.0], [-0.9425486, 0.2405672, 0.2278789, 0.0424345, -0.0023272, 0.0041891, -0.0], [-0.9424259, 0.2398934, 0.2285598, 0.0452224, -0.0023272, 0.004189, -0.0], [-0.9423114, 0.2393007, 0.2291554, 0.0476668, -0.0023272, 0.004189, -0.0], [-0.9422102, 0.2387999, 0.229656, 0.0497263, -0.0023272, 0.004189, -0.0], [-0.9421265, 0.2384004, 0.2300536, 0.0513657, -0.0023272, 0.004189, -0.0], [-0.9420637, 0.2381095, 0.2303422, 0.052557, -0.0023272, 0.004189, -0.0], [-0.9420249, 0.2379329, 0.2305172, 0.05328, -0.0023272, 0.004189, -0.0], [-0.9420118, 0.2378735, 0.230576, 0.0535223, -0.0023272, 0.004189, -0.0], [-0.9420249, 0.2379329, 0.2305172, 0.05328, -0.0023272, 0.004189, -0.0], [-0.9420637, 0.2381095, 0.2303422, 0.052557, -0.0023272, 0.004189, -0.0], [-0.9421265, 0.2384004, 0.2300536, 0.0513657, -0.0023272, 0.004189, -0.0], [-0.9422102, 0.2387999, 0.229656, 0.0497263, -0.0023272, 0.004189, -0.0], [-0.9423114, 0.2393007, 0.2291554, 0.0476668, -0.0023272, 0.004189, -0.0], [-0.9424259, 0.2398934, 0.2285598, 0.0452224, -0.0023272, 0.004189, -0.0], [-0.9425486, 0.2405672, 0.2278789, 0.0424345, -0.0023272, 0.0041891, -0.0], [-0.942675, 0.2413095, 0.2271236, 0.0393509, -0.0023272, 0.004189, -0.0], [-0.9428, 0.2421074, 0.2263061, 0.0360243, -0.0023272, 0.0041891, -0.0], [-0.9429194, 0.2429462, 0.2254401, 0.0325115, -0.0023272, 0.004189, -0.0], [-0.9430295, 0.2438111, 0.2245397, 0.0288724, -0.0023272, 0.004189, -0.0], [-0.9431271, 0.2446871, 0.2236202, 0.0251696, -0.0023272, 0.0041891, -0.0]],
            "Hand.R": [[-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352744, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352744, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0]],
            "Rifle_Carry": [[0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0]],
            "Leg.L": [[0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0]],
            "Leg.R": [[-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0]]
          },
          "PanicRun": {
            "Pelvis": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0]],
            "Torso": [[0.1345904, 0.0, 0.0, 0.9909014, 0.0, 0.0012634, 0.0], [0.134195, 0.0229176, -0.0169843, 0.9905443, 0.0, 0.0012634, 0.0], [0.1334046, 0.0396797, -0.0293991, 0.9898305, 0.0, 0.0012634, 0.0], [0.1330096, 0.0458096, -0.0339365, 0.9894738, 0.0, 0.0012634, -0.0], [0.1334046, 0.0396797, -0.0293991, 0.9898305, 0.0, 0.0012634, 0.0], [0.134195, 0.0229176, -0.0169843, 0.9905443, 0.0, 0.0012634, 0.0], [0.1345904, 0.0, -0.0, 0.9909014, 0.0, 0.0012634, 0.0], [0.134195, -0.0229176, 0.0169843, 0.9905443, 0.0, 0.0012634, 0.0], [0.1334046, -0.0396797, 0.0293991, 0.9898305, 0.0, 0.0012634, 0.0], [0.1330096, -0.0458096, 0.0339365, 0.9894738, 0.0, 0.0012634, -0.0], [0.1334046, -0.0396797, 0.0293991, 0.9898305, 0.0, 0.0012634, 0.0], [0.134195, -0.0229176, 0.0169843, 0.9905443, 0.0, 0.0012634, 0.0], [0.1345904, -0.0, 0.0, 0.9909014, 0.0, 0.0012634, 0.0]],
            "Head": [[-0.0596027, 0.2372548, 0.0145858, 0.9695076, 0.0, 0.0050091, -0.0], [-0.0658805, 0.2066957, 0.0011458, 0.9761841, -0.0, 0.0050091, 0.0], [-0.0758692, 0.1209445, -0.012598, 0.9896755, -0.0, 0.0050091, -0.0], [-0.0862656, 0.0021571, -0.0249042, 0.9959585, 0.0, 0.0050091, -0.0], [-0.0954269, -0.1169772, -0.0332057, 0.9879815, -0.0, 0.0050091, -0.0], [-0.102947, -0.2038144, -0.0344108, 0.9729736, -0.0, 0.0050091, 0.0], [-0.1079834, -0.2362293, -0.0264253, 0.9653171, 0.0, 0.0050091, -0.0], [-0.1080756, -0.2064524, -0.0100921, 0.9724172, 0.0, 0.0050091, 0.0], [-0.1005848, -0.1212215, 0.0095707, 0.9874697, 0.0, 0.0050091, -0.0], [-0.0862656, -0.0021571, 0.0249041, 0.9959585, -0.0, 0.0050091, -0.0], [-0.0707001, 0.1177706, 0.0302712, 0.9900582, -0.0, 0.0050091, -0.0], [-0.0607327, 0.205113, 0.0255559, 0.9765179, 0.0, 0.0050091, 0.0], [-0.0596027, 0.2372548, 0.0145858, 0.9695076, -0.0, 0.0050091, -0.0]],
            "Arm.L": [[0.4636381, 0.2244723, -0.2737691, 0.8122207, 0.0023272, 0.004189, 0.0], [0.544685, 0.2441303, -0.1972363, 0.7776995, 0.0023272, 0.004189, 0.0], [0.5982322, 0.2638609, -0.1389795, 0.7437609, 0.0023272, 0.004189, -0.0], [0.616514, 0.2721261, -0.117617, 0.7293997, 0.0023272, 0.004189, 0.0], [0.5982322, 0.2638609, -0.1389795, 0.7437609, 0.0023272, 0.004189, -0.0], [0.544685, 0.2441303, -0.1972363, 0.7776995, 0.0023272, 0.004189, 0.0], [0.4636381, 0.2244723, -0.2737691, 0.8122207, 0.0023272, 0.004189, 0.0], [0.3745459, 0.2131705, -0.342696, 0.8347654, 0.0023272, 0.0041891, 0.0], [0.3049123, 0.2094783, -0.3861278, 0.8450164, 0.0023272, 0.0041891, -0.0], [0.2785932, 0.208901, -0.4002658, 0.8476636, 0.0023272, 0.0041891, 0.0], [0.3049123, 0.2094783, -0.3861278, 0.8450164, 0.0023272, 0.0041891, -0.0], [0.3745459, 0.2131705, -0.342696, 0.8347654, 0.0023272, 0.0041891, 0.0], [0.4636381, 0.2244723, -0.2737691, 0.8122207, 0.0023272, 0.004189, 0.0]],
            "Hand.L": [[-0.0476385, -0.141935, 0.1352744, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352744, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352744, 0.9794314, -0.0, 0.0031526, -0.0]],
            "Arm.R": [[0.4636381, -0.2244723, 0.2737691, 0.8122207, -0.0023272, 0.004189, 0.0], [0.3745459, -0.2131705, 0.342696, 0.8347654, -0.0023272, 0.0041891, 0.0], [0.3049123, -0.2094783, 0.3861278, 0.8450164, -0.0023272, 0.0041891, -0.0], [0.2785932, -0.208901, 0.4002658, 0.8476636, -0.0023272, 0.0041891, 0.0], [0.3049123, -0.2094783, 0.3861278, 0.8450164, -0.0023272, 0.0041891, -0.0], [0.3745459, -0.2131705, 0.342696, 0.8347654, -0.0023272, 0.0041891, 0.0], [0.4636381, -0.2244723, 0.2737691, 0.8122207, -0.0023272, 0.004189, 0.0], [0.544685, -0.2441303, 0.1972363, 0.7776995, -0.0023272, 0.004189, 0.0], [0.5982322, -0.2638609, 0.1389795, 0.7437609, -0.0023272, 0.004189, -0.0], [0.616514, -0.2721261, 0.117617, 0.7293997, -0.0023272, 0.004189, 0.0], [0.5982322, -0.2638609, 0.1389795, 0.7437609, -0.0023272, 0.004189, -0.0], [0.544685, -0.2441303, 0.1972363, 0.7776995, -0.0023272, 0.004189, 0.0], [0.4636381, -0.2244723, 0.2737691, 0.8122207, -0.0023272, 0.004189, 0.0]],
            "Hand.R": [[-0.0476385, 0.141935, -0.1352744, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352744, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352744, 0.9794314, 0.0, 0.0031526, -0.0]],
            "Rifle_Carry": [[-0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [-0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [-0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [-0.0, -0.0, -0.0, 1.0, 0.0, -0.0055411, -0.0], [-0.0, 0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0]],
            "Leg.L": [[0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [-0.9785215, -0.007339, 0.001545, 0.2060085, 0.0016402, -0.0001077, 0.0], [-0.9360815, -0.0070207, 0.0026378, 0.3517032, 0.0016402, -0.0001077, 0.0], [-0.9150904, -0.0068633, 0.0030238, 0.4031789, 0.0016402, -0.0001077, 0.0], [-0.9360815, -0.0070207, 0.0026378, 0.3517032, 0.0016402, -0.0001077, 0.0], [-0.9785215, -0.007339, 0.001545, 0.2060085, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9785215, 0.0073391, 0.0015452, 0.2060085, 0.0016402, -0.0001077, 0.0], [0.9360815, 0.0070208, 0.0026379, 0.3517032, 0.0016402, -0.0001077, 0.0], [0.9150905, 0.0068633, 0.003024, 0.4031788, 0.0016402, -0.0001077, 0.0], [0.9360815, 0.0070208, 0.0026379, 0.3517032, 0.0016402, -0.0001077, 0.0], [0.9785215, 0.0073391, 0.0015452, 0.2060085, 0.0016402, -0.0001077, 0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0]],
            "Leg.R": [[-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [0.9785215, -0.007339, -0.001545, 0.2060085, -0.0016402, -0.0001077, -0.0], [0.9360815, -0.0070207, -0.0026378, 0.3517032, -0.0016402, -0.0001077, -0.0], [0.9150904, -0.0068633, -0.0030238, 0.4031789, -0.0016402, -0.0001077, -0.0], [0.9360815, -0.0070207, -0.0026378, 0.3517032, -0.0016402, -0.0001077, -0.0], [0.9785215, -0.007339, -0.001545, 0.2060085, -0.0016402, -0.0001077, -0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9785215, 0.0073391, -0.0015452, 0.2060085, -0.0016402, -0.0001077, -0.0], [-0.9360815, 0.0070208, -0.0026379, 0.3517032, -0.0016402, -0.0001077, -0.0], [-0.9150905, 0.0068633, -0.003024, 0.4031788, -0.0016402, -0.0001077, -0.0], [-0.9360815, 0.0070208, -0.0026379, 0.3517032, -0.0016402, -0.0001077, -0.0], [-0.9785215, 0.0073391, -0.0015452, 0.2060085, -0.0016402, -0.0001077, -0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0]]
          },
          "ZombieChase": {
            "Pelvis": [[0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, 0.0042777, 0.0]],
            "Torso": [[0.1937666, 0.0, 0.0, 0.9810477, 0.0, 0.0012634, 0.0], [0.1935227, 0.0167306, -0.0140294, 0.9808528, 0.0, 0.0012634, 0.0], [0.1929345, 0.0309062, -0.0259117, 0.9803824, 0.0, 0.0012634, 0.0], [0.1923465, 0.0403706, -0.0338407, 0.9799122, 0.0, 0.0012634, 0.0], [0.192103, 0.0436922, -0.0366223, 0.9797174, 0.0, 0.0012634, 0.0], [0.1923465, 0.0403706, -0.0338407, 0.9799122, 0.0, 0.0012634, 0.0], [0.1929345, 0.0309062, -0.0259117, 0.9803824, 0.0, 0.0012634, 0.0], [0.1935227, 0.0167306, -0.0140294, 0.9808528, 0.0, 0.0012634, 0.0], [0.1937666, 0.0, -0.0, 0.9810477, 0.0, 0.0012634, 0.0], [0.1935227, -0.0167306, 0.0140294, 0.9808528, 0.0, 0.0012634, 0.0], [0.1929345, -0.0309062, 0.0259117, 0.9803824, 0.0, 0.0012634, 0.0], [0.1923465, -0.0403706, 0.0338407, 0.9799122, 0.0, 0.0012634, 0.0], [0.192103, -0.0436922, 0.0366223, 0.9797174, 0.0, 0.0012634, 0.0], [0.1923465, -0.0403706, 0.0338407, 0.9799122, 0.0, 0.0012634, 0.0], [0.1929345, -0.0309062, 0.0259117, 0.9803824, 0.0, 0.0012634, 0.0], [0.1935227, -0.0167306, 0.0140294, 0.9808528, 0.0, 0.0012634, 0.0], [0.1937666, -0.0, 0.0, 0.9810477, 0.0, 0.0012634, 0.0]],
            "Head": [[-0.0996345, 0.0, 0.0, 0.9950241, 0.0, 0.0050091, -0.0], [-0.101802, 0.0371281, -0.0058212, 0.9940946, -0.0, 0.0050091, 0.0], [-0.1078396, 0.0686152, -0.0103601, 0.9917436, -0.0, 0.0050091, -0.0], [-0.1165159, 0.0896965, -0.0127776, 0.9890477, 0.0, 0.0050091, -0.0], [-0.126229, 0.0971876, -0.0128874, 0.9871448, -0.0, 0.0050091, -0.0], [-0.1354181, 0.0899246, -0.0110591, 0.9866374, 0.0, 0.0050091, -0.0], [-0.1428283, 0.0689385, -0.0079282, 0.9873119, -0.0, 0.0050091, -0.0], [-0.1475982, 0.0373573, -0.0041005, 0.9883331, 0.0, 0.0050091, 0.0], [-0.1492404, 0.0, -0.0, 0.988801, 0.0, 0.0050091, -0.0], [-0.1475982, -0.0373573, 0.0041005, 0.9883331, -0.0, 0.0050091, 0.0], [-0.1428283, -0.0689385, 0.0079282, 0.9873119, 0.0, 0.0050091, -0.0], [-0.1354181, -0.0899246, 0.0110591, 0.9866374, -0.0, 0.0050091, -0.0], [-0.126229, -0.0971876, 0.0128874, 0.9871448, 0.0, 0.0050091, -0.0], [-0.1165159, -0.0896965, 0.0127776, 0.9890477, -0.0, 0.0050091, -0.0], [-0.1078396, -0.0686152, 0.0103601, 0.9917436, 0.0, 0.0050091, -0.0], [-0.101802, -0.0371281, 0.0058212, 0.9940946, 0.0, 0.0050091, 0.0], [-0.0996345, -0.0, 0.0, 0.9950241, 0.0, 0.0050091, -0.0]],
            "Arm.L": [[0.7099802, 0.3527311, -0.0266416, 0.608933, 0.0023272, 0.0041891, -0.0], [0.7039043, 0.3530024, -0.0295229, 0.6156595, 0.0023272, 0.004189, -0.0], [0.6862548, 0.3535995, -0.0377126, 0.6345074, 0.0023272, 0.004189, 0.0], [0.6589032, 0.3540082, -0.0499155, 0.6618409, 0.0023272, 0.0041891, -0.0], [0.6252505, 0.3537418, -0.0642027, 0.6926808, 0.0023272, 0.004189, -0.0], [0.5901673, 0.3526653, -0.0783432, 0.7219363, 0.0023272, 0.0041891, -0.0], [0.5593646, 0.3511215, -0.0901917, 0.7454464, 0.0023272, 0.004189, -0.0], [0.5382668, 0.349768, -0.0980272, 0.7604746, 0.0023272, 0.0041891, -0.0], [0.5307639, 0.3492317, -0.1007618, 0.7656199, 0.0023272, 0.004189, 0.0], [0.5382668, 0.3497681, -0.0980272, 0.7604746, 0.0023272, 0.004189, -0.0], [0.5593646, 0.3511215, -0.0901918, 0.7454464, 0.0023272, 0.004189, 0.0], [0.5901673, 0.3526655, -0.0783432, 0.7219362, 0.0023272, 0.0041891, -0.0], [0.6252506, 0.3537419, -0.0642027, 0.6926807, 0.0023272, 0.004189, -0.0], [0.6589032, 0.3540081, -0.0499155, 0.661841, 0.0023272, 0.0041891, -0.0], [0.6862548, 0.3535995, -0.0377126, 0.6345074, 0.0023272, 0.004189, -0.0], [0.7039043, 0.3530025, -0.029523, 0.6156595, 0.0023272, 0.004189, -0.0], [0.7099802, 0.3527311, -0.0266416, 0.608933, 0.0023272, 0.0041891, -0.0]],
            "Hand.L": [[-0.0476385, -0.141935, 0.1352744, 0.9794315, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.1419351, 0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352745, 0.9794315, 0.0, 0.0031526, 0.0], [-0.0476385, -0.141935, 0.1352744, 0.9794315, -0.0, 0.0031526, -0.0]],
            "Arm.R": [[0.5307639, -0.3492317, 0.1007618, 0.7656199, -0.0023272, 0.004189, 0.0], [0.5382668, -0.3497681, 0.0980272, 0.7604746, -0.0023272, 0.004189, -0.0], [0.5593646, -0.3511215, 0.0901918, 0.7454464, -0.0023272, 0.004189, 0.0], [0.5901673, -0.3526655, 0.0783432, 0.7219362, -0.0023272, 0.0041891, -0.0], [0.6252506, -0.3537419, 0.0642027, 0.6926807, -0.0023272, 0.004189, -0.0], [0.6589032, -0.3540081, 0.0499155, 0.661841, -0.0023272, 0.0041891, -0.0], [0.6862548, -0.3535995, 0.0377126, 0.6345074, -0.0023272, 0.004189, -0.0], [0.7039043, -0.3530025, 0.029523, 0.6156595, -0.0023272, 0.004189, -0.0], [0.7099802, -0.3527311, 0.0266416, 0.608933, -0.0023272, 0.0041891, -0.0], [0.7039043, -0.3530024, 0.0295229, 0.6156595, -0.0023272, 0.004189, -0.0], [0.6862548, -0.3535995, 0.0377126, 0.6345074, -0.0023272, 0.004189, 0.0], [0.6589032, -0.3540082, 0.0499155, 0.6618409, -0.0023272, 0.0041891, -0.0], [0.6252505, -0.3537418, 0.0642027, 0.6926808, -0.0023272, 0.004189, -0.0], [0.5901673, -0.3526653, 0.0783432, 0.7219363, -0.0023272, 0.0041891, -0.0], [0.5593646, -0.3511215, 0.0901917, 0.7454464, -0.0023272, 0.004189, -0.0], [0.5382668, -0.349768, 0.0980272, 0.7604746, -0.0023272, 0.0041891, -0.0], [0.5307639, -0.3492317, 0.1007618, 0.7656199, -0.0023272, 0.004189, 0.0]],
            "Hand.R": [[-0.0476385, 0.1419351, -0.1352745, 0.9794315, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, -0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, -0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352744, 0.9794315, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, -0.0, 0.0031526, -0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794314, 0.0, 0.0031526, 0.0], [-0.0476385, 0.141935, -0.1352745, 0.9794315, 0.0, 0.0031526, 0.0], [-0.0476385, 0.1419351, -0.1352745, 0.9794315, 0.0, 0.0031526, 0.0]],
            "Rifle_Carry": [[0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, -0.0, -0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, -0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, 0.0, -0.0055411, 0.0], [0.0, 0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, -0.0, -0.0055411, 0.0], [0.0, -0.0, 0.0, 1.0, 0.0, -0.0055411, -0.0], [0.0, 0.0, -0.0, 1.0, 0.0, -0.0055411, 0.0]],
            "Leg.L": [[0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [-0.9929435, -0.0074472, 0.0008876, 0.1183506, 0.0016402, -0.0001077, -0.0], [-0.9760436, -0.0073204, 0.0016308, 0.2174458, 0.0016402, -0.0001077, 0.0], [-0.9592393, -0.0071944, 0.0021187, 0.2824955, 0.0016402, -0.0001077, 0.0], [-0.9523067, -0.0071424, 0.0022878, 0.3050502, 0.0016402, -0.0001077, 0.0], [-0.9592393, -0.0071944, 0.0021187, 0.2824955, 0.0016402, -0.0001077, 0.0], [-0.9760436, -0.0073204, 0.0016308, 0.2174458, 0.0016402, -0.0001077, 0.0], [-0.9929435, -0.0074472, 0.0008876, 0.1183506, 0.0016402, -0.0001077, -0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0], [0.9929435, 0.0074472, 0.0008877, 0.1183507, 0.0016402, -0.0001077, -0.0], [0.9760436, 0.0073205, 0.0016309, 0.2174457, 0.0016402, -0.0001077, 0.0], [0.9592394, 0.0071945, 0.0021188, 0.2824953, 0.0016402, -0.0001077, 0.0], [0.9523067, 0.0071425, 0.002288, 0.3050502, 0.0016402, -0.0001077, 0.0], [0.9592394, 0.0071945, 0.0021188, 0.2824953, 0.0016402, -0.0001077, 0.0], [0.9760436, 0.0073205, 0.0016309, 0.2174457, 0.0016402, -0.0001077, 0.0], [0.9929435, 0.0074472, 0.0008877, 0.1183507, 0.0016402, -0.0001077, -0.0], [0.9999719, 0.0074999, 1e-07, 2e-07, 0.0016402, -0.0001077, 0.0]],
            "Leg.R": [[-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [0.9929435, -0.0074472, -0.0008876, 0.1183506, -0.0016402, -0.0001077, 0.0], [0.9760436, -0.0073204, -0.0016308, 0.2174458, -0.0016402, -0.0001077, -0.0], [0.9592393, -0.0071944, -0.0021187, 0.2824955, -0.0016402, -0.0001077, -0.0], [0.9523067, -0.0071424, -0.0022878, 0.3050502, -0.0016402, -0.0001077, -0.0], [0.9592393, -0.0071944, -0.0021187, 0.2824955, -0.0016402, -0.0001077, -0.0], [0.9760436, -0.0073204, -0.0016308, 0.2174458, -0.0016402, -0.0001077, -0.0], [0.9929435, -0.0074472, -0.0008876, 0.1183506, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0], [-0.9929435, 0.0074472, -0.0008877, 0.1183507, -0.0016402, -0.0001077, 0.0], [-0.9760436, 0.0073205, -0.0016309, 0.2174457, -0.0016402, -0.0001077, -0.0], [-0.9592394, 0.0071945, -0.0021188, 0.2824953, -0.0016402, -0.0001077, -0.0], [-0.9523067, 0.0071425, -0.002288, 0.3050502, -0.0016402, -0.0001077, -0.0], [-0.9592394, 0.0071945, -0.0021188, 0.2824953, -0.0016402, -0.0001077, -0.0], [-0.9760436, 0.0073205, -0.0016309, 0.2174457, -0.0016402, -0.0001077, -0.0], [-0.9929435, 0.0074472, -0.0008877, 0.1183507, -0.0016402, -0.0001077, 0.0], [-0.9999719, 0.0074999, -1e-07, 2e-07, -0.0016402, -0.0001077, 0.0]]
          }
        }
      });
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Stage.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './BrickFX.ts', './Poses.ts', './Campaign.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy, Node, Color, MeshRenderer, instantiate, SkeletalAnimation, Animation, Quat, Vec3, utils, Camera, Layers, DirectionalLight, director, Vec4, Material, resources, Texture2D, Prefab, CombatFX, poses, UNIT_SCALE;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      Node = module.Node;
      Color = module.Color;
      MeshRenderer = module.MeshRenderer;
      instantiate = module.instantiate;
      SkeletalAnimation = module.SkeletalAnimation;
      Animation = module.Animation;
      Quat = module.Quat;
      Vec3 = module.Vec3;
      utils = module.utils;
      Camera = module.Camera;
      Layers = module.Layers;
      DirectionalLight = module.DirectionalLight;
      director = module.director;
      Vec4 = module.Vec4;
      Material = module.Material;
      resources = module.resources;
      Texture2D = module.Texture2D;
      Prefab = module.Prefab;
    }, function (module) {
      CombatFX = module.CombatFX;
    }, function (module) {
      poses = module.poses;
    }, function (module) {
      UNIT_SCALE = module.UNIT_SCALE;
    }],
    execute: function () {
      cclegacy._RF.push({}, "8d328yNjohJ74i5Kl+wYGfj", "Stage", undefined);
      var prisonU = -1260,
        prisonV = -130;
      var northU = 3 * prisonU,
        northV = 3 * prisonV;
      var Stage = exports('Stage', /*#__PURE__*/function () {
        function Stage(parent) {
          var _this = this;
          this.root = new Node('Hex Valley');
          this.fx = new CombatFX(this.root);
          this.dt = 0;
          this.qa = new Quat();
          this.qb = new Quat();
          this.pos = new Vec3();
          this.camera = void 0;
          this.buildingScale = 1;
          this.battleScale = .7;
          this.ready = false;
          this.status = "正在加载 3D 场景";
          this.failed = false;
          this.templates = new Map();
          this.pool = new Map();
          this.used = new Map();
          // Stage inputs retain their original 45-degree map units.
          this.battlePitch = 60;
          this.depth = 45 * Math.sin(this.battlePitch * Math.PI / 180);
          this.elevation = 45 * Math.cos(this.battlePitch * Math.PI / 180);
          this.projection = this.depth / 31.8198;
          // Inner camp axes run along the two diagonal walls. Coordinates in design pixels.
          this.city = void 0;
          this.door = void 0;
          this.stones = void 0;
          this.weapons = void 0;
          this.bindings = void 0;
          this.north = void 0;
          this.stronghold = void 0;
          this.reinforcement = void 0;
          this.newPad = void 0;
          this.outpost = void 0;
          this.scorch = void 0;
          this.logs = void 0;
          this.lastBeat = -1;
          this.storyNode = 0;
          this.vegetation = void 0;
          this.courtyard = void 0;
          this.armory = void 0;
          this.keep = void 0;
          this.worksite = void 0;
          this.lastVolley = [-1, -1, -1];
          this.lastStrike = [-1, -1, -1];
          this.groundMaterials = new Map();
          this.groundQuad = utils.createMesh({
            positions: [-.5, 0, -.5, .5, 0, -.5, .5, 0, .5, -.5, 0, .5],
            uvs: [0, 0, 1, 0, 1, 1, 0, 1],
            indices: [0, 2, 1, 0, 3, 2]
          });
          parent.addChild(this.root);
          this.root.setRotationFromEuler(0, 45, 0);
          var eye = new Node('Field Camera');
          this.root.addChild(eye);
          this.camera = eye.addComponent(Camera);
          this.camera.visibility = Layers.Enum.DEFAULT;
          this.camera.projection = Camera.ProjectionType.ORTHO;
          this.camera.orthoHeight = 640 / 45;
          this.camera.priority = 0;
          this.camera.near = .1;
          this.camera.far = 150;
          this.camera.clearColor = new Color(89, 98, 71, 255);
          eye.setRotationFromEuler(-45, 0, 0);
          var sun = new Node('Afternoon');
          this.root.addChild(sun);
          sun.setRotationFromEuler(-55, -36, 0);
          var light = sun.addComponent(DirectionalLight);
          light.illuminance = 52000;
          light.color = new Color(255, 239, 205);
          var ambient = director.getScene().globals.ambient;
          ambient.skyIllum = 31000;
          ambient.skyColor = new Vec4(.82, .88, 1, 1);
          ambient.groundAlbedo = new Vec4(.63, .55, .47, 1);
          var _loop = function _loop() {
            var id = _arr[_i];
            resources.load('BattleHUD/ground' + id + '/texture', Texture2D, function (err, tex) {
              if (err || !_this.root.isValid) return;
              for (var _i2 = 0, _arr2 = [false, true]; _i2 < _arr2.length; _i2++) {
                var red = _arr2[_i2];
                if (red && isNaN(Number(id))) continue;
                var mat = new Material();
                mat.initialize({
                  effectName: 'builtin-unlit',
                  technique: 1,
                  defines: {
                    USE_TEXTURE: true
                  }
                });
                mat.setProperty('mainTexture', tex);
                if (red) mat.setProperty('mainColor', new Color(174, 50, 31, 255));
                _this.groundMaterials.set(id + (red ? 'Red' : ''), mat);
              }
            });
          };
          for (var _i = 0, _arr = ['Supply', 'Barracks', 'Turret', 'Mystery', '50', '60', '80', '25']; _i < _arr.length; _i++) {
            _loop();
          }
          var keys = ['FieldRifle', 'Arena', 'FogBrick', 'RifleCamp', 'Sand', 'Earth', 'Turret', 'Charge', 'Valley', 'Reinforced', 'Foot', 'Ruins', 'HQ', 'Supply', 'Launcher', 'HeroA', 'Infantry_Story', 'Officer_Story', 'Zombie_Story', 'ZombieMini', 'ZombieBrute', 'Rifleman'];
          var _loop2 = function _loop2() {
            var k = _keys[_i3];
            resources.load('Art/' + k + '/' + k, Prefab, function (err, p) {
              if (err || !p) {
                _this.failed = true;
                _this.status = '资源加载失败 · ' + k + ' · 请刷新重试';
                console.error(k, err);
                return;
              }
              _this.templates.set(k, p);
              if (!_this.failed) _this.status = "正在加载 3D 场景 " + _this.templates.size + " / " + keys.length;
              if (_this.templates.size === keys.length) {
                _this.ready = true;
                console.log('Camp art ready');
              }
            });
          };
          for (var _i3 = 0, _keys = keys; _i3 < _keys.length; _i3++) {
            _loop2();
          }
        }
        var _proto = Stage.prototype;
        _proto.cityMesh = function cityMesh() {
          var city = this.city = new Node('Inner camp');
          this.root.addChild(city);
          var batches = new Map();
          var face = function face(pts, color) {
            if (!batches.has(color)) batches.set(color, {
              positions: [],
              indices: []
            });
            var b = batches.get(color),
              i = b.positions.length / 3;
            for (var _iterator = _createForOfIteratorHelperLoose(pts), _step; !(_step = _iterator()).done;) {
              var _step$value = _step.value,
                u = _step$value[0],
                v = _step$value[1],
                h = _step$value[2];
              b.positions.push((u - v) / 63.63961, h / 45, (u + v) / 63.63961);
            }
            for (var j = 1; j < pts.length - 1; j++) b.indices.push(i, i + j + 1, i + j);
          };
          var finish = function finish(parent) {
            for (var _iterator2 = _createForOfIteratorHelperLoose(batches), _step2; !(_step2 = _iterator2()).done;) {
              var _step2$value = _step2.value,
                key = _step2$value[0],
                data = _step2$value[1];
              var node = new Node('Camp ' + key);
              parent.addChild(node);
              var r = node.addComponent(MeshRenderer);
              r.mesh = utils.createMesh(data);
              var m = new Material();
              m.initialize({
                effectName: 'builtin-unlit'
              });
              m.setProperty('mainColor', new Color().fromHEX(key));
              r.setMaterial(m, 0);
            }
            batches.clear();
          };
          var shade = function shade(hex, k) {
            return '#' + [1, 3, 5].map(function (i) {
              return Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0');
            }).join('');
          };
          var block = function block(x, y, w, d, h, color, z, r, angle) {
            if (z === void 0) {
              z = 0;
            }
            if (r === void 0) {
              r = 0;
            }
            if (angle === void 0) {
              angle = 0;
            }
            var a = w / 2,
              b = d / 2;
            var pts = r ? [[-a + r, -b], [a - r, -b], [a, -b + r], [a, b - r], [a - r, b], [-a + r, b], [-a, b - r], [-a, -b + r]] : [[-a, -b], [a, -b], [a, b], [-a, b]];
            var cs = Math.cos(angle),
              sn = Math.sin(angle);
            var top = pts.map(function (_ref) {
              var u = _ref[0],
                v = _ref[1];
              return [x + u * cs - v * sn, y + u * sn + v * cs, z + h];
            });
            face(top, color);
            if (h <= .1) return;
            for (var i = 0; i < top.length; i++) {
              var p = top[i],
                q = top[(i + 1) % top.length];
              if (q[1] - p[1] <= q[0] - p[0]) continue;
              face([p, [p[0], p[1], z], [q[0], q[1], z], q], shade(color, q[1] > p[1] ? .68 : .81));
            }
          };
          var pine = function pine(u, v, k) {
            block(u + 12 * k, v + 6 * k, 87 * k, 68 * k, 0, '#606e40', -3, 22 * k);
            block(u, v, 17 * k, 17 * k, 40 * k, '#815132', -3);
            var _loop3 = function _loop3() {
              var r = (53 - j * 9) * k,
                h = (18 + j * 35) * k;
              for (var i = 0; i < 8; i++) {
                var point = function point(a, z) {
                  return [u + r * Math.cos(a), v + r * Math.sin(a), z];
                };
                var a = i * Math.PI / 4,
                  b = a + Math.PI / 4;
                face([point(a, h), point(b, h), point(b, h + 10 * k), point(a, h + 10 * k)], '#384f32');
                face([point(a, h + 10 * k), point(b, h + 10 * k), [u, v, h + 77 * k]], ['#799947', '#65873c', '#52713a', '#456239'][i % 4]);
              }
            };
            for (var j = 0; j < 3; j++) {
              _loop3();
            }
          };
          block(-1300, -500, 8200, 5400, 0, '#92a358', -5);
          // Match the field's hexagonal grass patches without adding interactive plots.
          for (var q = -41; q <= 16; q++) {
            var _loop4 = function _loop4() {
              var x = q * 96,
                z = (r + (q & 1) * .5) * 64 * Math.sqrt(3);
              var u = (x + z) * Math.SQRT1_2,
                v = (z - x) * Math.SQRT1_2;
              if (u < -5200 || u > 2450 || v > 1100 || v < -2300) return 1; // continue
              face(Array.from({
                length: 6
              }, function (_, j) {
                var a = j * Math.PI / 3 + Math.PI / 4;
                return [u + 64 * Math.cos(a), v + 64 * Math.sin(a), -4.8];
              }), ['#96a959', '#8ea154', '#9bad5e', '#91a456'][(q * 7 + r * 3 + 440) % 4]);
            };
            for (var r = -39; r <= 10; r++) {
              if (_loop4()) continue;
            }
          }
          finish(city);
          this.vegetation = new Node('Outer vegetation');
          city.addChild(this.vegetation);
          for (var i = 0; i < 130; i++) {
            var u = i * 397 % 1789 - 890,
              v = i * 647 % 3200 - 2060;
            if (u < -390 && Math.abs(v + 130 + (u + 1030) * .264) < 182) continue;
            if (Math.abs(u) < 160 || Math.abs(u) < 410 && Math.abs(v) < 440) continue;
            if (i % 5 === 1) {
              block(u, v, 36, 28, 15, '#918f80', -4, 9);
              block(u + 23, v + 10, 15, 17, 9, '#b0a791', -4, 5);
            } else if (i % 4 !== 0) {
              block(u, v, 10, 17, 9, '#718f41', -4, 3);
              block(u + 12, v + 5, 9, 12, 6, '#b4bc60', -4, 3);
            }
            if (i % 4 === 0) pine(u, v, .62 + i % 7 * .074);
          }
          for (var _i4 = 0, _arr3 = [[-462, -505, 1], [-522, -65, .74], [-412, -480, .9], [-365, -533, 1.15], [498, 214, .93], [475, 328, .67], [567, 332, 1.15], [158, -615, .9], [-186, -936, 1.1], [195, -1060, .77], [-205, -1380, .87]]; _i4 < _arr3.length; _i4++) {
            var _arr3$_i = _arr3[_i4],
              x = _arr3$_i[0],
              y = _arr3$_i[1],
              k = _arr3$_i[2];
            pine(x, y, k);
          }
          finish(this.vegetation);
          // Dirt road approach, two wheel tracks and a sand courtyard.
          block(0, -1180, 208, 1780, 0, '#b88955', -2);
          for (var _i5 = 0, _arr4 = [-1, 1]; _i5 < _arr4.length; _i5++) {
            var side = _arr4[_i5];
            block(43 * side, -1200, 13, 1760, 0, '#a87847', -1.5);
            for (var j = 0; j < 20; j++) block(side * 83, -417 - j * 69, 8, 31, 0, '#d3ae72', -1);
          }
          // The north side of the regular hexagon shares the existing gate line.
          var radius = 349 / Math.cos(Math.PI / 6);
          var ring = function ring(x, y, r, h, rotation) {
            if (rotation === void 0) {
              rotation = 0;
            }
            return Array.from({
              length: 6
            }, function (_, i) {
              var angle = (i - 2) * Math.PI / 3 + rotation;
              return [x + r * Math.cos(angle), y + r * Math.sin(angle), h];
            });
          };
          finish(city);
          this.courtyard = new Node('Expandable courtyard');
          city.addChild(this.courtyard);
          face(ring(0, 0, radius + 22, -1), '#ac8555');
          face(ring(0, 0, radius + 6, 0), '#d7b67e');
          block(0, 0, 125, 696, 0, '#e3c28a', .25);
          for (var _i6 = 0; _i6 < 17; _i6++) block(0, -317 + _i6 * 39, 6, 19, 0, '#f9ead1', .55);
          var wall = '#99a278',
            post = '#6d8266',
            light = '#ffdd72';
          var pillar = function pillar(x, y) {
            block(x, y, 39, 39, 43, post, 0, 5);
            block(x, y, 32, 32, 5, wall, 43, 4);
            block(x, y, 14, 14, 5, light, 48);
          };
          var corners = ring(0, 0, radius, 0);
          var _loop5 = function _loop5() {
            var _corners$_i2 = corners[_i7],
              x = _corners$_i2[0],
              y = _corners$_i2[1],
              _corners2 = corners[(_i7 + 1) % 6],
              u = _corners2[0],
              v = _corners2[1];
            pillar(x, y);
            var angle = Math.atan2(v - y, u - x);
            var section = function section(start, end, count) {
              var span = (end - start) / count;
              for (var _j10 = 0; _j10 < count; _j10++) {
                var t = (start + (_j10 + .5) * span) / radius;
                block(x + (u - x) * t, y + (v - y) * t, span - 1, 25, 24, _j10 % 2 ? wall : '#a6ac81', 0, 4, angle);
              }
            };
            if (_i7 === 0) {
              pillar(-91, -349);
              pillar(91, -349);
              section(16, radius / 2 - 107, 2);
              section(radius / 2 + 107, radius - 16, 2);
            } else section(16, radius - 16, 10);
          };
          for (var _i7 = 0; _i7 < 6; _i7++) {
            _loop5();
          }
          finish(this.courtyard);
          // Raised white foundations with a narrow stone bevel around each building.
          var pad = function pad(x, y, r, h) {
            // Both imported buildings have vertices on the local v axis, 30 degrees off the wall grid.
            var baseRing = function baseRing(radius, height) {
              return ring(x, y, radius, height, Math.PI / 6);
            };
            var bottom = baseRing(r, 0),
              top = baseRing(r, h);
            for (var _i8 = 0; _i8 < 6; _i8++) {
              var _j = (_i8 + 1) % 6;
              face([top[_i8], bottom[_i8], bottom[_j], top[_j]], '#b9ae93');
            }
            face(top, '#e4dbc6');
            face(baseRing(r - 2, h + .36), '#fffdf3');
          };
          pad(-175, -154, 88, .18 * 45 - .36);
          pad(177, -28, 77, .19 * 45 - .36);
          block(-175, 18, 86, 86, 0, '#96baa3', .7, 15);
          block(-175, 18, 57, 19, 0, '#ffffff', 1);
          block(-175, 18, 19, 57, 0, '#ffffff', 1.1);
          block(152, 240, 122, 113, 0, '#ffeb96', .45, 9);
          block(152, 240, 106, 97, 0, '#d7b67e', .8, 5);
          for (var _i9 = 0, _arr5 = [129, 211]; _i9 < _arr5.length; _i9++) {
            var _x = _arr5[_i9];
            block(_x, 145, 12, 18, 26, post);
          }
          block(170, 145, 114, 28, 8, '#fffdf0', 26, 4);
          finish(city);
          var door = this.door = new Node('Sliding gate');
          city.addChild(door);
          block(0, -349, 147, 15, 40, post);
          for (var _j2 = -3; _j2 <= 3; _j2++) block(_j2 * 20, -340, 15, 4, 27, '#8c9e76', 6);
          for (var _i10 = -3; _i10 <= 3; _i10++) block(_i10 * 20, -349, 16, 19, 5, _i10 % 2 ? light : wall, 40);
          finish(door);
          // Separate batches let the story reveal the new pad and raise the masonry.
          var layer = function layer(name) {
            var node = new Node(name);
            city.addChild(node);
            node.active = false;
            return node;
          };
          // Level-two additions share the same pads and local axes as the imported buildings.
          this.armory = layer('Rifle barracks II');
          this.keep = layer('Headquarters II');
          for (var _i11 = 0, _arr6 = [false, true]; _i11 < _arr6.length; _i11++) {
            var hq = _arr6[_i11];
            var _x2 = hq ? 177 : -175,
              _y = hq ? -28 : -154;
            var green = hq ? '#32584e' : '#416544',
              trim = '#f6c653';
            var height = hq ? 103 : 93;
            for (var _j3 = 0; _j3 < 6; _j3++) {
              var a = _j3 * Math.PI / 3 + Math.PI / 6;
              var _u = _x2 + 67 * Math.cos(a),
                _v = _y + 67 * Math.sin(a);
              block(_u, _v, 18, 18, hq ? 48 : 33, green, 9, 3);
              block(_u, _v, 19, 19, 6, trim, hq ? 57 : 42, 3);
            }
            for (var _iterator3 = _createForOfIteratorHelperLoose([[52, height - 30, green], [56, height - 8, '#1e4039'], [50, height, trim], [44, height + 5, green]]), _step3; !(_step3 = _iterator3()).done;) {
              var _step3$value = _step3.value,
                _r = _step3$value[0],
                z = _step3$value[1],
                col = _step3$value[2];
              var lo = ring(_x2, _y, _r, z, Math.PI / 6),
                hi = ring(_x2, _y, _r, z + (_r === 52 ? 23 : 8), Math.PI / 6);
              for (var _j4 = 0; _j4 < 6; _j4++) face([hi[_j4], lo[_j4], lo[(_j4 + 1) % 6], hi[(_j4 + 1) % 6]], _j4 % 2 ? col : shade(col, .79));
              face(hi, col);
            }
            for (var _i12 = 0, _arr7 = [-1, 1]; _i12 < _arr7.length; _i12++) {
              var d = _arr7[_i12];
              block(_x2 + d * 16, _y + 42, 20, 5, 9, '#a8e8dc', height - 22);
              block(_x2 + 42, _y + d * 16, 5, 20, 9, '#a8e8dc', height - 22);
            }
            if (hq) {
              block(_x2, _y, 48, 48, 25, '#d1d9b3', height + 12, 6);
              block(_x2, _y, 56, 56, 9, green, height + 37, 6);
              block(_x2, _y, 8, 8, 61, '#495457', height + 46);
              block(_x2 + 24, _y, 50, 5, 32, '#148e7a', height + 75);
              block(_x2 + 23, _y + 3, 20, 3, 8, trim, height + 87);
              block(_x2 + 23, _y + 3, 8, 3, 20, trim, height + 81);
            } else {
              for (var _i13 = 0, _arr8 = [-1, 1]; _i13 < _arr8.length; _i13++) {
                var _d = _arr8[_i13];
                block(_x2, _y, 63, 9, 5, '#f7ebc4', height + 14, 1, _d * .79);
                block(_x2 + _d * 31, _y - 9, 6, 6, 51, '#34433d', height + 11);
                block(_x2 + _d * 31, _y - 9, 9, 9, 7, trim, height + 62);
              }
            }
            finish(hq ? this.keep : this.armory);
          }
          this.worksite = layer('Construction barriers');
          for (var _j5 = 0; _j5 < 6; _j5++) {
            var _a = _j5 * Math.PI / 3;
            for (var _i14 = -3; _i14 <= 3; _i14++) {
              block(78 * Math.cos(_a) - 12 * _i14 * Math.sin(_a), 78 * Math.sin(_a) + 12 * _i14 * Math.cos(_a), 12, 12, 27, _i14 % 2 ? '#ffcc36' : '#303a38', 6, 1, _a);
            }
            block(90 * Math.cos(_a + .524), 90 * Math.sin(_a + .524), 10, 10, 68, '#694b2d', 6, 2);
          }
          finish(this.worksite);
          this.reinforcement = layer('Studded wall');
          for (var _i15 = 0; _i15 < 6; _i15++) {
            var _corners$_i = corners[_i15],
              _x3 = _corners$_i[0],
              _y2 = _corners$_i[1],
              _corners = corners[(_i15 + 1) % 6],
              _u2 = _corners[0],
              _v2 = _corners[1],
              _a2 = Math.atan2(_v2 - _y2, _u2 - _x3);
            for (var _j6 = 0; _j6 < 10; _j6++) {
              if (_i15 === 0 && _j6 >= 3 && _j6 <= 6) continue;
              var f = (_j6 + .5) / 10,
                cx = _x3 + (_u2 - _x3) * f,
                cy = _y2 + (_v2 - _y2) * f;
              block(cx, cy, 39, 33, 23, _j6 % 2 ? '#55745e' : '#66846a', 23, 3, _a2);
              for (var _i16 = 0, _arr9 = [-9, 9]; _i16 < _arr9.length; _i16++) {
                var _d2 = _arr9[_i16];
                block(cx + _d2 * Math.cos(_a2), cy + _d2 * Math.sin(_a2), 13, 13, 6, '#a0b573', 46, 4, _a2);
              }
            }
            block(_x3, _y2, 47, 47, 18, '#405e50', 42, 5);
            for (var _i17 = 0, _arr10 = [-10, 10]; _i17 < _arr10.length; _i17++) {
              var dx = _arr10[_i17];
              for (var _i18 = 0, _arr11 = [-10, 10]; _i18 < _arr11.length; _i18++) {
                var dy = _arr11[_i18];
                block(_x3 + dx, _y2 + dy, 14, 14, 7, '#e6be59', 60, 4);
              }
            }
          }
          finish(this.reinforcement);
          this.newPad = layer('Second rifle camp');
          pad(-175, 18, 84, .18 * 45 - .36);
          finish(this.newPad);
          // The chase road enters from +v, both northern roads from +u.
          var enemyCamp = function enemyCamp(cx, cy, r, south, sand) {
            var rotation = south ? 0 : -Math.PI / 6;
            var vertices = ring(cx, cy, r, 6, rotation);
            face(ring(cx, cy, r + 17, 1, rotation), '#924936');
            face(vertices, sand);
            var _loop6 = function _loop6() {
              var _vertices$_i = vertices[_i19],
                x = _vertices$_i[0],
                y = _vertices$_i[1],
                _vertices = vertices[(_i19 + 1) % 6],
                u = _vertices[0],
                v = _vertices[1];
              var angle = Math.atan2(v - y, u - x);
              var place = function place(d, w, depth, h, color, z) {
                block(x + (u - x) * d / r, y + (v - y) * d / r, w, depth, h, color, z, 3, angle);
              };
              place(0, 29, 29, 43, '#73362e', 6);
              place(0, 23, 23, 7, '#d66b48', 49);
              var section = function section(lo, hi) {
                var count = Math.max(1, Math.round((hi - lo) / 36)),
                  step = (hi - lo) / count;
                for (var _j7 = 0; _j7 < count; _j7++) {
                  var _d3 = lo + (_j7 + .5) * step;
                  place(_d3, step - 1, 23, 37, '#933e31', 6);
                  place(_d3, Math.min(18, step * .64), 15, 6, '#da7851', 43);
                }
              };
              if (_i19 !== (south ? 3 : 2)) {
                section(14, r - 14);
                return 1; // continue
              }

              var half = south ? 47 : 69;
              section(14, r / 2 - half - 15);
              section(r / 2 + half + 15, r - 14);
              for (var _i20 = 0, _arr12 = [-1, 1]; _i20 < _arr12.length; _i20++) {
                var sign = _arr12[_i20];
                var _d4 = r / 2 + sign * half;
                place(_d4, 32, 33, 59, '#5b3231', 6);
                place(_d4, 25, 25, 10, '#ff8842', 65);
              }
            };
            for (var _i19 = 0; _i19 < 6; _i19++) {
              if (_loop6()) continue;
            }
          };
          this.outpost = layer('Enemy outpost');
          enemyCamp(0, -1340, 158, true, '#c59065');
          block(-95, -1360, 6, 6, 154, '#5d4036', 6);
          block(-61, -1360, 70, 3, 48, '#c33427', 106);
          finish(this.outpost);
          this.scorch = layer('Burnt ground');
          face(ring(0, -1340, 175, 1), '#634b39');
          for (var _i21 = 0; _i21 < 24; _i21++) {
            var _a3 = _i21 * 2.4,
              _r2 = 85 + _i21 % 6 * 14;
            block(_r2 * Math.cos(_a3), -1340 + _r2 * Math.sin(_a3), 19 + _i21 % 4 * 5, 18, 10 + _i21 % 5 * 4, _i21 % 2 ? '#54463b' : '#865545', 1, 3, _a3);
          }
          finish(this.scorch);
          this.logs = layer('Salvaged timber');
          for (var _i22 = 0, _arr13 = [[-7, 0], [7, 0], [0, 13]]; _i22 < _arr13.length; _i22++) {
            var _arr13$_i = _arr13[_i22],
              _v3 = _arr13$_i[0],
              h = _arr13$_i[1];
            block(0, _v3, 68, 14, 14, '#995126', h, 2);
            for (var _i23 = 0, _arr14 = [-1, 1]; _i23 < _arr14.length; _i23++) {
              var _d5 = _arr14[_i23];
              block(_d5 * 34, _v3, 3, 13, 13, '#ffc879', h + .4, 2);
            }
          }
          for (var _i24 = 0, _arr15 = [-18, 18]; _i24 < _arr15.length; _i24++) {
            var _d6 = _arr15[_i24];
            block(_d6, 0, 4, 26, 28, '#654329');
          }
          finish(this.logs);
          this.stones = layer('Salvaged stone');
          for (var _i25 = 0, _arr16 = [[-12, 0, 0], [12, 0, 0], [0, 0, 16]]; _i25 < _arr16.length; _i25++) {
            var _arr16$_i = _arr16[_i25],
              _x4 = _arr16$_i[0],
              _y3 = _arr16$_i[1],
              _h = _arr16$_i[2];
            block(_x4, _y3, 24, 28, 17, '#646978', _h, 5);
            block(_x4, _y3, 21, 25, 5, '#bdc4ca', _h + 14, 5);
          }
          finish(this.stones);
          this.weapons = layer('Recovered rifles');
          for (var _i26 = 0, _arr17 = [-7, 7]; _i26 < _arr17.length; _i26++) {
            var _y4 = _arr17[_i26];
            block(-25, _y4, 24, 10, 13, '#97522a', 0, 2);
            block(0, _y4, 32, 9, 12, '#343e48', 4, 2);
            block(26, _y4, 27, 6, 6, '#1e2930', 9);
            block(6, _y4, 10, 9, 12, '#242a2d', -5);
            block(-4, _y4, 14, 6, 5, '#637381', 17);
          }
          finish(this.weapons);
          this.stronghold = layer('Northwest stockade');
          // Outpost lies on the negative u axis, up and left of the friendly camp.
          enemyCamp(prisonU, prisonV, 222, false, '#bd8958');
          block(-1380, -252, 7, 7, 180, '#573833', 6);
          block(-1334, -252, 91, 4, 53, '#bf3429', 133);
          block(-1338, -248, 27, 3, 20, '#ffda9d', 152);
          for (var _i27 = 0; _i27 < 12; _i27++) {
            var _u3 = -1030 + _i27 * 53,
              _v4 = -130 - _i27 * 14;
            block(_u3, _v4, 66, 162, 0, _i27 % 2 ? '#b18b53' : '#b99059', -2 + _i27 * .025, 17);
            block(_u3, _v4, 25, 6, 0, '#e7c287', -1);
          }
          for (var _i28 = 0, _arr18 = [[-1530, -374], [-1480, 160], [-1330, 216], [-1065, 216], [-925, 53], [-920, -480], [-742, 15], [-650, -536]]; _i28 < _arr18.length; _i28++) {
            var _arr18$_i = _arr18[_i28],
              _a4 = _arr18$_i[0],
              b = _arr18$_i[1];
            pine(_a4, b, .85);
          }
          finish(this.stronghold);
          this.bindings = layer('Captive bindings');
          // Temporary captive rig. The ropes and post are independent of the actor.
          block(-1250, 12, 21, 23, 106, '#694131', 6, 3);
          for (var _i29 = 0, _arr19 = [31, 41, 51]; _i29 < _arr19.length; _i29++) {
            var _h2 = _arr19[_i29];
            block(-1230, 12, 41, 45, 6, '#e8ac56', _h2, 6);
          }
          block(-1208, 12, 9, 11, 11, '#a8672c', 36);
          finish(this.bindings);
          this.north = layer('Northern watch');
          var roadAngle = Math.atan2(prisonV, prisonU);
          var roadLength = Math.hypot(northU - prisonU, northV - prisonV) - 380;
          block(2 * prisonU, 2 * prisonV, roadLength, 145, 0, '#b68b55', -2, 0, roadAngle);
          for (var _j8 = 0; _j8 < 36; _j8++) {
            var _d7 = (_j8 - 17.5) * roadLength / 36;
            block(2 * prisonU + _d7 * Math.cos(roadAngle), 2 * prisonV + _d7 * Math.sin(roadAngle), 27, 6, 0, '#e5bf7d', -1, 0, roadAngle);
          }
          enemyCamp(northU, northV, 225, false, '#a87a4b');
          for (var _i30 = 0, _arr20 = [-1, 1]; _i30 < _arr20.length; _i30++) {
            var _d8 = _arr20[_i30];
            for (var _j9 = 0; _j9 < 4; _j9++) pine(northU - 220 + _j9 * 165, northV + _d8 * (260 + 30 * Math.sin(_j9)), .92);
          }
          finish(this.north);
        };
        _proto.aftermath = function aftermath(c, dt, sound) {
          if (!this.city) this.cityMesh();
          this.resizeCamp(1, 1);
          this.armory.active = this.keep.active = this.worksite.active = false;
          this.city.active = true;
          this.dt = dt;
          this.used.clear();
          var n = c.n,
            t = c.time;
          var clamp = function clamp(v) {
            return Math.max(0, Math.min(1, v));
          };
          var smooth = function smooth(v) {
            var a = clamp(v);
            return a * a * (3 - 2 * a);
          };
          var point = function point(u, v) {
            return [(u - v) * Math.SQRT1_2, (u + v) * .5];
          };
          var first = this.storyNode !== n;
          if (first) {
            this.lastBeat = -1;
            this.storyNode = n;
          }
          var chase = n === 9 ? clamp((t - .5) / 5.2) : 1;
          var blast = n === 9 ? t - 6.05 : 10;
          var progress = n < 11 ? 0 : n === 11 ? t : 8;
          var take = clamp(progress / 1.25),
            back = clamp((progress - 1.9) / 5.1);
          var carrier = -1050 - 158 * take + 1220 * back;
          var center = n === 9 ? -1090 * smooth(t / 6) - 215 * smooth(t / 1.2) * (1 - smooth((t - 1.4) / 2.8)) : n === 10 ? -1090 : n === 11 ? carrier - 40 * (1 - smooth(t / .45)) - 12 * smooth((t - 7) / .85) : 0;
          var focus = n === 11 ? smooth(t / .6) * (1 - smooth((t - 7) / .85)) : 0;
          var raid = n === 15 ? t : n === 16 ? 11.5 + t : 0;
          var pan = smooth((raid - 1.25) / 1.85) * (1 - smooth((raid - 6.45) / 3.7));
          var scale = 1.21 - .17 * pan - .21 * (n === 9 ? smooth(t / 2) : n === 10 ? 1 : n === 11 ? 1 - smooth((t - 7) / .85) : 0) - .32 * focus;
          var k = Math.sin(38 * Math.PI / 180);
          var _point = point(-1145 * pan, center - 130 * pan),
            cx = _point[0],
            cy = _point[1];
          var shake = blast >= 0 ? Math.exp(-4 * blast) * 12 : 0;
          this.camera.orthoHeight = 640 / 45 * scale;
          this.camera.node.setRotationFromEuler(-38, 0, 0);
          this.camera.node.setPosition((cx + shake * Math.sin(t * 79)) / 45, 42.426 * k, cy / 31.8198 + 42.426 * Math.cos(38 * Math.PI / 180));
          var screen = function screen(u, v) {
            var _point2 = point(u, v),
              x = _point2[0],
              y = _point2[1];
            return [360 + (x - cx - shake * Math.sin(t * 79)) / scale, 640 + (y - cy) * 1.41421356 * k / scale];
          };
          this.door.setPosition(0, -1.1 * (n === 9 ? smooth(t / .45) : 1 - smooth((progress - 6.4) / .5)), 0);
          this.put.apply(this, ['HQ'].concat(point(177, -28), [1.32, 45, .19]));
          this.put.apply(this, ['RifleCamp'].concat(point(-175, -154), [1.31, 45, .18]));
          this.reinforcement.active = c.built >= 3;
          this.reinforcement.setPosition(0, n === 13 ? (smooth(t / .85) - 1) * 1.6 : 0, 0);
          this.newPad.active = c.built >= 4;
          if (c.built >= 4) {
            var p = n === 15 ? smooth(t / .9) : 1;
            this.put.apply(this, ['RifleCamp'].concat(point(-175, 18), [1.24, 45, .18 - 2.9 * (1 - p)]));
          }
          if (first && (n === 13 || n === 15)) c.tone(610);
          if (first && n === 16) c.tone(225);
          this.outpost.active = blast < .13;
          this.scorch.active = !this.outpost.active;
          if (this.outpost.active) {
            this.put.apply(this, ['HQ'].concat(point(0, -1340), [1.94, 45, .15]));
            this.put.apply(this, ['Turret'].concat(point(90, -1285), [.72, -45, .15]));
          } else this.put.apply(this, ['Ruins'].concat(point(0, -1340), [1.6, 45, .08]));
          this.north.active = false;
          this.bindings.active = n >= 15;
          this.bindings.setPosition(0, 0, 0);
          this.stronghold.active = n >= 15;
          if (n >= 15) {
            this.put.apply(this, ['HQ'].concat(point(-1330, -133), [1.73, -45, .17]));
            this.put.apply(this, ['Turret'].concat(point(-1197, -246), [.84, 50, .17]));
            this.put.apply(this, ['HeroA'].concat(point(-1230, 12), [1.04 * UNIT_SCALE, 42, .17, 'Captive']));
            for (var j = 0; j < 12; j++) {
              var col = j % 3,
                row = Math.floor(j / 3);
              var gather = smooth((raid - 2.45 - .095 * j) / 1.55);
              var march = clamp((raid - 5.47 - row * .13) / 5.25);
              var u = -1148 + (-936 - row * 54 + 1148) * gather + 492 * march;
              var v = -130 + (col - 1) * (30 + 23 * gather) - 168 * march + Math.sin(j * 8) * 4;
              var walking = gather > 0 && gather < 1 || march > 0 && march < 1;
              this.actor.apply(this, point(u, v).concat([1, walking, false, c, march > 0 ? 62 : 45]));
            }
          }
          this.stones.active = this.weapons.active = false;
          this.logs.active = n === 10 || n === 11 || n === 12;
          var lift = smooth((progress - 1.32) / .46) - smooth((progress - 7) / .42);
          var _point3 = point(0, progress < 1.32 ? -1185 : carrier + 23),
            lx = _point3[0],
            ly = _point3[1];
          this.logs.setPosition(lx / 45, .04 + .49 * lift, ly / 31.8198);
          var flashes = [];
          // Five aimed shots, followed by covering fire at the outpost.
          var shots = [1.05, 1.94, 2.83, 3.72, 4.61, 5.12, 5.48, 5.84];
          var beat = shots.filter(function (at) {
            return at <= t;
          }).length - 1;
          var shooter = [1, 0, 2, 3, 4, 0, 2, 5][beat];
          var firing = n === 9 && beat >= 0 && t - shots[beat] < .2 && blast < 0;
          var fleeing = function fleeing(i, time) {
            return point([-57, 0, 57, -35, 32][i], -430 - i * 29 - time * 128);
          };
          if (n === 9) {
            if (t < shots[0]) this.lastBeat = -1;
            // Release the last pool slot first so surviving runners keep their poses.
            for (var i = 4; i >= 0; i--) {
              var age = t - shots[i];
              if (age < 0) this.actor.apply(this, fleeing(i, t).concat([1, true, false, c, 135]));else if (age < 1.52) {
                var _fleeing = fleeing(i, shots[i] + .18 * (1 - Math.exp(-age * 6))),
                  x = _fleeing[0],
                  y = _fleeing[1];
                var size = 1 - smooth((age - 1.17) / .35);
                this.put('Zombie_Story', x, y, 1.04 * UNIT_SCALE * size, 135, .02, 'FallApart', age * 30);
              }
            }
          }
          var officer = [0, 0];
          for (var _i31 = 0; _i31 < 6; _i31++) {
            var leader = _i31 === 5,
              runner = _i31 === 0;
            var lane = [0, -53, 53, -45, 45, 0][_i31] + [0, 0, 0, -22, 25, 66][_i31] * smooth((progress - 3.35) / 1.2);
            var start = [-266, -207, -207, -118, -118, -40][_i31];
            var end = [-1050, -1010, -1010, -932, -932, -859][_i31];
            var home = [12, -256, -256, -151, -151, 4][_i31];
            var retreat = clamp(progress / 4.55);
            var _v5 = runner && n >= 11 ? carrier : start + (end - start) * chase + (home - end) * retreat;
            var move = n === 9 && chase > 0 && chase < 1 || n === 11 && (runner ? t < 1.25 || t >= 1.9 && t < 7 : t < 4.55);
            var heading = n >= 15 && raid > 7 && _i31 === 1 ? -132 : runner && n >= 11 && progress > 1.3 || !runner && n === 11 && t < 4.55 ? -45 : 135;
            var _point4 = point(lane, _v5),
              _x5 = _point4[0],
              _y5 = _point4[1];
            if (leader) officer = screen(lane, _v5);
            if (runner && n >= 11) {
              this.put('Foot', _x5, _y5, 1.05 * UNIT_SCALE);
              this.put('Infantry_Story', _x5, _y5, 1.04 * UNIT_SCALE, heading, .02, lift > .05 ? 'Carry' : move ? 'PanicRun' : 'Idle');
            } else this.actor(_x5, _y5, leader ? 2 : 0, move && !(firing && shooter === _i31), true, c, heading, firing && shooter === _i31);
            if (firing && beat !== this.lastBeat && _i31 === shooter) {
              var _ref2 = beat < 5 ? fleeing(beat, shots[beat]) : point(0, -1340),
                tx = _ref2[0],
                ty = _ref2[1];
              this.fx.emit(_x5, _y5, tx, ty);
              this.fx.emit(tx, ty);
              sound == null || sound(leader ? 'officer' : 'rifle');
              this.lastBeat = beat;
            }
          }
          if (n === 9 && blast >= 0 && this.lastBeat !== 999) {
            this.lastBeat = 999;
            sound == null || sound('blast');
            for (var _i32 = 0; _i32 < 7; _i32++) {
              var _this$fx;
              (_this$fx = this.fx).emit.apply(_this$fx, point(Math.sin(_i32 * 2.4) * 91, -1340 + Math.cos(_i32 * 2.4) * 73).concat([undefined, undefined, 2]));
            }
          }
          if (n === 9 && blast >= 0) for (var _i33 = 0; _i33 < 8; _i33++) {
            var _age = (blast - _i33 * .074) / .94;
            if (_age >= 0 && _age < 1) {
              var _screen = screen(Math.sin(_i33 * 2.4) * 76, -1340 + Math.cos(_i33 * 2.4) * 65),
                _x6 = _screen[0],
                _y6 = _screen[1];
              flashes.push([_x6, _y6 - 34 - _age * 52, _age, 1.85 - _i33 * .09]);
            }
          }
          this.end();
          return {
            hero: screen(-1230, 12),
            sentry: screen(-53, -256),
            officer: officer,
            flashes: flashes,
            wall: screen(0, 349),
            site: screen(-175, 18),
            gate: screen(0, -349)
          };
        };
        _proto.resizeCamp = function resizeCamp(r, h) {
          this.vegetation.setScale(r, 1, r);
          for (var _i34 = 0, _arr21 = [this.courtyard, this.reinforcement, this.door]; _i34 < _arr21.length; _i34++) {
            var layer = _arr21[_i34];
            layer.setScale(r, h, r);
          }
        };
        _proto.rifleReveal = function rifleReveal(a, dt) {
          if (this.city) this.city.active = false;
          this.used.clear();
          this.dt = dt;
          var ease = function ease(x) {
            x = Math.min(1, Math.max(0, x));
            return x * x * (3 - 2 * x);
          };
          this.camera.clearColor = new Color(159, 225, 145, 255);
          this.camera.orthoHeight = 640 / 45;
          this.camera.node.setRotationFromEuler(-5, 0, 0);
          this.camera.node.setPosition(0, 40 * Math.tan(5 * Math.PI / 180), 40);
          if (a > .54) {
            var grow = ease((a - .54) / .55),
              jump = ease((a - .94) / .54) - ease((a - 1.65) / .8);
            var size = .1 + 3.18 * grow + .98 * jump;
            var yaw = -80 + 180 * ease((a - .66) / .5) + 360 * ease((a - 1.13) / .82) - 490 * ease((a - 1.94) / .72);
            var y = -1.45 + .18 * grow + .05 * jump + .045 * Math.sin(a * 5);
            this.put('Rifleman', 0, 0, size, yaw, y, 'Aim');
          }
          this.end();
        };
        _proto.home = function home(c, dt) {
          this.camera.clearColor = new Color(89, 98, 71, 255);
          if (!this.city) this.cityMesh();
          this.city.active = true;
          this.used.clear();
          this.dt = dt;
          for (var _i35 = 0, _arr22 = [this.logs, this.stones, this.weapons, this.bindings, this.outpost, this.scorch, this.north, this.stronghold]; _i35 < _arr22.length; _i35++) {
            var node = _arr22[_i35];
            node.active = false;
          }
          this.newPad.active = this.reinforcement.active = true;
          this.reinforcement.setPosition(0, 0, 0);
          this.door.setPosition(0, 0, 0);
          this.keep.active = c.castleLevel === 2;
          this.armory.active = c.barracksLevel === 2;
          this.worksite.active = c.panel === 'building';
          var hq = c.buildingTarget === 'castle';
          var point = function point(u, v) {
            return [(u - v) * Math.SQRT1_2, (u + v) * .5];
          };
          var castle = point(177, -28),
            camp = point(-175, -154);
          var target = hq ? castle : camp;
          this.worksite.setPosition(target[0] / 45, 0, target[1] / 31.8198);
          var smooth = function smooth(t) {
            t = Math.max(0, Math.min(1, t));
            return t * t * (3 - 2 * t);
          };
          var age = c.panel === 'gift' ? 0 : c.panel === 'celebrate' ? c.time - c.finishedAt : 20;
          var reveal = smooth((age - 1.95) / .38),
            box = age < 1.95;
          var expand = c.castleLevel === 2 ? smooth((age - 4.6) / 1.38) : 0;
          var radius = 1 + (1.16 * Math.SQRT2 - 1) * expand;
          this.resizeCamp(radius, 1 - .98 * (smooth((age - 3.35) / 1.08) - smooth((age - 4.95) / 1.23)) * (hq ? 1 : 0));
          this.keep.active = c.castleLevel === 2 && !box;
          this.armory.active = c.barracksLevel === 2 && (hq || !box);
          var rise = reveal * (1 + .16 * Math.sin(Math.PI * reveal));
          this.keep.setScale(1, Math.max(.01, rise), 1);
          this.armory.setScale(1, hq ? 1 : Math.max(.01, rise), 1);
          var zoomOut = hq ? smooth((age - 2.3) / 1.02) - smooth((age - 9) / 1.32) : 0;
          var f = c.panel === 'celebrate' ? c.focus * (1 - smooth((age - 2.26) / .84)) : c.focus;
          var anchor = f > 0 ? castle : camp;
          var ox = anchor[0] * Math.abs(f),
            oy = (anchor[1] - 36) * Math.abs(f);
          var scale = 1.07 + .28 * Math.pow(Math.max(0, 1 - c.time / 1.1), 2) - .24 * Math.abs(f) + .30 * expand + 1.03 * zoomOut,
            k = Math.sin(38 * Math.PI / 180);
          this.camera.orthoHeight = 640 / 45 * scale;
          this.camera.node.setRotationFromEuler(-38, 0, 0);
          this.camera.node.setPosition(ox / 45, 42.426 * k, oy / 31.8198 + 42.426 * Math.cos(38 * Math.PI / 180));
          if (!hq || !box) this.put.apply(this, ['HQ'].concat(castle, [1.32, 45, .19]));
          if (hq || !box) this.put.apply(this, ['RifleCamp'].concat(camp, [1.31, 45, .18]));
          this.put.apply(this, ['RifleCamp'].concat(point(-175, 18), [1.24, 45, .18]));
          this.put.apply(this, ['HeroA'].concat(point(5, 6), [1.13 * UNIT_SCALE, 20, .02, 'Idle']));
          this.actor.apply(this, point(68, 53).concat([2, false, false, c, -110]));
          for (var i = 0; i < 3; i++) this.actor.apply(this, point(-55 + i * 67, 144).concat([0, false, true, c, 165]));
          this.end();
          var screen = function screen(_ref3) {
            var x = _ref3[0],
              y = _ref3[1];
            return [360 + (x - ox) / scale, 640 + (y - oy) * Math.SQRT2 * k / scale];
          };
          return {
            castle: screen(castle),
            barracks: screen(camp),
            walls: Array.from({
              length: 6
            }, function (_, i) {
              return screen(point(403 * radius * Math.cos(i * Math.PI / 3), 403 * radius * Math.sin(i * Math.PI / 3)));
            })
          };
        };
        _proto.rescueScene = function rescueScene(c, dt) {
          if (!this.city) this.cityMesh();
          this.city.active = true;
          this.used.clear();
          this.dt = dt;
          var n = c.n,
            t = c.time,
            a = n === 17 ? c.rescue : 6;
          var ease = function ease(x) {
            x = Math.max(0, Math.min(1, x));
            return x * x * (3 - 2 * x);
          };
          var pan = n === 17 ? ease(t / 1.15) : 1,
            close = ease((a - 2) / 2.3),
            north = n === 24 ? 1 - ease(t / 3.6) : n === 22 ? ease(t / 3.6) : n > 22 ? 1 : 0;
          var point = function point(u, v) {
            return [(u - v) * Math.SQRT1_2, (u + v) * .5];
          };
          var back = n === 24 ? 1 - north : 0;
          var scale = 1.16 + .17 * back - .37 * pan - .19 * close + .19 * north + .14 * Math.sin(Math.PI * north);
          var shake = a >= 0 ? Math.exp(-5 * a) * 18 : 0;
          var _point5 = point(-930 - 340 * pan + 86 * close - 58 * back + (northU + 57 + 1184) * north, -216 + 116 * pan + 51 * close - 75 * back + (northV + 2 + 49) * north),
            cx = _point5[0],
            cy = _point5[1];
          var k = Math.sin(38 * Math.PI / 180);
          this.camera.orthoHeight = 640 / 45 * scale;
          this.camera.node.setRotationFromEuler(-38, 0, 0);
          this.camera.node.setPosition((cx + shake * Math.sin(a * 84)) / 45, 42.426 * k, (cy + shake * Math.cos(a * 63)) / 31.8198 + 42.426 * Math.cos(38 * Math.PI / 180));
          var screen = function screen(u, v) {
            var _point6 = point(u, v),
              x = _point6[0],
              y = _point6[1];
            return [360 + (x - cx) / scale, 640 + (y - cy) * Math.SQRT2 * k / scale];
          };
          this.logs.active = this.stones.active = this.weapons.active = n === 24;
          this.outpost.active = this.scorch.active = false;
          this.stronghold.active = true;
          this.bindings.active = a < 4.72;
          this.north.active = n >= 22;
          this.bindings.setPosition(0, -3 * ease((a - 4.42) / .3), 0);
          var ruined = a >= .15;
          this.put.apply(this, [ruined ? 'Ruins' : 'HQ'].concat(point(-1330, -133), [ruined ? 1.58 : 1.73, -45, .17]));
          if (!ruined) this.put.apply(this, ['Turret'].concat(point(-1197, -246), [.84, 50, .17]));
          var freed = ease((a - 4.72) / .94),
            u = -1230 - 8 * freed,
            v = 12 - 43 * freed;
          this.put.apply(this, ['HeroA'].concat(point(u, v), [1.04 * UNIT_SCALE, 42 + 20 * freed, .17 + .095 * Math.abs(Math.sin(freed * Math.PI * 2)), a < 4.72 ? 'Captive' : freed < 1 ? 'Run' : 'Idle']));
          var squad = [[-1146, -88], [-1198, -14], [-1200, -169], [-1134, -164]];
          for (var i = 0; i < squad.length; i++) {
            var run = ease((a - 1.68 - i * .15) / 2.23);
            var x = -800 + i * 54 + (squad[i][0] + 800 - i * 54) * run + (i === 1 ? 61 * freed : 0);
            var y = -186 + i * 19 + (squad[i][1] + 186 - i * 19) * run + (i === 1 ? 21 * freed : 0);
            if (n === 24 && i > 0) {
              var _ref4 = [[-1320, -14], [-1390, -191], [-1190, -256]][i - 1],
                gx = _ref4[0],
                gy = _ref4[1];
              var age = t - 3.6 - (i - 1) * .4;
              var go = ease(age / 1.52),
                lift = ease((age - 1.52) / .48),
                returning = ease((age - 2.14) / 1.98);
              var px = x + (gx + 23 - x) * go,
                py = y + (gy + 17 - y) * go;
              var sx = px + ([-1184, -1306, -1158][i - 1] - px) * returning,
                sy = py + ([-2, -119, -207][i - 1] - py) * returning;
              var _point7 = point(sx, sy),
                xx = _point7[0],
                yy = _point7[1];
              var heading = Math.atan2(gx - gy - x + y, gx + gy - x - y) * 180 / Math.PI;
              var yaw = heading + (6 - heading) * ease((age - 1.77) / .45);
              var walking = go > 0 && go < 1 || returning > 0 && returning < 1;
              var crouch = Math.sin(Math.PI * lift);
              this.put('Foot', xx, yy, 1.05 * UNIT_SCALE);
              this.put('Infantry_Story', xx, yy, 1.04 * UNIT_SCALE, yaw, .17 - .19 * crouch, lift > .1 ? 'Carry' : walking ? 'PanicRun' : 'Idle', lift > .1 && !walking ? 0 : -1);
              var item = [this.logs, this.stones, this.weapons][i - 1];
              var _point8 = point(gx, gy),
                ox = _point8[0],
                oy = _point8[1];
              var rad = yaw * Math.PI / 180;
              item.setPosition((ox + (xx + 22 * Math.sin(rad) - ox) * lift) / 45, .18 + .56 * lift + .05 * Math.sin(returning * 31) * lift, (oy + (yy + 16 * Math.cos(rad) - oy) * lift) / 31.8198);
              continue;
            }
            var facing = run < 1 ? -57 : Math.atan2(u - v - (x - y), u + v - (x + y)) * 180 / Math.PI;
            this.actor.apply(this, point(x, y).concat([i === 0 ? 2 : 0, run > 0 && run < 1 || i === 1 && freed > 0 && freed < 1, false, c, facing]));
          }
          // World-anchored cloud deck. Cull outside the camera, never inside the travel corridor.
          var prison = point(prisonU, prisonV),
            fort = point(northU, northV);
          var dx = 360 * scale + 290,
            dy = (640 * scale + 260) / (k * Math.SQRT2);
          for (var j = Math.floor((cy - dy) / 112); j <= Math.ceil((cy + dy) / 112); j++) {
            for (var _i36 = Math.floor((cx - dx) / 180); _i36 <= Math.ceil((cx + dx) / 180); _i36++) {
              var seed = _i36 * 13 + j * 37;
              var _x7 = _i36 * 180 + (j & 1) * 90 + 16 * Math.sin(seed);
              var _y7 = j * 112 + 12 * Math.cos(seed * 3);
              var distance = Math.min(Math.hypot(_x7 - prison[0], (_y7 - prison[1]) * Math.SQRT2), Math.hypot(_x7 - fort[0], (_y7 - fort[1]) * Math.SQRT2));
              if (distance < 463) continue;
              var size = Math.min(3.55 + .53 * Math.sin(seed * 7), (distance - 280) / 65);
              var height = 4.5 + .52 * Math.cos(seed) + .14 * Math.sin(seed + (n === 22 ? t : 0));
              this.put('FogBrick', _x7, _y7 + height * 31.8198 / Math.tan(38 * Math.PI / 180), size, seed * 60, height);
            }
          }
          if (n >= 22) {
            this.put.apply(this, ['HQ'].concat(point(northU - 70, northV - 30), [1.74, -45, .18]));
            this.put.apply(this, ['Turret'].concat(point(northU + 30, northV - 128), [.93, 45, .18]));
            this.put.apply(this, ['Supply'].concat(point(northU - 50, northV + 117), [1, 38, .18]));
            for (var _j11 = 0; _j11 < 8; _j11++) {
              var march = n === 22 ? ease((t - 3.3 - _j11 * .19) / 1.6) : 1;
              this.actor.apply(this, point(northU + 10 + 115 * march - 52 * Math.floor(_j11 / 4), northV - 48 + 43 * (_j11 % 4)).concat([1, march > 0 && march < 1, false, c, 45]));
            }
          }
          this.end();
          return {
            base: screen(-1330, -133),
            hero: screen(u, v),
            officer: screen(-1146, -88),
            guard: screen(northU + 125, northV - 48)
          };
        };
        _proto.innerCamp = function innerCamp(c, dt, sound) {
          if (!this.city) this.cityMesh();
          this.city.active = true;
          this.resizeCamp(1, 1);
          for (var _i37 = 0, _arr23 = [this.reinforcement, this.newPad, this.outpost, this.scorch, this.logs, this.stronghold, this.bindings, this.north, this.stones, this.weapons]; _i37 < _arr23.length; _i37++) {
            var part = _arr23[_i37];
            part.active = false;
          }
          this.door.setPosition(0, (c.gate - 1) * 1.08, 0);
          this.dt = dt;
          this.used.clear();
          var t = c.introTime,
            rad = 38 * Math.PI / 180,
            k = Math.sin(rad);
          // Dolly across the road, let the squad run through frame, then lead it to the gate.
          var smooth = function smooth(v) {
            var q = Math.max(0, Math.min(1, v));
            return q * q * (3 - 2 * q);
          };
          var reveal = smooth(t / 1.34),
            track = smooth((t - 2.13) / 3.66),
            settle = smooth((t - 5.52) / 2.46);
          var x = -535 + 158 * reveal + 549 * track + 188 * settle;
          var y = 1420 - 217 * reveal - 377 * track - 181 * settle;
          this.camera.orthoHeight = 640 / 45 * (1.49 - .13 * reveal - .18 * track + .03 * settle);
          var zoom = 640 / 45 / this.camera.orthoHeight;
          var anchors = [];
          this.camera.node.setRotationFromEuler(-38, 0, 0);
          this.camera.node.setPosition((360 - x) / 45, 42.426 * k, (640 - y) / (45 * k) + 42.426 * Math.cos(rad));
          var point = function point(a, b) {
            return [(a - b) * .70710678, (a + b) * .5];
          };
          this.put.apply(this, ['RifleCamp'].concat(point(-175, -154), [1.31, 45, .18]));
          this.put.apply(this, ['HQ'].concat(point(177, -28), [1.32, 45, .19]));
          for (var _i38 = 0, _arr24 = [-1, 1]; _i38 < _arr24.length; _i38++) {
            var side = _arr24[_i38];
            for (var _i39 = 0, _arr25 = [-440, -740, -1140]; _i39 < _arr25.length; _i39++) {
              var v = _arr25[_i39];
              this.put.apply(this, ['Reinforced'].concat(point(side * 143, v), [.85, -45, -.035]));
            }
          }
          var lane = [0, -46, 46, -22];
          var time = c.campTime;
          var flashes = [];
          if (time < 1) {
            this.lastVolley.fill(-1);
            this.lastStrike.fill(-1);
          }
          for (var i = 0; i < 4; i++) {
            var arrival = 5.3 + i * .48;
            if (i === 3 && t >= 2.55) {
              var age = t - 2.55;
              this.put.apply(this, ['Infantry_Story'].concat(point(-22, -349 + (2.55 - arrival) * 151 + 36 * (1 - Math.exp(-age * 4))), [1.04 * UNIT_SCALE, -45, -.04, 'FallApart', age * 24]));
              continue;
            }
            var deployed = i < 3 && time >= [7.64, 6.4, 6.93][i];
            var pose = deployed ? c.deployment(i) : null;
            var progress = Math.max(0, (t - arrival) / 2.34);
            var a = pose ? pose.u : i === 0 ? 126 * progress : lane[i];
            var b = pose ? pose.v : -349 + (t - arrival) * (i === 0 && t > arrival ? 442 / 2.34 : 151);
            var _point9 = point(a, b),
              px = _point9[0],
              py = _point9[1];
            if (i < 2) anchors.push([360 + (x + px - 360) * zoom, 640 + (y + py * 45 * k / 31.8198 - 640) * zoom]);
            var elapsed = pose ? time - pose.fireAt : -1;
            var phase = elapsed % .93,
              shot = Math.floor(elapsed / .93) * 2 + (phase >= .17 ? 1 : 0);
            var shooting = elapsed >= 0 && phase < .32;
            this.actor(px, py, i === 0 ? 2 : 0, pose ? pose.moving : true, !!(pose != null && pose.armed), c, pose ? pose.yaw : i === 0 && progress ? -29 : -45, shooting);
            if (pose && elapsed >= 0 && this.lastVolley[i] !== shot) {
              this.lastVolley[i] = shot;
              var _point10 = point(pose.target, -399),
                tx = _point10[0],
                ty = _point10[1];
              this.fx.emit(px, py, tx, ty);
              sound == null || sound(i === 0 ? 'officer' : 'rifle');
            }
            if (pose && elapsed >= .1) {
              var _age2 = elapsed - .1;
              var second = _age2 % .93 >= .17;
              var hitId = Math.floor(_age2 / .93) * 2 + (second ? 1 : 0);
              var _point11 = point(pose.target, -399),
                _tx = _point11[0],
                _ty = _point11[1];
              if (this.lastStrike[i] !== hitId) {
                this.lastStrike[i] = hitId;
                this.fx.emit(_tx, _ty);
                sound == null || sound('impact');
              }
              var life = (_age2 % .93 - (second ? .17 : 0)) / .2;
              if (life < 1) flashes.push([360 + (x + _tx - 360) * zoom, 640 + (y + _ty * 45 * k / 31.8198 - 31 - 640) * zoom, life, hitId]);
            }
          }
          for (var _iterator4 = _createForOfIteratorHelperLoose(c.swarm), _step4; !(_step4 = _iterator4()).done;) {
            var m = _step4.value;
            var d = Math.max(0, 7.83 - t) * 151;
            this.actor.apply(this, point((m.id % 2 ? 1 : -1) * 27, -399 - 63 * Math.floor(m.id / 2) - d).concat([1, m.moving, false, c, -45]));
          }
          this.end();
          return {
            officer: anchors[0],
            soldier: anchors[1],
            zoom: zoom,
            flashes: flashes
          };
        };
        // Depth-tested horizontal decals. Compensate for camera pitch in the Z axis.
        _proto.groundMark = function groundMark(id, x, y, width, offset) {
          var material = this.groundMaterials.get(id);
          if (!material) return;
          var key = 'TileInk';
          var list = this.pool.get(key);
          if (!list) {
            list = [];
            this.pool.set(key, list);
          }
          var i = this.used.get(key) || 0;
          this.used.set(key, i + 1);
          if (!list[i]) {
            var _node = new Node(key);
            this.root.addChild(_node);
            _node.addComponent(MeshRenderer).mesh = this.groundQuad;
            list.push({
              node: _node,
              clip: '',
              timer: 0,
              fade: 0
            });
          }
          var item = list[i],
            node = item.node;
          if (item.clip !== id) {
            node.getComponent(MeshRenderer).setMaterial(material, 0);
            item.clip = id;
          }
          node.active = true;
          node.setPosition(x / 45, .024, y / 31.8198 + offset / this.depth);
          node.setScale(width / 45, 1, width / this.depth);
        };
        _proto.frameMap = function frameMap(x, y, battle) {
          if (this.city) this.city.active = false;
          var pitch = battle ? this.battlePitch : 45;
          var rad = pitch * Math.PI / 180;
          var eye = this.camera.node;
          eye.setRotationFromEuler(-pitch, 0, 0);
          eye.setPosition((360 - x) / 45, 42.4264 * Math.sin(rad), (640 - y) / (45 * Math.sin(rad)) + 42.4264 * Math.cos(rad));
        };
        _proto.begin = function begin(x, y, c) {
          var _this2 = this;
          this.buildingScale = c.fight ? this.battleScale : 1;
          this.camera.orthoHeight = 640 / 45;
          this.used.clear();
          this.frameMap(x, y, !!c.fight);
          this.put('Valley', 0, 0);
          var cells = [[0, 0]].concat(c.owned.map(function (i) {
            return [c.plots[i][0], c.plots[i][1]];
          }));
          if (c.fight || c.n >= 17) {
            var _loop7 = function _loop7() {
              var _step5$value = _step5.value,
                a = _step5$value[0],
                b = _step5$value[1];
              if (!cells.some(function (_ref5) {
                var x = _ref5[0],
                  y = _ref5[1];
                return x === a * 96 && Math.abs(y + b * 39.19) < 1;
              })) cells.push([a * 96, -b * 39.19]);
            };
            for (var _iterator5 = _createForOfIteratorHelperLoose(c.path), _step5; !(_step5 = _iterator5()).done;) {
              _loop7();
            }
          }
          for (var _iterator6 = _createForOfIteratorHelperLoose(cells), _step6; !(_step6 = _iterator6()).done;) {
            var _step6$value = _step6.value,
              a = _step6$value[0],
              b = _step6$value[1];
            this.put('Sand', a, b);
          }
          if (c.fight && c.target.length && c.slide <= 0) this.put('Sand', c.target[0] * 96, -c.target[1] * 39.19);
          var border = new Set();
          var _loop8 = function _loop8() {
            var _step7$value = _step7.value,
              a = _step7$value[0],
              b = _step7$value[1];
            var _loop9 = function _loop9() {
                var t = i * Math.PI / 3,
                  dx = 96 * Math.sin(t) / .8660254,
                  dy = 78.38 * Math.cos(t);
                if (cells.some(function (_ref6) {
                  var u = _ref6[0],
                    v = _ref6[1];
                  return Math.abs(u - a - dx) < 2 && Math.abs(v - b - dy) < 2;
                })) return 0; // continue
                var q = Math.round((a + dx) / 96),
                  r = Math.round((b + dy) / 39.19);
                var key = q + ',' + r;
                if (!border.has(key)) {
                  if (!(c.fight && c.target[0] === q && c.target[1] === -r)) _this2.put('Earth', q * 96, r * 39.19);
                  border.add(key);
                }
                var gate = a === 96 && b === -39.19 && i === 3;
                if (gate && c.gate === 0) return 0; // continue
                _this2.put('Reinforced', a + dx / 2, b + dy / 2, 1, i * 60, gate ? (c.gate - 1) * .47 : c.built >= 3 ? .08 : 0);
              },
              _ret;
            for (var i = 0; i < 6; i++) {
              _ret = _loop9();
              if (_ret === 0) continue;
            }
          };
          for (var _iterator7 = _createForOfIteratorHelperLoose(cells), _step7; !(_step7 = _iterator7()).done;) {
            _loop8();
          }
        };
        _proto.put = function put(key, x, y, s, yaw, lift, clip, frame) {
          var _poses$key;
          if (s === void 0) {
            s = 1;
          }
          if (yaw === void 0) {
            yaw = 0;
          }
          if (lift === void 0) {
            lift = 0;
          }
          if (clip === void 0) {
            clip = '';
          }
          if (frame === void 0) {
            frame = -1;
          }
          var arr = this.pool.get(key);
          if (!arr) {
            arr = [];
            this.pool.set(key, arr);
          }
          var i = this.used.get(key) || 0;
          this.used.set(key, i + 1);
          if (!arr[i]) {
            var node = instantiate(this.templates.get(key));
            this.root.addChild(node);
            var anim = node.getComponent(SkeletalAnimation) || node.getComponent(Animation) || node.getComponentInChildren(Animation);
            if (anim instanceof SkeletalAnimation) anim.useBakedAnimation = false;
            var turn = key === 'Turret' ? node.getChildByPath('Base/Yaw') || undefined : undefined;
            arr.push({
              node: node,
              clip: '',
              timer: 0,
              fade: 0,
              turn: turn
            });
          }
          var a = arr[i];
          if (!a.node.active) a.clip = "";
          a.node.active = true;
          a.node.setPosition(x / 45, lift, y / 31.8198);
          // Imported Base rotates Blender Z into world Y.
          if (a.turn) a.turn.setRotationFromEuler(0, 0, yaw);
          a.node.setRotationFromEuler(0, a.turn ? 0 : yaw, 0);
          a.node.setScale(s, s, s);
          // Keep each variant's bind offsets. The original pose tracks contain absolute translations.
          if (key === 'HeroA' || key === 'ZombieMini' || key === 'ZombieBrute') {
            if (!a.rest) {
              a.rest = [];
              var collect = function collect(n) {
                if (n.name === 'HeroWeapon') a.weapon = n;
                if (/^(Torso|Head|Arm[.][LR]|Leg[.][LR])$/.test(n.name)) a.rest.push({
                  joint: n,
                  rotation: n.rotation.clone()
                });
                for (var _iterator8 = _createForOfIteratorHelperLoose(n.children), _step8; !(_step8 = _iterator8()).done;) {
                  var child = _step8.value;
                  collect(child);
                }
              };
              collect(a.node);
              a.timer = i * .137;
            }
            var hero = key === 'HeroA',
              small = key === 'ZombieMini',
              walk = clip === 'ZombieChase' || clip === 'Run';
            if (a.weapon) a.weapon.active = clip !== 'Captive';
            a.timer += this.dt * (walk ? hero ? 13 : small ? 10 : 5.3 : 2.6);
            var step = Math.sin(a.timer),
              side = Math.cos(a.timer);
            for (var _iterator9 = _createForOfIteratorHelperLoose(a.rest), _step9; !(_step9 = _iterator9()).done;) {
              var _step9$value = _step9.value,
                joint = _step9$value.joint,
                rotation = _step9$value.rotation;
              var sign = joint.name.endsWith('.L') ? 1 : -1;
              var pitch = 0,
                _turn = 0;
              if (hero) {
                // Keep the weapon on the right hand and move each leg as a rigid assembly.
                if (joint.name.startsWith('Leg')) pitch = walk ? sign * step * 19 : 0;
                if (joint.name === 'Arm.L') pitch = walk ? -step * 14 : step * 2;
                if (joint.name === 'Arm.R') pitch = walk ? step * 4 : step * .8;
                if (joint.name === 'Torso') pitch = walk ? 4 : step * .8;
                if (joint.name === 'Head') {
                  _turn = side * 4;
                  pitch = clip === 'Captive' ? 7 + step * 2 : step * 1.5;
                }
              } else if (joint.name.startsWith('Leg')) pitch = walk ? sign * step * (small ? 32 : 21) : 0;else if (joint.name.startsWith('Arm')) pitch = walk ? -(small ? 18 : 24) - sign * step * 13 : -4 + step * 3;else if (joint.name === 'Torso') {
                pitch = walk ? small ? 7 : 2 : step * 1.4;
                _turn = side * (walk ? 4 : 1);
              } else if (joint.name === 'Head') {
                pitch = -3 + step * 2;
                _turn = side * 5;
              }
              Quat.fromEuler(this.qa, pitch, _turn, 0);
              Quat.multiply(this.qb, this.qa, rotation);
              joint.setRotation(this.qb);
            }
          }
          var frames = clip === 'FallApart' ? poses.Infantry_Story.FallApart : clip === 'Carry' ? poses.Rifleman.Run : key === 'Officer_Story' && (clip === 'Aim' || clip === 'Fire' || clip === 'Run') ? poses.Rifleman[clip] : (_poses$key = poses[key]) == null ? void 0 : _poses$key[clip];
          if (frames) {
            if (!a.joints) {
              a.joints = [];
              var visit = function visit(n, inRig) {
                var rig = inRig || n.name === 'Pelvis';
                if (rig && frames[n.name]) a.joints.push(n);
                for (var _iterator10 = _createForOfIteratorHelperLoose(n.children), _step10; !(_step10 = _iterator10()).done;) {
                  var child = _step10.value;
                  visit(child, rig);
                }
              };
              visit(a.node, false);
            }
            if (a.clip !== clip) {
              a.timer = clip === 'Fire' ? 0 : i * .137 % .5;
              a.fade = a.clip ? .085 : 0;
              a.clip = clip;
            }
            var t = frame >= 0 ? Math.min(frame, frames.Pelvis.length - 1.001) : a.timer * 24 * (clip === 'Fire' ? 3.5 : 1),
              mix = t % 1;
            var blend = a.fade > 0 ? Math.min(1, this.dt / a.fade) : 1;
            for (var _iterator11 = _createForOfIteratorHelperLoose(a.joints), _step11; !(_step11 = _iterator11()).done;) {
              var _joint = _step11.value;
              var track = clip === 'Carry' && /^(Arm|Hand)/.test(_joint.name) ? poses.Rifleman.Aim[_joint.name] : frames[_joint.name],
                j = Math.floor(t) % (track.length - 1),
                p = track[j],
                q = track[j + 1];
              this.qa.set(p[0], p[1], p[2], p[3]);
              this.qb.set(q[0], q[1], q[2], q[3]);
              Quat.slerp(this.qa, this.qa, this.qb, mix);
              if (blend < 1) Quat.slerp(this.qa, _joint.rotation, this.qa, blend);
              _joint.setRotation(this.qa);
              this.pos.set(p[4] + (q[4] - p[4]) * mix, p[5] + (q[5] - p[5]) * mix, p[6] + (q[6] - p[6]) * mix);
              if (blend < 1) Vec3.lerp(this.pos, _joint.position, this.pos, blend);
              _joint.setPosition(this.pos);
            }
            a.timer += this.dt * (key === 'Zombie_Story' && clip === 'ZombieChase' && this.used.has('Arena') ? .45 : 1);
            a.fade -= this.dt;
          }
          return a.node;
        };
        _proto.end = function end() {
          for (var _iterator12 = _createForOfIteratorHelperLoose(this.pool), _step12; !(_step12 = _iterator12()).done;) {
            var _step12$value = _step12.value,
              key = _step12$value[0],
              list = _step12$value[1];
            for (var i = this.used.get(key) || 0; i < list.length; i++) list[i].node.active = false;
          }
        }
        // Turn the hex around its centre. Switch to the reverse mesh edge-on.
        ;

        _proto.flipTile = function flipTile(x, y, progress, earth) {
          var t = Math.max(0, Math.min(1, progress));
          var angle = 180 * (.5 - .5 * Math.cos(Math.PI * t));
          var rise = 1.46 * Math.sin(angle * Math.PI / 180);
          var tile = this.put(angle < 90 && earth ? 'Earth' : 'Sand', x, y, 1, 0, .005 + rise);
          tile.setRotationFromEuler(0, 0, angle < 90 ? angle : angle - 180);
        };
        _proto.defense = function defense(kind, x, y, yaw, lift) {
          // One tile is 2.844 world units across. Leave room for the rotating barrels.
          return this.put(['HQ', 'Supply', 'RifleCamp', 'Turret'][kind], x, y, [.84, .81, .73, .61][kind] * this.buildingScale, yaw, lift);
        };
        _proto.building = function building(x, y, type) {
          var ground = type === 4 ? 0 : .014;
          if (type === 1 || type === 5) {
            this.defense(type === 1 ? 2 : 3, x, y, 0, ground);
            return;
          }
          if (type === 6) {
            this.put('Charge', x, y, .95, 0, ground);
            return;
          }
          this.put(type === 2 ? 'Supply' : 'HQ', x, y, (type === 4 ? 1.42 : .94) * this.buildingScale, type === 4 ? 170 : 0, ground);
          if (type === 3) for (var i = -1; i <= 1; i++) this.put('Launcher', x + i * 16 * this.buildingScale, y, .66 * this.buildingScale, 90, ground + 1.57 * this.buildingScale);
          if (type === 4) this.put('Zombie_Story', x - 44, y + 61, .94 * UNIT_SCALE, 5, ground, 'Idle');
        };
        _proto.actor = function actor(x, y, z, moving, armed, c, heading, shoot, enemyModel, size) {
          if (enemyModel === void 0) {
            enemyModel = "Zombie_Story";
          }
          if (size === void 0) {
            size = 1;
          }
          var foe = z === 1,
            off = z === 2 || z === 4,
            gun = armed && !off && !foe && z !== 3;
          var model = foe ? enemyModel : off ? 'Officer_Story' : gun ? 'Rifleman' : z === 3 ? 'HeroA' : 'Infantry_Story';
          var clip = z === 3 ? moving ? 'Run' : 'Idle' : off && armed ? moving ? 'Run' : shoot ? 'Fire' : 'Aim' : foe ? moving ? 'ZombieChase' : 'Idle' : gun ? moving ? 'Run' : shoot ? 'Fire' : 'Aim' : moving ? 'PanicRun' : c.n === 21 ? 'Celebrate' : 'Idle';
          var yaw = foe || c.n === 1 ? -17 : gun || c.fight || c.n === 11 && c.time < 3 ? 163 : 12;
          if (off && armed) this.put('FieldRifle', x, y, 1.04 * UNIT_SCALE, heading != null ? heading : yaw, .02);
          this.put('Foot', x + 3, y + 2, 1.05 * UNIT_SCALE * size);
          this.put(model, x, y, 1.04 * UNIT_SCALE, heading != null ? heading : yaw, .02, clip);
        };
        return Stage;
      }());
      cclegacy._RF.pop();
    }
  };
});

(function(r) {
  r('virtual:///prerequisite-imports/main', 'chunks:///_virtual/main'); 
})(function(mid, cid) {
    System.register(mid, [cid], function (_export, _context) {
    return {
        setters: [function(_m) {
            var _exportObj = {};

            for (var _key in _m) {
              if (_key !== "default" && _key !== "__esModule") _exportObj[_key] = _m[_key];
            }
      
            _export(_exportObj);
        }],
        execute: function () { }
    };
    });
});