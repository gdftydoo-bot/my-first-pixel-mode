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

import { Timers, MapEditor, Players, BuildBlocksSet } from 'pixel_combats/room';

let corner = null;
let step = 0;
const anim = Timers.GetContext().Get('Anim');

anim.OnTimer.Add(function () {
  // стена ставится рядом с первым живым игроком
  if (!corner) {
    for (const player of Players.All) {
      if (player.IsAlive) { corner = player.PositionIndex; break; }
    }
    if (!corner) return;
  }

  const blue = BuildBlocksSet.Blue.GetByIndex(0);
  const red = BuildBlocksSet.Red.GetByIndex(0);
  const z = corner.z + 4;

  for (let i = 0; i < 10; i++) {
    const block = Math.floor((i + step) / 2) % 2 === 0 ? blue : red;
    const x = corner.x + i;
    MapEditor.SetBlockRange(x, corner.y, z, x, corner.y + 9, z, block);
  }
  step++;
});

anim.RestartLoop(1);
