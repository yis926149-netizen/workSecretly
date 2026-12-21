# 营地防线 · 持续防守交接包

2026-12-20　｜　Cocos Creator 3.8.8　｜　720 × 1280 竖屏

## 直接试玩

完整解压后，进入 Preview，使用 Python 3.8 或更高版本启动本地网页。无需安装 Cocos 或 Blender。

| 系统 | 双击启动 | 也可在 Preview 目录运行 |
| --- | --- | --- |
| macOS | Start-3D.command | `python3 play.py` |
| Windows | Start-3D.bat | `py -3 play.py` |
| Linux | | `python3 play.py` |

保持终端窗口打开。浏览器没有自动弹出时，复制终端显示的本机网址打开。结束试玩按 Ctrl+C。直接用文件方式打开 index.html 会影响资源加载。

序章结束后点击军官头顶双剑。按军官对白和光圈依次建造物资点、兵营、炮台，再点击“开始防守”。首批 8 只之后持续刷怪，击退 50 只获胜，90 秒援军兜底。详细规则见 Camp388/第一关说明.md。

## 继续开发

1. 用 Codex 打开解压后的 SLG-FourWaves-1220 根目录，先读 AGENTS.md 与 Camp388/第一关说明.md。docs/Level1-v0.7.md 为历史资料。
2. 用 Cocos Creator 3.8.8 打开 Camp388。完整试玩从 `assets/Story.scene` 开始。单独调试战斗时打开 `assets/Battle.scene`，在 Camp 的 LayoutPreview 组件选择第一关或第二关，保存后从当前场景预览。正常剧情会按进度进入对应关卡。详细步骤见 [场景编辑说明](Camp388/场景编辑说明.md)。
3. 更新独立试玩时选择 Web Mobile，勾选两个场景，初始场景设为 `db://assets/Story.scene`。命令行构建可使用 [build-web-mobile.json](Camp388/build-web-mobile.json) 中的双场景配置。构建完成后将 Camp388/build/web-mobile 整个目录替换到 Preview/web-mobile。改动源码不会自动更新独立试玩。

| Camp388/assets/scripts | 用途 |
| --- | --- |
| LayoutPreview.ts、CampSurface.ts、CampGeometry.ts | 编辑器预览切换、内城分层网格 |
| StoryManager.ts、StoryStage.ts、StoryHUD.ts、StoryBoard.ts | 内城、序章、关间剧情、救援和返城升级 |
| BattleManager.ts、BattleStage.ts、BattleHUD.ts、BattleBoard.ts | 两关战场、战斗操作、教学与胜负结算。地图在 assets/prefabs/Level01.prefab 和 Level02.prefab |
| Camp.ts、GameSession.ts、GameAudio.ts | 场景切换、触控、进度和声音衔接 |
| Overlays.ts、PanelArt.ts、BoardView.ts | 对话、操作面板、矢量底板及共用绘制逻辑 |
| First.ts | 第一关波次、兵力、经济、射击和胜负，模拟频率 30 Hz |
| FirstView.ts | 地块翻面、图标、倒计时、预警和血条 |
| Stage.ts、Poses.ts | 资源加载、正交相机、角色与动作采样 |
| BrickFX.ts | 枪火与绿色积木碎片 |
| Campaign.ts、Board.ts | 主线进度、场景判断和 GM 跳转 |

项目使用 assets/resources/Art 下的 26 个 FBX 源资源和配套导入配置，第一关步兵营使用 RifleCamp，炮塔使用 Turret。HeroA 使用独立人物和武器网格，Dialogue 包含军官、步兵和英雄 A 三张立绘，FX 包含 BrickCombat.effect 和两个特效预制体。动作采样数据在 Poses.ts。第二关使用独立物资和自动进攻规则，详见第一关说明。

outputs 附有兵营、炮塔和地形相关 Blender 文件及部分配套贴图。单独编辑 FieldRifle.fbx 时，可将其拷贝到 outputs/FieldRifle，旁边的 Rifleman.fbm 内附原始镶边贴图。work 包含部分资源生成脚本，运行会重新写入工程资源。常规开发无需执行。完整美术历史和建模过程库未随包提供。

## 回归测试

在 Camp388 目录中用 Node.js 26 依次运行，无需安装 npm 依赖。

```sh
node escape-test.cjs
node economy-test.cjs
node patrol-test.cjs
node assault-test.cjs
node zombie-test.cjs
node scene-test.cjs
node preview.cjs
```

覆盖撤离与关门、物资与教学、连续进攻与重建、场景绑定、剧情推进到 N-24 和返城升级。最后一项生成的 Legacy-2D.html 仅用于逻辑调试。正式 3D 试玩使用 Preview。
