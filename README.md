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
2. 在 Cocos Creator 3.8.8 导入已有工程 Camp388，等待首次导入完成，打开 assets/Main.scene 并预览。场景在运行时生成。缓存、编辑器个人设置和 Git 历史已排除。
3. 需要更新独立试玩时，选择 Web Mobile 构建，入口为 db://assets/Main.scene，随后将 Camp388/build/web-mobile 整个目录替换到 Preview/web-mobile。改动源码不会自动更新独立试玩。

| Camp388/assets/scripts | 用途 |
| --- | --- |
| First.ts | 第一关波次、兵力、经济、射击和胜负，模拟频率 30 Hz |
| FirstView.ts | 地块翻面、图标、倒计时、预警和血条 |
| Stage.ts、Poses.ts | 资源加载、正交相机、角色与动作采样 |
| BrickFX.ts、Camp.ts | 枪火与绿色积木碎片、声音、输入和立绘 |
| Campaign.ts、Board.ts | 序章、剧情衔接和第二关，流程到 N-24 |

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
node preview.cjs
```

分别覆盖撤离与关门、物资与教学、连续进攻与重建、剧情推进到 N-24。最后一项生成的 Legacy-2D.html 仅用于逻辑调试。正式 3D 试玩使用 Preview。
