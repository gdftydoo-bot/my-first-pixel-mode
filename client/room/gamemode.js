import { DisplayValueHeader, Color } from 'pixel_combats/basic';
import { Teams, Spawns, Damage, Ui, LeaderBoard, GameMode } from 'pixel_combats/room';

// команды и точки появления
Teams.Add('Пидоры', 'Teams/Пидоры', new Color(0, 0, 0, 0));
Teams.Add('Лесбиянки', 'Teams/Лесбиянки', new Color(1, 1, 1, 1));
Teams.Get('Пидоры').Spawns.SpawnPointsGroups.Add(1);
Teams.Get('Лесбиянки').Spawns.SpawnPointsGroups.Add(2);

// параметр из окна создания комнаты
Damage.GetContext().FriendlyFire.Value = GameMode.Parameters.GetBool('FriendlyFire');

// игрок выбрал команду — добавляем и сразу выпускаем на карту
Teams.OnRequestJoinTeam.Add(function (player, team) {
	team.Add(player);
});
Teams.OnPlayerChangeTeam.Add(function (player) {
	player.Spawns.Spawn();
});

// быстрое возрождение
Spawns.GetContext().RespawnTime.Value = 3;

// счёт: убийства и смерти
Damage.OnKill.Add(function (killer, victim) {
	if (!killer || !victim || killer === victim) return;
	killer.Properties.Kills.Value += 1;
});
Damage.OnDeath.Add(function (player) {
	player.Properties.Deaths.Value += 1;
});

// таблица лидеров
LeaderBoard.PlayerLeaderBoardValues = [
	new DisplayValueHeader('Kills', 'Statistics/Kills', 'Statistics/KillsShort'),
	new DisplayValueHeader('Deaths', 'Statistics/Deaths', 'Statistics/DeathsShort')
];
LeaderBoard.PlayersWeightGetter.Set(function (player) {
	return player.Properties.Kills.Value;
});

// подсказка вверху экрана
Ui.GetContext().Hint.Value = 'Вы все говно';
    
