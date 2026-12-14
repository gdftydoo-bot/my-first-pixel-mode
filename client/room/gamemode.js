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
