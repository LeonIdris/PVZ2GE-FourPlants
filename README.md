# PvZ2 GE · 四株移植（一阶）

[下载 FourPlants-0.9.19.zip](https://github.com/LeonIdris/PVZ2GE-FourPlants/releases/download/v0.9.19/FourPlants-0.9.19.zip)

把国际版的尖刺秋葵、欧石楠和中文版的杜英投手、芦藜药师带到 PvZ2 Gardendless。四株植物固定为一阶，安装后默认解锁，不进入花园。杜英投手和芦藜药师默认使用装扮版叶绿素技能。图鉴里可以查看各自的索敌方式。

## 写在发布时

这四株植物做了很久，花了不少时间反复调整动画、攻击判定和状态效果。目前已经可以正常使用，但仍有优化空间。

有些原版特性是我有意没复刻的，有些可能是我没注意到的细节。比如杜英投手可以对近处的障碍物扣杀，这是有意保留的改动。GE 特有的机制（例如子弹反弹）也还没有专门适配。

如果遇到异常，欢迎在 [Issues](https://github.com/LeonIdris/PVZ2GE-FourPlants/issues) 留下游戏版本、关卡、植物和复现步骤。能附上截图或录像就更好了。

## 安装

1. 使用支持 GP Next 模组 API v2 的 GE，开启 JS Modding，并安装、启用 Official Entity Framework（pvzge.entities）。
2. 下载发布页中的 FourPlants-0.9.19.zip，保持压缩格式。请勿使用 GitHub 自动生成的 Source code 压缩包。
3. 在 GP Next 的「模组」页选择「导入 ZIP」，启用模组并重启游戏。升级时只保留一个版本。

## 版本与校验

0.9.19 已通过 24 组自动化检查，尚未完成全部场景的实机回归测试。

安装包 SHA-256 为 1221BAF8973D4C055674109DF71A47190ED63F631EDC8921F6777B48C04FEAC0。

本项目为非官方玩家模组，原作角色、美术与音频等素材的权利归各自权利人所有。
