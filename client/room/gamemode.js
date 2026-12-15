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

import { MapEditor } from 'pixel_combats/room';

export function drawPigeon(player, options = {}) {
    const DIST = options.dist ?? 15;
    const CENTER_Y = options.centerY ?? 10;
    const USE_FEATHER_TEXTURE = options.texture ?? true;

    const PALETTE = {
        '0': 601, '1': 636, '2': 421, '3': 311,
        '4': 191, '5': 451, '6': 456
    };

    const BASE50 = [
        '00000000000000000000000004444440000000000000000000',
        '00000000000000000000000034444443000000000000000000',
        '00000000000000000000000344455444300000000000000000',
        '00000000000000000000003344555544430000000000000000',
        '00000000000000000000023444555544430000000000000000',
        '00000000000000000000023444555544445000000000000000',
        '00000000000000000000223444555554444450000000000000',
        '00000000000000000000223344555555444443000000000000',
        '00000000000000000002233344555555444443000000000000',
        '00000000000000000002223334455555544443000000000000',
        '00000000000000000022223344555555444443000000000000',
        '00000000000000000012223334455555444443000000000000',
        '00000000000000000012223334445555444443000000000000',
        '00000000000000000122233344455554444443000000000000',
        '00000000000000000122233344455554444443000000000000',
        '00000000000000000012223334455554444430000000000000',
        '00000000000000000001223334455554444430000000000000',
        '00000000000000000000122334455554444430000000000000',
        '00000000000000000000012234455554444430000000000000',
        '00000000000000000000001123455554444440000000000000',
        '00000000000000000000000123566655444440000000000000',
        '00000000000000000000000123666654444440000000000000',
        '00000000000000000000000123566654444440000000000000',
        '00000000000000000000000112345554444440000000000000',
        '00000000000000000000000012244554444440000000000000',
        '00000000000000000000000001234455444440000000000000',
        '00000000000000000000000001123445444440000000000000',
        '00000000000000000000000000112344544440000000000000',
        '00000000000000000000000000112334544440000000000000',
        '00000000000000000000000000011223444440000000000000',
        '00000000000000000000000000011223444340000000000000',
        '00000000000000000000000000012233444344400000000000',
        '00000000000000000000000000122334444444444000000000',
        '00000000000000000000000001122334444555444400000000',
        '00000000000000000000000012223344445555544440000000',
        '00000000000000000000000012233444455555444440000000',
        '00000000000000000000000012233445555555444440000000',
        '00000000000000000000000112233445555555444440000000',
        '00000000000000000000000122334445555555544440000000',
        '00000000000000000000001122334455555555544440000000',
        '00000000000000000000001223334455555555544440000000',
        '00000000000000000000001223344555555555554440000000',
        '00000000000000000000012233445555555555554440000000',
        '00000000000000000000012233445555555555555440000000',
        '00000000000000000000012334455555555555555440000000',
        '00000000000000000000122334455555555555555440000000',
        '00000000000000000000123344555555555555555540000000',
        '00000000000000000001223344555555555555555540000000',
        '00000000000000000001233444555555555555555540000000',
        '00000000000000000001233445555555555555555540000000'
    ];

    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

    // 1. Создание сетки 100x100
    const grid = Array.from({ length: 100 }, () => new Array(100));

    for (let r = 0; r < 50; r++) {
        const row = (BASE50[r] || '').padEnd(50, '0').slice(0, 50);

        for (let c = 0; c < 50; c++) {
            const v = parseInt(row[c], 10) || 0;

            for (let dr = 0; dr < 2; dr++) {
                for (let dc = 0; dc < 2; dc++) {
                    let val = v;

                    if (USE_FEATHER_TEXTURE && v >= 1 && v <= 5) {
                        const streak =
                            ((r * 3 + c * 2) % 3 === 0) ? 1 :
                            (((r + c * 3) % 4 === 0) ? -1 : 0);

                        const sub =
                            (dr === 0 && dc === 0) ? streak :
                            (dr === 0 && dc === 1) ? -(((r + c) & 1) ? 1 : 0) :
                            (dr === 1 && dc === 0) ? (((r * 2 + c) & 1) ? 1 : 0) :
                            -streak;

                        val = clamp(v + sub, 1, 5);
                    } else if (v === 6) {
                        val = (dr === 1 && dc === 1) ? 5 : 6;
                    }

                    grid[r * 2 + dr][c * 2 + dc] =
                        PALETTE[String(val)] ?? PALETTE['0'];
                }
            }
        }
    }

    // 2. Получение позиции и направления взгляда
    const pos = player.Position || { x: 0, y: 0, z: 0 };
    let ld = player.LookDirection;

    if (!ld || typeof ld.x !== 'number' || typeof ld.z !== 'number') {
        const props = player.Properties;

        if (props && props.Get) {
            const p = props.Get('LookDir');

            if (p && typeof p.Value === 'string') {
                try {
                    const j = JSON.parse(p.Value);
                    if (j && typeof j.x === 'number') ld = j;
                } catch (_) {}
            }
        }

        if (!ld) ld = { x: 1, y: 0, z: 0 };
    }

    const yaw = Math.atan2(ld.z, ld.x);
    const dir = Math.round(yaw / (Math.PI / 2)) * (Math.PI / 2);

    const fx = Math.round(Math.cos(dir));
    const fz = Math.round(Math.sin(dir));

    const baseX = Math.round(pos.x + fx * DIST);
    const baseZ = Math.round(pos.z + fz * DIST);
    const baseY = Math.round(pos.y + CENTER_Y);

    const alongX = (fx === 0);

    // 3. Постановка блоков
    for (let row = 0; row < 100; row++) {
        const y = baseY + (49 - row);

        let c = 0;

        while (c < 100) {
            const id = grid[row][c];

            let c2 = c + 1;

            while (c2 < 100 && grid[row][c2] === id) {
                c2++;
            }

            if (alongX) {
                let xStart, xEnd;

                if (fz > 0) {
                    xStart = baseX - c2 + 1;
                    xEnd = baseX - c + 1;
                } else {
                    xStart = baseX + c;
                    xEnd = baseX + c2;
                }

                MapEditor.SetBlockRange(
                    xStart, y, baseZ,
                    xEnd - 1, y, baseZ,
                    id
                );

            } else {
                let zStart, zEnd;

                if (fx > 0) {
                    zStart = baseZ + c;
                    zEnd = baseZ + c2;
                } else {
                    zStart = baseZ - c2 + 1;
                    zEnd = baseZ - c + 1;
                }

                MapEditor.SetBlockRange(
                    baseX, y, zStart,
                    baseX, y, zEnd - 1,
                    id
                );
            }

            c = c2;
        }
    }
}

// Нарисовать перед игроком, который уже находится в комнате
if (Players.All.length > 0) {
    drawPigeon(Players.All[0]);
}

// Нарисовать перед игроком, который подключится позже
Players.OnPlayerConnected.Add((player) => {
    drawPigeon(player);
});
