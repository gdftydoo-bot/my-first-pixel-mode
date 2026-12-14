
import { Color } from 'pixel_combats/basic';
import { Teams, Ui } from 'pixel_combats/room';

// Создаём команды
Teams.Add('Blue', 'Синие', new Color(0, 0, 1, 0));
Teams.Add('Red', 'Красные', new Color(1, 0, 0, 0));

// Назначаем группы точек появления
Teams.Get('Blue').Spawns.SpawnPointsGroups.Add(1);
Teams.Get('Red').Spawns.SpawnPointsGroups.Add(2);

// Обрабатываем выбор команды
Teams.OnRequestJoinTeam.Add(function (player, team) {
    team.Add(player);
});

// Появление игрока после выбора команды
Teams.OnPlayerChangeTeam.Add(function (player) {
    player.Spawns.Spawn();
});

// Подсказка
Ui.GetContext().Hint.Value = 'Добро пожаловать!';


