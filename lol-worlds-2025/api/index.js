// Vercel serverless function entry point
const express = require('express');
const path = require('path');
const mimeTypes = require('mime-types');

const app = express();

// 静态文件服务 - 设置正确的MIME类型并禁用缓存
app.use(express.static(path.join(__dirname, '..'), {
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
    res.sendFile(path.join(__dirname, '..', 'index.html'));
});

// 健康检查路由
app.get('/health', (req, res) => {
    res.json({ 
        status: 'ok', 
        message: 'LOL Worlds 2025 Schedule Board is running',
        timestamp: new Date().toISOString(),
        environment: 'vercel'
    });
});

// API路由处理
app.get('/api/status', (req, res) => {
    res.json({
        tournament: 'League of Legends Worlds 2025',
        status: 'active',
        location: 'Chengdu, China',
        year: 2025,
        season: 'S15'
    });
});

// 导出为Vercel serverless function
module.exports = app;
