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

import { Timers, MapEditor, Players, Ui, BuildBlocksSet } from 'pixel_combats/room';

const first = 400; // потом 101, 201, 301
let corner = null;
let placed = false;
const test = Timers.GetContext().Get('Test');

function cell(k) {
  return {
    x: corner.x + (k % 10) * 2,
    y: corner.y + 18 - Math.floor(k / 10) * 2,
    z: corner.z + 6
  };
}

test.OnTimer.Add(function () {
  if (!corner) {
    for (const player of Players.All) {
      if (player.IsAlive) { corner = player.PositionIndex; break; }
    }
    if (!corner) return;
  }

  if (!placed) {
    const z = corner.z + 6;
    MapEditor.SetBlockRange(corner.x, corner.y, z, corner.x + 18, corner.y + 20, z, 0);
    for (let k = 0; k < 100; k++) {
      const c = cell(k);
      MapEditor.SetBlock(c.x, c.y, c.z, first + k);
    }
    // синяя метка над первым номером
    MapEditor.SetBlock(corner.x, corner.y + 20, z, BuildBlocksSet.Blue.GetByIndex(0));
    placed = true;
    return;
  }

  let count = 0;
  for (let k = 0; k < 100; k++) {
    const c = cell(k);
    if (MapEditor.GetBlockId(c.x, c.y, c.z) !== 0) count++;
  }
  Ui.GetContext().Hint.Value = 'Блоки ' + first + '–' + (first + 99) + ': ' + count;
  test.Stop();
});

test.RestartLoop(1);
