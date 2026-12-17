// 兼容file://普通脚本：所有内容先放进 IIFE，避免全局变量冲突。
(() => {
var hardware = [
  {name:'ESP32', category:'WIRELESS MCU', status:'已实践', description:'常见的 Wi-Fi / 蓝牙微控制器开发板，是物联网和嵌入式实验的入口。', features:'Wi-Fi · Bluetooth · GPIO', practice:'已接触开发板和 Arduino 生态；具体项目待补充。', next:'继续探索 GPIO、串口和网络通信。', icon:'board'},
  {name:'ESP32-CAM', category:'CAMERA MODULE', status:'计划探索', description:'带摄像头接口的 ESP32 系列开发板，适合探索图像采集与联网。', features:'Camera · Wi-Fi · Embedded', practice:'实践记录待补充。', next:'探索摄像头接线与基础图像采集。', icon:'camera'},
  {name:'BW16 KIT V1.2', category:'DEVELOPMENT KIT', status:'已实践', description:'无线开发板，已进行开发环境、固件编译及烧录相关探索。', features:'Wireless · Arduino · Firmware', practice:'接触开发环境配置、串口识别与固件编译烧录。', next:'继续梳理工具链和程序执行过程。', icon:'board'},
  {name:'Cardputer ADV', category:'M5STACK / HANDHELD', status:'研究中', description:'便携式开发设备，将屏幕、键盘和嵌入式系统结合在一起。', features:'Display · Keyboard · Portable', practice:'设备使用与具体实践记录待补充。', next:'探索设备功能及应用开发。', icon:'handheld'},
  {name:'Flipper Zero', category:'MULTI-TOOL', status:'研究中', description:'便携式多功能电子设备，适合在授权场景下了解无线与硬件交互。', features:'RF · NFC · Hardware', practice:'设备体验与具体实验记录待补充。', next:'在授权环境下学习设备与协议基础。', icon:'flipper'}
];
var projects = [
  {name:'LifeFlow', index:'01', status:'开发中', label:'APP / APPLICATION', description:'围绕生活管理的应用项目，已有开发和 Android 构建实践；具体功能与版本记录待核实补充。', tags:['Vue 3','Vite','Capacitor','Android'], detail:'涉及 Vue 3、Vite、Capacitor、Android SDK 与 Gradle。具体功能、版本与发布状态尚待核实，避免将构建成果误写为公开发布。'},
  {name:'AI Bridge', index:'02', status:'规划中', label:'IDEA / COLLABORATION', description:'探索 ChatGPT 桌面版与 WorkBuddy 之间任务交互和协作的可能性。', tags:['Desktop','Integration','Research'], detail:'目前处于规划和技术研究阶段，功能、实现方案及可行性尚未确定。'},
  {name:'Arduino / 嵌入式', index:'03', status:'研究中', label:'EMBEDDED / EXPLORATION', description:'从开发板支持包、第三方依赖到固件编译与烧录，逐步理解工具链。', tags:['Arduino','ESP32','BW16','C/C++'], detail:'已接触 Arduino IDE、BW16 开发环境和固件编译烧录。Cardputer ADV 相关具体实践待补充。'},
  {name:'青年诗词网', index:'04', status:'开发中', label:'WEB / PRACTICE', description:'围绕网页结构和页面展示的前端练习，具体功能与托管状态待确认。', tags:['HTML','CSS','JavaScript','GitHub Pages'], detail:'已接触 HTML 页面结构；CSS、JavaScript 的具体使用以及 GitHub Pages 发布情况待核实，标签表示拟关注技术，不代表已经实现。'}
];
var tech = [
  {number:'01',title:'Programming',subtitle:'编程语言',items:['C','C++','JavaScript','Python']},
  {number:'02',title:'Frontend',subtitle:'前端开发',items:['HTML','CSS','Vue','Vite']},
  {number:'03',title:'Embedded',subtitle:'嵌入式',items:['Arduino','ESP32','SDK','固件']},
  {number:'04',title:'Network',subtitle:'网络工程',items:['TCP/IP','网络工程']},
  {number:'05',title:'Security',subtitle:'信息安全',items:['安全基础','CTF']},
  {number:'06',title:'Engineering',subtitle:'工程工具',items:['Git','GitHub','Gradle','npm','API','依赖管理']}
];
window.HEXLAB = { hardware, projects, tech };
})();
