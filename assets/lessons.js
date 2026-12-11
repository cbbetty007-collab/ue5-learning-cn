const stages = ['认识', '入门', '场景基础', '制作游戏', '进阶', '拓展'];
const docs = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/';
const lessons = [
  {
    id:'guide', stage:0, icon:'compass', title:'学习路线', desc:'用一间小展厅串起 UE5 学习任务。',
    blocks:[['先做一个能走通的空间','第一步用第三人称模板建项目，第二步用简单几何体摆出展厅和展台，第三步让玩家走近展品并看到介绍。每一步都按 Play 验证。'],['把 Rhino 的经验带进来','在 Rhino 里你会用视图、单位和物件图层组织模型。到 UE5 后，用关卡布置空间，用 Actor 放置对象，用内容浏览器管理可复用的资产。'],['每一阶段留下一份成果','先保留编辑器截图，再保存灰盒场景、材质对照、蓝图截图和试玩包。给每次修改写一句说明，便于课堂汇报与回退。']],
    practice:'写下你的第一个项目目标。示例：一间展厅、一件展品、一条可重复触发的介绍。把它拆为布景、点灯、交互与打包四项。', link:'get-started', lab:'checklist'
  },
  {
    id:'history', stage:0, icon:'clock', title:'虚幻引擎发展概述', desc:'认识实时 3D，以及 UE4 到 UE5 的工作方式变化。',
    blocks:[['实时 3D 能做什么','实时引擎在运行时生成画面，并响应玩家行动。游戏、建筑漫游、虚拟制作和数字展览都可以共享场景、材质、动画和交互工具。'],['从 UE4 到 UE5','Epic Games 于 2014 年发布 UE4，并于 2022 年 4 月发布 UE5。UE5 带来了 Nanite 与 Lumen 等系统，分别面向虚拟化几何体和动态间接照明及反射。'],['按作品选择工具','可行走展厅先关注碰撞、导航与实时性能。预渲染的镜头短片可优先学习 Sequencer，用轨道控制镜头、动画和时间。']],
    practice:'各找一个游戏、建筑漫游或虚拟制作用例，写出它需要即时响应的操作，以及可以提前制作的资产。', link:'https://www.unrealengine.com/blog/unreal-engine-5-is-now-available'
  },
  {
    id:'install', stage:1, icon:'download', title:'安装与新建项目', desc:'选择引擎版本，运行第一个教学工程。',
    blocks:[['安装并选定版本','通过 Epic Games Launcher 的 Unreal Engine 页面安装课程指定的版本。查看该版本的硬件与渲染特性要求，并为引擎、项目和缓存预留磁盘空间。'],['用模板验证运行','新建 Games 下的 Third Person 项目，选择 Blueprint。第一次打开时等待着色器编译，再点击 Play 测试角色移动、视角与跳跃。'],['升级前先复制','同组学生尽量统一引擎版本、插件和目标平台。迁移前备份整个项目，单独验证旧资产、插件与打包流程。入门练习先用小场景并按设备表现调整可扩展性设置。']],
    practice:'创建 Third Person 项目，按 Play，移动到三个不同位置并截图。记录引擎版本与项目保存目录。', link:'hardware-and-software-specifications-for-unreal-engine'
  },
  {
    id:'editor', stage:1, icon:'layout', title:'编辑器界面与操作', desc:'在视口、场景大纲、细节与内容浏览器之间切换。',
    blocks:[['从视口观察空间','在透视视口中按住鼠标右键配合 WASD 移动视角。选中物体后可在视口中按 F 聚焦，建立观察尺度。'],['从大纲找到对象','Outliner（大纲）列出当前关卡中的对象。点选后，在 Details（细节）查看 Transform、材质或组件属性。W、E、R 可分别切换移动、旋转、缩放工具，快捷键可能因配置而异。'],['区分资产与场景实例','在 Content Browser（内容浏览器）中组织模型、材质、蓝图和关卡。将资产拖入视口创建实例，再用 Details 修改该实例的属性。']],
    practice:'放置一个立方体，将它命名为展示台，移动、旋转并缩放。分别截图标出视口、场景大纲、细节和内容浏览器。', link:'unreal-editor-interface', lab:'editor'
  },
  {
    id:'concepts', stage:1, icon:'cube', title:'核心概念：关卡、Actor 与组件', desc:'理解素材、实例与行为的关系。',
    blocks:[['Level 对应场景','Level（关卡）保存场景布置。墙体、灯光、摄像机和展品都可作为 Actor 放入关卡。'],['组件为 Actor 提供能力','一个可互动展品 Actor 可以同时拥有显示外形的 Static Mesh Component 和判断玩家是否靠近的 Box Collision Component。'],['蓝图类允许复用','在蓝图类中定义展品的外观与交互，将多个实例放入关卡并给各自的展品名称和介绍赋值。调整公用蓝图结构后，所有实例可共享更新。']],
    practice:'在纸上画出展厅关卡和三个展品 Actor。为每个展品标记负责显示、触发与反馈的组件或逻辑。', link:'actors-in-unreal-engine'
  },
  {
    id:'level', stage:2, icon:'box', title:'搭建关卡与场景', desc:'从灰盒布局走到可测试的参观动线。',
    blocks:[['先建立尺度','UE 的默认长度单位是厘米。用简单几何体搭出入口、路线与展台，再放入玩家角色对照高度、门洞和展品视线。'],['让设计参数可复用','用网格吸附统一墙体和展台的定位。需要重复使用的模型保持枢轴一致，导入时先检查单位、朝向、材质槽和碰撞。'],['按完整路线试玩','从 Player Start 出发，走到展品再回到出口。检查门洞、台阶、地面碰撞，以及是否有遮挡展品或卡住玩家的局部。']],
    practice:'搭出一个入口、一个展台和一个出口。用 Play 录制 20 秒从入口到展品的路线。', link:'level-editor-in-unreal-engine', lab:'hall'
  },
  {
    id:'material', stage:2, icon:'swatch', title:'材质与贴图', desc:'拖动参数，观察青铜表面高光的变化。',
    blocks:[['认识 PBR 输入','Base Color 控制基础颜色，Metallic 描述金属属性，Roughness 控制反射的粗糙程度，Normal 提供细节法线。制作青铜时，可通过遮罩区分裸露金属与氧化区域。'],['检查贴图的色彩空间','Base Color 一般按颜色贴图导入。粗糙度、金属度等数据贴图通常关闭 sRGB，法线贴图使用合适的法线压缩设置。'],['建立材质实例','在主材质中公开可调参数，为不同展品创建 Material Instance。对照环境光与展台位置修改粗糙度，记录最终参数。']],
    practice:'用同一个模型做低粗糙度和高粗糙度两个版本。固定相机与光照，截图说明反射对比。', link:'physically-based-materials-in-unreal-engine', lab:'material'
  },
  {
    id:'lighting', stage:2, icon:'sun', title:'光照、Lumen 与渲染', desc:'调试主光和补光，理解展品可读性。',
    blocks:[['为展品设计主光','主光突出轮廓与特征，补光让暗面保留细节。展墙过亮时会争夺注意力，先调展品与背景之间的明暗关系。'],['理解两项 UE5 技术','Lumen 负责动态全局光照与反射。Nanite 是虚拟化几何体系统。它们解决不同的渲染问题，有各自的版本、平台与内容限制。'],['曝光也会改变观看效果','编辑器截图可能受自动曝光与后期处理影响。做照明对比时固定相机和曝光设置，关注画面亮度、阴影与运行表现。']],
    practice:'在同一展品上测试正打光和侧打光，固定曝光，标记两种方案的悬浮感、质感和轮廓可识别度。', link:'lumen-global-illumination-and-reflections-in-unreal-engine', lab:'lighting'
  },
  {
    id:'blueprint', stage:3, icon:'nodes', title:'蓝图可视化脚本', desc:'点选条件，观察事件与分支如何执行。',
    blocks:[['从事件读起','事件是执行入口。On Component Begin Overlap 可用于检测符合碰撞设置的对象进入触发区。白色执行连线表示执行次序，数据引脚传递变量值或对象。'],['把交互条件画出来','例：玩家按下交互键，读取是否在展台范围内，通过 Branch 判断。条件为真时显示说明，为假时提示靠近。'],['按路径排查','先确认事件收到，再检查条件及对象引用。可用 Print String 或断点验证中间步骤；测试进出触发区、按键重复和界面关闭。']],
    practice:'为展品入口制作一个触发体积。先用 Print String 验证进入和离开，再把文字反馈替换成展品介绍界面。', link:'blueprints-visual-scripting-in-unreal-engine', lab:'blueprint'
  },
  {
    id:'firstgame', stage:3, icon:'play', title:'制作第一个小游戏', desc:'把收集、计分和通关连成完整闭环。',
    blocks:[['定义最小玩法','在第三人称模板中放三件可收集物。玩家碰到它们会加分，全部收集后出口才打开。先用占位模型和文字完成一轮。'],['拆成可测试的逻辑','收集物检测玩家、调用计分逻辑、关闭自身碰撞并销毁或隐藏。集中记录总分，在界面显示当前数量，出口根据计数决定是否开放。'],['测试异常顺序','验证重复进入、逆序收集以及重新开始。计分应和实际收集物数量一致，每个收集物只触发一次。']],
    practice:'制作三件收集物与一扇出口，录制完整通关过程，额外记录一次未集齐时触碰出口的结果。', link:'blueprints-visual-scripting-in-unreal-engine', lab:'game'
  },
  {
    id:'character', stage:3, icon:'person', title:'角色、骨骼与动画', desc:'从角色控制过渡到速度驱动的姿态变化。',
    blocks:[['先认清资产组成','Skeletal Mesh（骨骼网格体）会随骨骼姿态变形。Animation Sequence（动画序列）保存一段动作。Animation Blueprint（动画蓝图）在运行时控制最终姿态。'],['用速度驱动状态','以 Speed 控制待机和移动切换，并用 Blend Space 做连续混合。起跳和落地可用角色是否处于空中的状态驱动。'],['换角色前检查骨架','跨骨架复用动作时，用 IK Rig 和 IK Retargeter 检查映射与姿态。优先观察脚底滑动、地面高度、手臂方向和根骨骼运动。']],
    practice:'在第三人称角色中查看动画蓝图，记录空闲、奔跑和跳跃的切换条件。', link:'animation-blueprints-in-unreal-engine'
  },
  {
    id:'ui-vfx', stage:3, icon:'layers', title:'UMG 界面与 Niagara 特效', desc:'用轻量界面解释展品，用特效引导视线。',
    blocks:[['把界面信息放在合适的时机','UMG 的 Widget Blueprint 可组织标题、介绍、图像与关闭按钮。展品详情打开时明确输入焦点，关闭后恢复角色控制。'],['为不同屏幕准备布局','从锚点、对齐和尺寸开始，确认文字有足够对比度，并用至少两种宽高比检查信息遮挡。'],['让粒子服务于交互','Niagara 中可以通过 System 管理一个或多个 Emitter。用少量粒子提示展品被激活，再观察透明叠加和粒子数量对画面及性能的影响。']],
    practice:'制作一个展品信息组件，包括展品名、一段介绍、图片和关闭按钮。通过一次触发打开，再关闭并继续行走。', link:'umg-ui-designer-quick-start-guide-in-unreal-engine', lab:'blueprint'
  },
  {
    id:'cpp', stage:4, icon:'code', title:'C++ 与蓝图协作', desc:'认识编辑器可见的属性和函数怎样来自 C++。',
    blocks:[['什么时候需要 C++','小型展厅可以从蓝图起步。项目规模扩大后，可以把需要共用、单元测试或性能分析的核心规则沉到 C++，再给蓝图暴露易于调整的入口。'],['理解暴露接口','UPROPERTY 用于接入 Unreal 的反射系统，可配合指定标记决定编辑器与蓝图访问方式。UFUNCTION 可将函数加入反射系统，使用 BlueprintCallable 时允许蓝图调用。'],['安装与版本匹配的工具链','创建 C++ 示例前，根据 UE 版本配置支持的编译器和 SDK。第一次验证从新建最小 Actor 到编译完成、放入关卡并在运行时产生输出。']],
    practice:'写一份蓝图与 C++ 的分工方案。示例：C++ 管理互动状态和数据结构，蓝图调整展品提示、音效和动画。', link:'programming-with-cplusplus-in-unreal-engine'
  },
  {
    id:'optimize', stage:4, icon:'gauge', title:'性能优化与打包', desc:'用数据找瓶颈，让作品在目标机器上跑起来。',
    blocks:[['先测量帧耗时','在固定场景与行走路线中使用 stat unit 观察 Game、Draw 与 GPU 等耗时。60 FPS 对应每帧约 16.7 毫秒。先辨认主要瓶颈，再调整光照、材质、模型或蓝图。'],['优化时只改一个变量','记录分辨率、场景和测试条件。每次只改一项设置，再走同一条路对比帧耗时与画面，避免把画质变化和性能变化混在一起。'],['验证打包后的版本','设置 Game Default Map，并按目标平台检查依赖及打包配置。先打 Development 包便于调试，目标设备实测启动、入口、交互、音频与退出。']],
    practice:'对同一演示场景记录两次帧耗时，说明你调整了哪项设置。打包后在另一台符合目标要求的电脑上验证。', link:'packaging-your-project', lab:'performance'
  },
  {
    id:'pitfalls', stage:4, icon:'tool', title:'常见问题与排查', desc:'定位黑屏、穿模、按键无响应与贴图异常。',
    blocks:[['开机黑屏或进错图','判断问题出现在编辑器 Play、Standalone 还是打包版。验证启动关卡、Player Start、角色控制与加载日志，逐项排除。'],['碰撞或交互异常','先单独验证碰撞体大小、通道和 Generate Overlap Events，然后检查事件能否到达蓝图。Enhanced Input 项目要确认 Mapping Context 已应用。'],['贴图异常或模型比例不对','先在 Static Mesh Editor 检查材质槽与 UV，再检查贴图引用、导入单位、轴向和法线。将模型与 100 厘米参照物放在同一关卡比对。']],
    practice:'选择一个遇到过的问题，写下触发条件、可能原因、验证步骤和修复结果。保留修改前后的对照图。', link:'testing-and-optimizing-your-content'
  },
  {
    id:'ai', stage:5, icon:'spark', title:'AIGC 与虚幻引擎结合', desc:'把概念图、辅助脚本与可用游戏资产连起来。',
    blocks:[['用 AIGC 发散视觉方向','可先生成空间氛围、色彩和光影对照图。导入 UE 的仍然需要经过处理的模型、贴图或音频。把草图当成视觉目标，并标记它可能无法直接实现的部分。'],['生成资产后做制作检查','用同一方向光查看几何破面和材质，检查顶点数、UV、枢轴、碰撞和材质槽。文化展陈内容需核对年代、器形、来源和可公开使用的授权。'],['让代码助手生成可验证的步骤','写清 UE 版本、已有蓝图或插件、目标效果与验证方法。先在小测试关卡中验证节点名、类型和运行结果，再合入主工程。']],
    practice:'为展厅生成两张风格对照图，选一张并整理成可执行的布景清单，包括材质、灯光、镜头及需核实的文化信息。', link:'working-with-content-in-unreal-engine'
  },
  {
    id:'hall', stage:5, icon:'landmark', title:'数字展厅设计', desc:'用三星堆主题串起参观动线、展品和交互。',
    blocks:[['从参观任务反推空间','为观众设计三个可执行目标：找到主展品、读懂一条信息、返回入口或出口。展台位置和导视优先服务这三个任务。'],['给展品做可复用蓝图','为展品设置名称、说明、缩略图变量。接近时出现操作提示，打开介绍后可以关闭并恢复控制。每件展品采用一致的交互。'],['区分设计示意与实际史料','本课青铜面具图片为概念场景。正式展陈时记录藏品图像来源、授权、尺寸、出土或馆藏信息，并将可考证描述与设计推演明确标注。']],
    practice:'制作“一间厅、一件展品、一次互动”的原型。提交参观路线图、展品信息板、蓝图截图和 30 秒完整试玩。', link:'level-editor-in-unreal-engine', lab:'hall'
  },
  {
    id:'quiz', stage:5, icon:'check', title:'学习自测', desc:'用五道题检查建模、光照、脚本与打包知识。',
    blocks:[['建议先独立答题','每题选择一个选项。交卷后可看解释，按需要返回对应章节复习。答完后再把相关概念用到自己的展品上。']],
    practice:'把首次答错的概念写进学习记录，并用原型中的图或测试结果解释一次。', link:'get-started', lab:'quiz'
  }
];
