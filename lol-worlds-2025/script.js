// 2025英雄联盟全球总决赛S15赛程看板 - JavaScript交互
document.addEventListener('DOMContentLoaded', function() {
    // 平滑滚动导航
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 移除所有active类
            navLinks.forEach(nav => nav.classList.remove('active'));
            // 添加active类到当前链接
            this.classList.add('active');
            
            // 获取目标部分
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // 滚动时更新活跃导航
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.pageYOffset + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
    
    // 主横幅交互效果
    const mainBanner = document.querySelector('.main-banner');
    if (mainBanner) {
        mainBanner.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.boxShadow = '0 20px 50px rgba(200, 155, 60, 0.6)';
        });
        
        mainBanner.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '0 15px 40px rgba(200, 155, 60, 0.4)';
        });
    }
    
    // 卡片悬停效果增强
    const cards = document.querySelectorAll('.phase-card, .venue-card, .region, .champion-year, .ticket-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            const isUpcoming = this.classList.contains('upcoming');
            const baseTransform = isUpcoming ? 'scale(1.05)' : 'translateY(0) scale(1)';
            this.style.transform = baseTransform;
        });
    });
    
    // 队伍项目点击效果
    const teamItems = document.querySelectorAll('.team-item');
    teamItems.forEach(item => {
        item.addEventListener('click', function() {
            // 创建点击波纹效果
            const ripple = document.createElement('div');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            
            ripple.classList.add('ripple');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: radial-gradient(circle, rgba(200, 155, 60, 0.6) 0%, transparent 70%);
                transform: scale(0);
                animation: rippleEffect 0.8s linear;
                pointer-events: none;
                width: ${size}px;
                height: ${size}px;
                left: 50%;
                top: 50%;
                margin-left: -${size/2}px;
                margin-top: -${size/2}px;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 800);
        });
    });
    
    // 场馆卡片特效
    const venueCards = document.querySelectorAll('.venue-card');
    venueCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const events = this.querySelectorAll('.venue-event');
            events.forEach((event, index) => {
                setTimeout(() => {
                    event.style.transform = 'translateX(10px)';
                    event.style.background = 'rgba(200, 155, 60, 0.3)';
                }, index * 100);
            });
        });
        
        card.addEventListener('mouseleave', function() {
            const events = this.querySelectorAll('.venue-event');
            events.forEach(event => {
                event.style.transform = 'translateX(0)';
                event.style.background = '';
            });
        });
    });
    
    // 购票卡片倒计时效果 (模拟)
    const ticketCards = document.querySelectorAll('.ticket-card');
    ticketCards.forEach((card, index) => {
        const saleDate = card.querySelector('.ticket-sale');
        if (saleDate && saleDate.textContent.includes('9月19日')) {
            // 为演示添加"即将开售"动画
            setInterval(() => {
                saleDate.style.color = saleDate.style.color === 'rgb(200, 155, 60)' ? '#cdbe91' : '#c89b3c';
            }, 1000);
        }
    });
    
    // 直播功能交互
    initializeLiveFeatures();
    
    // 添加CSS动画样式
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rippleEffect {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .fade-in-up {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s ease;
        }
        
        .fade-in-up.visible {
            opacity: 1;
            transform: translateY(0);
        }
        
        .glow-pulse {
            animation: glowPulse 2s ease-in-out infinite;
        }
        
        @keyframes glowPulse {
            0%, 100% {
                box-shadow: 0 0 5px rgba(200, 155, 60, 0.3);
            }
            50% {
                box-shadow: 0 0 20px rgba(200, 155, 60, 0.8), 0 0 30px rgba(200, 155, 60, 0.4);
            }
        }
        
        .shake {
            animation: shake 0.5s ease-in-out;
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(style);
    
    // 滚动动画观察器
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // 为特殊元素添加额外效果
                if (entry.target.classList.contains('final-venue') || 
                    entry.target.classList.contains('final-ticket')) {
                    setTimeout(() => {
                        entry.target.classList.add('glow-pulse');
                    }, 500);
                }
            }
        });
    }, observerOptions);
    
    // 为所有需要动画的元素添加观察
    const animateElements = document.querySelectorAll('.phase-card, .venue-card, .region, .champion-year, .ticket-card, .total-teams');
    animateElements.forEach(el => {
        el.classList.add('fade-in-up');
        observer.observe(el);
    });
    
    // 实时时间更新
    function updateTime() {
        const now = new Date();
        const timeString = now.toLocaleString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        
        const timeElements = document.querySelectorAll('.live-time');
        timeElements.forEach(el => {
            el.textContent = timeString;
        });
    }
    
    // 每秒更新时间
    setInterval(updateTime, 1000);
    updateTime();
    
    // 键盘导航支持
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
            e.preventDefault();
            const currentActive = document.querySelector('.nav-link.active');
            const navLinksArray = Array.from(navLinks);
            const currentIndex = navLinksArray.indexOf(currentActive);
            
            let nextIndex;
            if (e.key === 'ArrowUp') {
                nextIndex = currentIndex > 0 ? currentIndex - 1 : navLinksArray.length - 1;
            } else {
                nextIndex = currentIndex < navLinksArray.length - 1 ? currentIndex + 1 : 0;
            }
            
            navLinksArray[nextIndex].click();
        }
        
        // ESC键回到顶部
        if (e.key === 'Escape') {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            navLinks.forEach(link => link.classList.remove('active'));
            navLinks[0].classList.add('active');
        }
    });
    
    // 2025特殊效果：新年倒计时
    function addNewYearCountdown() {
        const now = new Date();
        const tournamentStart = new Date('2025-10-14T00:00:00+08:00');
        const timeDiff = tournamentStart - now;
        
        if (timeDiff > 0) {
            const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
            
            // 在主横幅中添加倒计时
            const bannerInfo = document.querySelector('.banner-info');
            let countdown = document.querySelector('.tournament-countdown');
            
            if (!countdown) {
                countdown = document.createElement('div');
                countdown.className = 'tournament-countdown';
                countdown.style.cssText = `
                    background: rgba(200, 155, 60, 0.2);
                    border: 2px solid #c89b3c;
                    border-radius: 10px;
                    padding: 1rem;
                    margin-top: 1rem;
                    text-align: center;
                    font-family: 'Orbitron', monospace;
                    font-weight: bold;
                    color: #c89b3c;
                `;
                bannerInfo.appendChild(countdown);
            }
            
            countdown.innerHTML = `
                <div style="font-size: 0.9rem; margin-bottom: 0.5rem;">距离S15开始还有</div>
                <div style="font-size: 1.3rem;">${days}天 ${hours}小时 ${minutes}分钟</div>
            `;
        }
    }
    
    // 每分钟更新倒计时
    addNewYearCountdown();
    setInterval(addNewYearCountdown, 60000);
    
    // 添加粒子效果背景（简化版）
    function createParticles() {
        const particleContainer = document.createElement('div');
        particleContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
        `;
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 3px;
                height: 3px;
                background: rgba(200, 155, 60, 0.6);
                border-radius: 50%;
                animation: float ${5 + Math.random() * 10}s ease-in-out infinite;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation-delay: ${Math.random() * 5}s;
            `;
            particleContainer.appendChild(particle);
        }
        
        document.body.appendChild(particleContainer);
        
        // 添加float动画
        const floatStyle = document.createElement('style');
        floatStyle.textContent = `
            @keyframes float {
                0%, 100% {
                    transform: translateY(0) translateX(0) scale(1);
                    opacity: 0.6;
                }
                25% {
                    transform: translateY(-20px) translateX(10px) scale(1.2);
                    opacity: 1;
                }
                50% {
                    transform: translateY(-10px) translateX(-5px) scale(0.8);
                    opacity: 0.8;
                }
                75% {
                    transform: translateY(-30px) translateX(15px) scale(1.1);
                    opacity: 0.9;
                }
            }
        `;
        document.head.appendChild(floatStyle);
    }
    
    // 延迟创建粒子效果，避免影响初始加载
    setTimeout(createParticles, 2000);
});

// 全局函数
window.showTeamDetails = function(teamName) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        backdrop-filter: blur(5px);
    `;
    
    const content = document.createElement('div');
    content.style.cssText = `
        background: linear-gradient(135deg, rgba(30, 35, 40, 0.95), rgba(200, 155, 60, 0.1));
        border: 3px solid #c89b3c;
        border-radius: 20px;
        padding: 2rem;
        max-width: 400px;
        width: 90%;
        text-align: center;
        color: white;
    `;
    
    content.innerHTML = `
        <h3 style="color: #c89b3c; margin-bottom: 1rem; font-size: 1.5rem;">${teamName}</h3>
        <p style="margin-bottom: 1.5rem; color: #cdbe91;">战队详细信息将在赛事临近时更新...</p>
        <button onclick="this.parentElement.parentElement.remove()" style="
            background: #c89b3c;
            color: #0a0e1a;
            border: none;
            padding: 0.8rem 2rem;
            border-radius: 10px;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.3s ease;
        ">关闭</button>
    `;
    
    modal.appendChild(content);
    document.body.appendChild(modal);
    
    // 点击外部关闭
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
};

// 复制链接功能
window.copyUrl = function() {
    navigator.clipboard.writeText(window.location.href).then(function() {
        showNotification('链接已复制到剪贴板！', 'success');
    }).catch(function() {
        showNotification('复制失败，请手动复制链接', 'error');
    });
};

// 通知系统
window.showNotification = function(message, type = 'info') {
    const notification = document.createElement('div');
    const bgColor = type === 'success' ? '#c89b3c' : type === 'error' ? '#dc3545' : '#6c757d';
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        font-weight: bold;
        z-index: 9999;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
};

// 添加滑入滑出动画
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyles);

// 直播功能初始化
function initializeLiveFeatures() {
    // 实时更新直播状态
    updateLiveStatus();
    setInterval(updateLiveStatus, 30000); // 每30秒更新一次
    
    // 初始化聊天功能
    initializeChat();
    
    // 初始化平台链接点击统计
    trackPlatformClicks();
    
    // 更新在线观众数
    updateOnlineViewers();
    setInterval(updateOnlineViewers, 10000); // 每10秒更新
    
    // 模拟聊天消息
    startChatSimulation();
    
    // 添加直播状态动画
    animateLiveElements();
}

// 更新直播状态
function updateLiveStatus() {
    const now = new Date();
    const tournamentStart = new Date('2025-10-14T18:00:00+08:00');
    const isLive = now >= tournamentStart && now <= new Date('2025-11-09T23:00:00+08:00');
    
    const liveIndicator = document.querySelector('.live-dot');
    const liveText = document.querySelector('.live-text');
    const nextMatch = document.querySelector('.next-match');
    
    if (liveIndicator && liveText) {
        if (isLive) {
            liveIndicator.style.background = '#00ff00';
            liveText.textContent = '🔴 正在直播';
            liveText.style.color = '#00ff00';
        } else if (now < tournamentStart) {
            liveIndicator.style.background = '#ff8800';
            liveText.textContent = '⏰ 即将开始';
            liveText.style.color = '#c89b3c';
        } else {
            liveIndicator.style.background = '#666';
            liveText.textContent = '📺 赛事结束';
            liveText.style.color = '#a09b8c';
        }
    }
    
    // 更新下一场比赛时间
    if (nextMatch) {
        if (now < tournamentStart) {
            const timeDiff = tournamentStart - now;
            const hours = Math.floor(timeDiff / (1000 * 60 * 60));
            const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
            nextMatch.textContent = `下一场比赛：${hours}小时${minutes}分钟后开始`;
        } else if (isLive) {
            nextMatch.textContent = '🔴 比赛进行中...';
        } else {
            nextMatch.textContent = '感谢观看 S15 全球总决赛！';
        }
    }
}

// 初始化聊天功能
function initializeChat() {
    const messageInput = document.querySelector('.message-input');
    const sendBtn = document.querySelector('.send-btn');
    const chatMessages = document.querySelector('.chat-messages');
    
    if (messageInput && sendBtn) {
        // 发送消息功能
        function sendMessage() {
            const message = messageInput.value.trim();
            if (message) {
                addChatMessage('我', message, true);
                messageInput.value = '';
                
                // 模拟自动回复
                setTimeout(() => {
                    const replies = [
                        '同意！这场比赛太精彩了！',
                        '期待总决赛！',
                        '中国队加油！',
                        'S15最强！',
                        '成都见！'
                    ];
                    const randomReply = replies[Math.floor(Math.random() * replies.length)];
                    addChatMessage('电竞观众', randomReply);
                }, 1000 + Math.random() * 2000);
            }
        }
        
        sendBtn.addEventListener('click', sendMessage);
        messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
        
        // 输入框焦点效果
        messageInput.addEventListener('focus', function() {
            this.style.borderColor = '#c89b3c';
            this.style.boxShadow = '0 0 10px rgba(200, 155, 60, 0.5)';
        });
        
        messageInput.addEventListener('blur', function() {
            this.style.borderColor = 'rgba(200, 155, 60, 0.3)';
            this.style.boxShadow = 'none';
        });
    }
}

// 添加聊天消息
function addChatMessage(username, message, isUser = false) {
    const chatMessages = document.querySelector('.chat-messages');
    if (chatMessages) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'chat-message';
        messageDiv.innerHTML = `
            <span class="username" style="color: ${isUser ? '#00ff88' : '#c89b3c'}">${username}</span>
            <span class="message">${message}</span>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // 限制消息数量
        const messages = chatMessages.querySelectorAll('.chat-message');
        if (messages.length > 50) {
            messages[0].remove();
        }
    }
}

// 模拟聊天消息
function startChatSimulation() {
    const simulatedMessages = [
        { user: 'LOL大神', msg: 'BLG这个阵容选择太强了！' },
        { user: 'S15观众', msg: '成都的现场氛围一定很棒' },
        { user: '电竞迷2025', msg: '这个操作！！！太秀了' },
        { user: '英雄联盟粉', msg: '中国队伍今年状态都很好' },
        { user: '游戏爱好者', msg: '期待总决赛！' },
        { user: 'EDG粉丝', msg: '去年夺冠的感觉还记得' },
        { user: '成都观众', msg: '已经买好门票了！' },
        { user: 'Worlds观众', msg: 'S15会是最精彩的一届' },
        { user: '老召唤师', msg: '从S1看到现在，越来越精彩' },
        { user: '直播观众', msg: '画质真清晰，体验很好' }
    ];
    
    function addRandomMessage() {
        const randomMsg = simulatedMessages[Math.floor(Math.random() * simulatedMessages.length)];
        addChatMessage(randomMsg.user, randomMsg.msg);
    }
    
    // 每5-15秒添加一条消息
    setInterval(() => {
        if (Math.random() > 0.3) { // 70%概率添加消息
            addRandomMessage();
        }
    }, 5000 + Math.random() * 10000);
}

// 更新在线观众数
function updateOnlineViewers() {
    const onlineCount = document.querySelector('.online-count');
    if (onlineCount) {
        // 模拟在线观众数波动
        const baseCount = 125000;
        const variation = Math.floor(Math.random() * 10000) - 5000;
        const currentCount = baseCount + variation;
        onlineCount.innerHTML = `🟢 在线观众: ${currentCount.toLocaleString()}`;
    }
}

// 平台链接点击统计
function trackPlatformClicks() {
    const platformLinks = document.querySelectorAll('.platform-link');
    platformLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // 内部链接不跳转，显示提示
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
                showNotification('该平台将在比赛开始时提供直播！', 'info');
                return;
            }
            
            // 外部链接添加点击效果
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // 显示跳转提示
            showNotification('正在跳转到直播平台...', 'success');
        });
        
        // 悬停效果增强
        link.addEventListener('mouseenter', function() {
            this.style.background = 'rgba(200, 155, 60, 0.4)';
            this.style.boxShadow = '0 5px 15px rgba(200, 155, 60, 0.3)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.background = '';
            this.style.boxShadow = '';
        });
    });
}

// 直播元素动画
function animateLiveElements() {
    // 为直播状态添加呼吸动画
    const liveStatus = document.querySelector('.live-status');
    if (liveStatus) {
        setInterval(() => {
            liveStatus.style.transform = 'scale(1.02)';
            setTimeout(() => {
                liveStatus.style.transform = 'scale(1)';
            }, 500);
        }, 3000);
    }
    
    // 为平台卡片添加随机闪烁效果
    const officialCard = document.querySelector('.platform-card.official');
    if (officialCard) {
        setInterval(() => {
            officialCard.style.boxShadow = '0 5px 25px rgba(200, 155, 60, 0.8)';
            setTimeout(() => {
                officialCard.style.boxShadow = '';
            }, 1000);
        }, 5000);
    }
    
    // 为比赛项目添加高亮效果
    const upcomingMatches = document.querySelectorAll('.match-item.upcoming');
    upcomingMatches.forEach(match => {
        setInterval(() => {
            match.style.background = 'rgba(200, 155, 60, 0.2)';
            setTimeout(() => {
                match.style.background = 'rgba(200, 155, 60, 0.1)';
            }, 800);
        }, 4000);
    });
}

// 直播质量切换功能
window.changeStreamQuality = function(quality) {
    const qualityMap = {
        '1080p': '超清画质',
        '720p': '高清画质', 
        '480p': '标清画质',
        'auto': '自动调节'
    };
    
    showNotification(`已切换到${qualityMap[quality] || quality}`, 'success');
};

// 全屏观看功能
window.enterFullscreen = function() {
    if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
        showNotification('已进入全屏模式，按ESC退出', 'info');
    } else {
        showNotification('您的浏览器不支持全屏功能', 'error');
    }
};

// 分享直播链接
window.shareLiveStream = function(platform) {
    const shareUrls = {
        weibo: 'https://weibo.com/share?text=2025英雄联盟全球总决赛S15正在直播！',
        qq: 'https://connect.qq.com/widget/shareqq/index.html?title=S15直播',
        wechat: '#'
    };
    
    if (platform === 'wechat') {
        showNotification('请复制链接分享到微信', 'info');
        copyUrl();
    } else if (shareUrls[platform]) {
        window.open(shareUrls[platform], '_blank');
        showNotification('正在跳转到分享页面...', 'success');
    }
};

// 预测比赛结果
window.predictMatch = function(team) {
    const predictions = [
        `您预测 ${team} 获胜！预测已提交。`,
        `看好 ${team}！等待比赛结果验证。`,
        `${team} 支持者 +1！预测记录已保存。`
    ];
    
    const message = predictions[Math.floor(Math.random() * predictions.length)];
    showNotification(message, 'success');
};