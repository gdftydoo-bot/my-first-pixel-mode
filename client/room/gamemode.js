import { Color } from 'pixel_combats/basic';
import { Teams } from 'pixel_combats/room';

Teams.Add('Green', 'Зелёные', new Color(0, 1, 0, 0));
Teams.Add('Yellow', 'Жёлтые', new Color(1, 1, 0, 0));
Teams.Add('Blue', 'Синие', new Color(0, 0, 1, 0));

// точки появления на карте
Teams.Get('Blue').Spawns.SpawnPointsGroups.Add(1);
Teams.Get('Green').Spawns.SpawnPointsGroups.Add(2);
Teams.Get('Yellow').Spawns.SpawnPointsGroups.Add(1);
Teams.Get('Yellow').Spawns.SpawnPointsGroups.Add(2);

// вход в выбранную команду
Teams.OnRequestJoinTeam.Add(function (player, team) {
  team.Add(player);
});
Teams.OnPlayerChangeTeam.Add(function (player) {
  player.Spawns.Spawn();
});


import { Timers, MapEditor, Players, Ui, Build, BuildBlocksSet } from 'pixel_combats/room';

Build.GetContext().FlyEnable.Value = true;

const COLS = 30, ROWS = 22;
let corner = null;
let row = -1;
const test = Timers.GetContext().Get('Test');

test.OnTimer.Add(function () {
  if (!corner) {
    for (const player of Players.All) {
      if (player.IsAlive) { corner = player.PositionIndex; break; }
    }
    if (!corner) return;
  }
  const z = corner.z + 6;
  const top = corner.y + ROWS;

  if (row === -1) {
    MapEditor.SetBlockRange(corner.x - 2, corner.y + 1, z, corner.x + COLS - 1, top + 2, z, 0);
    const blue = BuildBlocksSet.Blue.GetByIndex(0);
    // метки: сверху каждый 5-й столбец, слева каждый 5-й ряд
    for (let c = 0; c < COLS; c += 5) MapEditor.SetBlock(corner.x + c, top + 2, z, blue);
    for (let r = 0; r < ROWS; r += 5) MapEditor.SetBlock(corner.x - 2, top - r, z, blue);
    row = 0;
    return;
  }

  for (let n = 0; n < 3 && row < ROWS; n++, row++) {
    for (let c = 0; c < COLS; c++) {
      MapEditor.SetBlock(corner.x + c, top - row, z, row * COLS + c + 1);
    }
  }
  if (row === ROWS) {
    Ui.GetContext().Hint.Value = 'Готово: номера 1–660';
    test.Stop();
  }
});
test.RestartLoop(1);
