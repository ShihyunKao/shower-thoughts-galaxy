const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.static('public')); 

// 提供给前端的 API 接口
app.get('/api/thoughts', async (req, res) => {
    try {
        console.log("正在从 Reddit 获取最新数据...");
        // 抓取 Reddit Showerthoughts 版块最热门的 30 条数据
        const url = 'https://www.reddit.com/r/Showerthoughts/top.json?limit=30&t=month';
        
        // 必须带 User-Agent，不然 Reddit 也会拦截我们
        const response = await axios.get(url, {
            headers: { 'User-Agent': 'CreativeCodingStudentProject/1.0' }
        });

        // 解析复杂的 JSON
        const rawData = response.data.data.children;
        
        // 我们只提取我们需要的数据：标题（脑洞）、点赞数、作者
        const cleanData = rawData.map(post => ({
            title: post.data.title,
            ups: post.data.ups,
            author: post.data.author
        }));

        res.json(cleanData);
        console.log("数据发送成功！");

    } catch (error) {
        console.error("抓取失败:", error.message);
        res.status(500).json({ error: "Failed to fetch data" });
    }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});