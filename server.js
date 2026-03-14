const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.static('public')); 

// API interfaces provided to the frontend
app.get('/api/thoughts', async (req, res) => {
    try {
        console.log("正在从 Reddit 获取最新数据...");
        // Scrape the 30 most popular posts from the Reddit Showerthoughts section
        const url = 'https://www.reddit.com/r/Showerthoughts/top.json?limit=30&t=month';
        
        // We must include the User-Agent, otherwise Reddit will also block us.
        const response = await axios.get(url, {
            headers: { 'User-Agent': 'CreativeCodingStudentProject/1.0' }
        });

        // Parsing complex JSON
        const rawData = response.data.data.children;
        
        // Only extract the data I need: title (Brain Hole), number of likes, author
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