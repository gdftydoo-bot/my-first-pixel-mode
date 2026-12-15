import { Color } from 'pixel_combats/basic';
import { Teams, Timers, MapEditor, Players, Ui, Build } from 'pixel_combats/room';

// ===== Три команды =====
Teams.Add('Green', 'Зелёные', new Color(0, 1, 0, 0));
Teams.Add('Yellow', 'Жёлтые', new Color(1, 1, 0, 0));
Teams.Add('Blue', 'Синие', new Color(0, 0, 1, 0));

Teams.Get('Blue').Spawns.SpawnPointsGroups.Add(1);
Teams.Get('Green').Spawns.SpawnPointsGroups.Add(2);
Teams.Get('Yellow').Spawns.SpawnPointsGroups.Add(1);
Teams.Get('Yellow').Spawns.SpawnPointsGroups.Add(2);

Teams.OnRequestJoinTeam.Add(function (player, team) {
  team.Add(player);
});
Teams.OnPlayerChangeTeam.Add(function (player) {
  player.Spawns.Spawn();
});

// ===== Полёт =====
Build.GetContext().FlyEnable.Value = true;

// ===== Картинка 15x8 =====
// Строки разделены ';', внутри строки группы "номер*сколько" через ','.
// Строки идут сверху вниз, слева направо.
const W = 15;
const H = 8;
const DATA = '467*6,74*1,244*1,82*1,467*6;467*6,74*1,247*1,457*1,74*1,467*5;467*7,463*1,58*1,83*1,467*5;467*7,62*1,477*1,62*1,467*5;467*7,463*1,74*1,83*1,637*1,467*4;467*9,74*2,467*4;467*7,466*1,637*1,463*1,74*1,463*1,467*3;467*8,464*1,463*1,637*1,74*1,467*3';

// Левый нижний угол картинки. null = рядом с первым живым игроком.
// Пример ручной точки: { x: 100, y: 10, z: 100 }
const FIXED = null;
const PER_TICK = 150; // команд за одну секунду

let origin = FIXED;
let jobs = null;
let pos = 0;
const draw = Timers.GetContext().Get('Draw');

draw.OnTimer.Add(function () {
  if (!origin) {
    for (const player of Players.All) {
      if (player.IsAlive) {
        const p = player.PositionIndex;
        origin = { x: Math.floor(p.x - W / 2), y: p.y, z: p.z + 8 };
        break;
      }
    }
    if (!origin) return;
  }

  if (!jobs) {
    jobs = [];
    const rows = DATA.split(';');
    for (let r = 0; r < H; r++) {
      let x = 0;
      for (const part of rows[r].split(',')) {
        const q = part.split('*');
        const n = Number(q[1]);
        jobs.push([x, r, n, Number(q[0])]);
        x += n;
      }
    }
  }

  for (let k = 0; k < PER_TICK && pos < jobs.length; k++, pos++) {
    const j = jobs[pos];
    const x = origin.x + j[0];
    const y = origin.y + (H - 1 - j[1]);
    MapEditor.SetBlockRange(x, y, origin.z, x + j[2] - 1, y, origin.z, j[3]);
  }

  if (pos >= jobs.length) {
    Ui.GetContext().Hint.Value = 'Картинка готова';
    draw.Stop();
  }
});
draw.RestartLoop(1);
