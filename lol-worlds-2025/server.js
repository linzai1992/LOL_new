const express = require('express');
const path = require('path');
const mimeTypes = require('mime-types');

const app = express();
const PORT = process.env.PORT || 8004;

// 静态文件服务 - 设置正确的MIME类型并禁用缓存
app.use(express.static('.', {
    setHeaders: (res, filePath) => {
        const mimeType = mimeTypes.lookup(filePath);
        if (mimeType) {
            res.setHeader('Content-Type', mimeType);
        }
        
        // 禁用CSS和JS文件的缓存
        if (filePath.endsWith('.css') || filePath.endsWith('.js')) {
            res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
            res.setHeader('Pragma', 'no-cache');
            res.setHeader('Expires', '0');
        }
    }
}));

// 主页路由
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 健康检查路由
app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        service: '2025英雄联盟全球总决赛S15赛程看板',
        tournament: 'Worlds 2025 S15',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        location: '中国 - 北京/上海/成都'
    });
});

// API路由 - 获取2025年赛程数据
app.get('/api/schedule', (req, res) => {
    const scheduleData = {
        tournament: '2025英雄联盟全球总决赛',
        season: 'S15',
        year: 2025,
        status: 'upcoming',
        totalTeams: 17,
        prizePool: '$2,225,000',
        locations: ['北京', '上海', '成都'],
        phases: [
            {
                name: '入围赛',
                date: '2025-10-14',
                venue: '北京智慧电竞赛事中心',
                format: 'BO5',
                description: 'LPL第四种子 vs LCK第四种子',
                status: 'upcoming'
            },
            {
                name: '瑞士轮阶段',
                dateRange: '2025-10-15 至 2025-10-25',
                venue: '北京智慧电竞赛事中心',
                format: '16支队伍瑞士轮制',
                description: '16强争夺8个淘汰赛席位',
                status: 'upcoming'
            },
            {
                name: '八强淘汰赛',
                dateRange: '2025-10-28 至 2025-10-31',
                venue: '上海梅赛德斯-奔驰文化中心',
                format: 'BO5单败淘汰',
                description: '8支队伍争夺4强席位',
                status: 'upcoming'
            },
            {
                name: '四强半决赛',
                dateRange: '2025-11-01 至 2025-11-02',
                venue: '上海梅赛德斯-奔驰文化中心',
                format: 'BO5单败淘汰',
                description: '4支队伍争夺总决赛席位',
                status: 'upcoming'
            },
            {
                name: '总决赛',
                date: '2025-11-09',
                venue: '成都东安湖体育公园多功能体育馆',
                format: 'BO5冠军决战',
                description: '2支队伍争夺S15世界冠军',
                status: 'final'
            }
        ],
        venues: [
            {
                city: '北京',
                name: '北京智慧电竞赛事中心',
                events: ['入围赛', '瑞士轮'],
                capacity: '专业电竞场馆'
            },
            {
                city: '上海',
                name: '梅赛德斯-奔驰文化中心',
                events: ['八强赛', '半决赛'],
                capacity: '18,000人'
            },
            {
                city: '成都',
                name: '东安湖体育公园多功能体育馆',
                events: ['总决赛'],
                capacity: '专业体育场馆'
            }
        ],
        regions: {
            LPL: {
                name: '中国大陆',
                flag: '🇨🇳',
                slots: 4,
                description: '3基础+1季中表现',
                teams: ['BLG', '待定', '待定', '待定']
            },
            LCK: {
                name: '韩国',
                flag: '🇰🇷',
                slots: 4,
                description: '3基础+1季中冠军',
                teams: ['待定', '待定', '待定', '待定']
            },
            LCP: {
                name: '太平洋',
                flag: '🌏',
                slots: 3,
                description: '3个席位',
                teams: ['PSG Talon', 'CFO (中信飞牡蛎)', 'TSW']
            },
            LEC: {
                name: '欧洲',
                flag: '🇪🇺',
                slots: 3,
                description: '3个席位',
                teams: ['G2 Esports', 'MAD Lions', '待定']
            },
            LTA: {
                name: '美洲',
                flag: '🌎',
                slots: 3,
                description: '3个席位',
                teams: ['FlyQuest', 'VIVO Keyd Stars', '待定']
            }
        },
        tickets: [
            {
                event: '北京站 - 瑞士轮',
                dates: '10月15日-25日',
                venue: '北京智慧电竞赛事中心',
                prices: {
                    'tier1': '¥488',
                    'tier2': '¥388'
                },
                saleDate: '9月19日 10:00',
                notes: '实名制购票，不得转售'
            },
            {
                event: '上海站 - 淘汰赛',
                dates: '10月28日-11月2日',
                venue: '梅赛德斯-奔驰文化中心',
                prices: {
                    'vip': '¥1,788',
                    'tier1': '¥1,388',
                    'tier2': '¥1,188',
                    'tier3': '¥888'
                },
                saleDate: '10月3日 11:00',
                notes: '每人限购2张'
            },
            {
                event: '成都站 - 总决赛',
                dates: '11月9日',
                venue: '东安湖体育公园',
                prices: {
                    'vip': '待公布',
                    'general': '票价信息即将公布'
                },
                saleDate: '待公布',
                notes: '最高规格体验'
            }
        ],
        champions: [
            { year: 2025, team: 'S15', status: '待定' },
            { year: 2024, team: 'T1' },
            { year: 2023, team: 'T1' },
            { year: 2022, team: 'DRX' },
            { year: 2021, team: 'EDG' },
            { year: 2020, team: 'DWG' },
            { year: 2019, team: 'FPX' },
            { year: 2018, team: 'IG' }
        ],
        chinaHistory: [
            {
                year: 2025,
                season: 'S15',
                cities: '北京/上海/成都',
                status: 'upcoming'
            },
            {
                year: 2020,
                season: 'S10',
                cities: '上海',
                champion: 'DWG',
                note: '疫情特殊举办'
            },
            {
                year: 2017,
                season: 'S7',
                cities: '北京鸟巢',
                champion: 'SSG'
            }
        ],
        countdown: {
            target: '2025-10-14T00:00:00+08:00',
            description: '距离S15开始'
        },
        lastUpdated: new Date().toISOString(),
        source: '官方数据 + 公开信息整理'
    };
    
    res.json(scheduleData);
});

// API路由 - 获取直播状态信息
app.get('/api/live-status', (req, res) => {
    const now = new Date();
    const tournamentStart = new Date('2025-10-14T18:00:00+08:00');
    const tournamentEnd = new Date('2025-11-09T23:00:00+08:00');
    const isLive = now >= tournamentStart && now <= tournamentEnd;
    
    res.json({
        isLive,
        status: isLive ? 'live' : (now < tournamentStart ? 'upcoming' : 'ended'),
        currentPhase: isLive ? getCurrentPhase(now) : null,
        onlineViewers: Math.floor(125000 + Math.random() * 50000),
        streamingPlatforms: {
            official: {
                lolesports: 'https://lolesports.com/live',
                twitch: 'https://www.twitch.tv/riotgames',
                youtube: 'https://www.youtube.com/riotgames'
            },
            chinese: {
                tencent: 'https://lpl.qq.com/es/live.shtml',
                huya: 'https://www.huya.com/lpl',
                douyu: 'https://www.douyu.com/lpl'
            },
            international: {
                english: 'https://www.twitch.tv/riotgames',
                korean: 'https://www.twitch.tv/riotgameskr',
                japanese: 'https://www.twitch.tv/riotgamesjp'
            }
        },
        todaySchedule: getTodayMatches(now),
        features: [
            { name: '多视角观看', description: '选手第一视角、导播视角任意切换' },
            { name: '实时数据', description: '经济差距、装备对比、伤害统计' },
            { name: '弹幕互动', description: '与全球观众实时交流讨论' },
            { name: '预测系统', description: '比赛结果预测，赢取积分奖励' }
        ]
    });
});

function getCurrentPhase(now) {
    const phases = [
        { start: '2025-10-14', end: '2025-10-14', name: '入围赛' },
        { start: '2025-10-15', end: '2025-10-25', name: '瑞士轮' },
        { start: '2025-10-28', end: '2025-10-31', name: '八强赛' },
        { start: '2025-11-01', end: '2025-11-02', name: '半决赛' },
        { start: '2025-11-09', end: '2025-11-09', name: '总决赛' }
    ];
    
    const currentDate = now.toISOString().split('T')[0];
    const currentPhase = phases.find(phase => 
        currentDate >= phase.start && currentDate <= phase.end
    );
    
    return currentPhase ? currentPhase.name : '休赛日';
}

function getTodayMatches(now) {
    // 模拟今日比赛数据
    const todayMatches = [
        {
            time: '18:00',
            teams: '入围赛：LPL #4 vs LCK #4',
            format: 'BO5 对决',
            status: 'upcoming'
        },
        {
            time: '21:00',
            teams: '赛后分析和采访',
            format: '官方节目',
            status: 'scheduled'
        }
    ];
    
    return todayMatches;
}

// API路由 - 获取聊天消息
app.get('/api/chat-messages', (req, res) => {
    const simulatedMessages = [
        { username: '电竞迷2025', message: 'S15终于要开始了！期待中国队伍的表现！', timestamp: new Date(Date.now() - 60000) },
        { username: 'LOL老玩家', message: '成都总决赛一定要去现场看！', timestamp: new Date(Date.now() - 45000) },
        { username: 'BLG粉丝', message: 'BLG冲冲冲！今年就是夺冠年！', timestamp: new Date(Date.now() - 30000) },
        { username: 'S15观众', message: '这个赛程安排太合理了', timestamp: new Date(Date.now() - 15000) },
        { username: '成都观众', message: '门票已经抢到了，现场见！', timestamp: new Date() }
    ];
    
    res.json({
        messages: simulatedMessages,
        onlineCount: Math.floor(125000 + Math.random() * 50000)
    });
});

// API路由 - 获取观赛统计
app.get('/api/viewing-stats', (req, res) => {
    res.json({
        totalViewers: Math.floor(2500000 + Math.random() * 500000),
        peakViewers: 3200000,
        platforms: {
            official: Math.floor(800000 + Math.random() * 200000),
            chinese: Math.floor(1500000 + Math.random() * 300000),
            international: Math.floor(200000 + Math.random() * 100000)
        },
        regions: {
            china: '65%',
            korea: '15%',
            europe: '8%',
            americas: '7%',
            others: '5%'
        },
        engagement: {
            chatMessages: Math.floor(50000 + Math.random() * 10000),
            predictions: Math.floor(25000 + Math.random() * 5000),
            shares: Math.floor(15000 + Math.random() * 3000)
        }
    });
});

// API路由 - 获取倒计时信息
app.get('/api/countdown', (req, res) => {
    const now = new Date();
    const tournamentStart = new Date('2025-10-14T00:00:00+08:00');
    const timeDiff = tournamentStart - now;
    
    if (timeDiff > 0) {
        const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
        
        res.json({
            countdown: {
                days,
                hours,
                minutes,
                seconds,
                totalMs: timeDiff,
                message: `距离2025英雄联盟全球总决赛S15还有 ${days}天 ${hours}小时 ${minutes}分钟`
            },
            started: false
        });
    } else {
        res.json({
            countdown: null,
            started: true,
            message: '2025英雄联盟全球总决赛S15正在进行中！'
        });
    }
});

// 404处理
app.use((req, res) => {
    res.status(404).send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>404 - 页面未找到</title>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
                body { 
                    font-family: 'Noto Sans SC', sans-serif; 
                    background: linear-gradient(45deg, #0a0e1a, #1e2328);
                    color: white; 
                    text-align: center; 
                    padding: 100px 20px;
                    margin: 0;
                    min-height: 100vh;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                }
                h1 { 
                    color: #c89b3c; 
                    font-size: 5rem;
                    font-family: 'Orbitron', monospace;
                    margin-bottom: 1rem;
                    text-shadow: 0 0 20px rgba(200, 155, 60, 0.6);
                }
                h2 {
                    color: #f0e6d2;
                    margin-bottom: 2rem;
                }
                p {
                    color: #cdbe91;
                    margin-bottom: 2rem;
                    font-size: 1.1rem;
                }
                a { 
                    color: #c89b3c; 
                    text-decoration: none;
                    background: rgba(200, 155, 60, 0.2);
                    padding: 1rem 2rem;
                    border-radius: 10px;
                    border: 2px solid #c89b3c;
                    font-weight: bold;
                    transition: all 0.3s ease;
                }
                a:hover { 
                    background: rgba(200, 155, 60, 0.4);
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(200, 155, 60, 0.4);
                }
                .trophy {
                    font-size: 3rem;
                    margin-bottom: 2rem;
                    animation: bounce 2s ease-in-out infinite;
                }
                @keyframes bounce {
                    0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
                    40% { transform: translateY(-10px); }
                    60% { transform: translateY(-5px); }
                }
            </style>
        </head>
        <body>
            <div class="trophy">🏆</div>
            <h1>404</h1>
            <h2>页面未找到</h2>
            <p>抱歉，您访问的页面不存在。<br>可能是比赛还未开始，或者链接有误。</p>
            <a href="/">返回S15赛程首页</a>
        </body>
        </html>
    `);
});

// 启动服务器
app.listen(PORT, () => {
    console.log('🏆 ======================================');
    console.log('🎮 2025英雄联盟全球总决赛S15赛程看板');
    console.log('🏆 ======================================');
    console.log(`📱 Local: http://localhost:${PORT}`);
    console.log(`🌐 Server started at ${new Date().toLocaleString('zh-CN')}`);
    console.log(`⚡ Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log('📍 Tournament Locations: 北京 | 上海 | 成都');
    console.log('🗓️  Tournament Date: 2025年10月14日 - 11月9日');
    console.log('🏆 ======================================');
});

// 优雅关闭
process.on('SIGINT', () => {
    console.log('\n🛑 正在关闭S15赛程服务器...');
    process.exit(0);
});

process.on('SIGTERM', () => {
    console.log('🛑 收到终止信号，正在关闭S15赛程服务器...');
    process.exit(0);
});

// 错误处理
process.on('uncaughtException', (error) => {
    console.error('🚨 未捕获的异常:', error);
    process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('🚨 未处理的Promise拒绝:', reason);
});