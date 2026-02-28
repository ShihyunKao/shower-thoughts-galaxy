let nodes = [];
let dust = [];
let dataLoaded = false;
let hoveredNode = null;

function setup() {
    createCanvas(windowWidth, windowHeight);
    textFont('Helvetica, Arial, sans-serif');
    
    // 初始化背景星尘
    for (let i = 0; i < 150; i++) {
        dust.push(new Stardust());
    }
    
    // 获取 Reddit 真实数据
    fetch('/api/thoughts')
        .then(response => response.json())
        .then(data => {
            if (data.length === 0) return;
            let maxUps = Math.max(...data.map(d => d.ups));
            let minUps = Math.min(...data.map(d => d.ups));
            
            for (let i = 0; i < data.length; i++) {
                nodes.push(new ThoughtNode(data[i].title, data[i].ups, data[i].author, maxUps, minUps));
            }
            dataLoaded = true;
        });
}

function draw() {
    // 极其深邃的暖灰黑色背景，拖尾更柔和
    background(10, 10, 12, 60);

    if (!dataLoaded) {
        fill(200, 150);
        textAlign(CENTER, CENTER);
        textSize(14);
        letterSpacing = 4; // 增加字间距，更高级
        text("AWAITING DATA...", width/2, height/2);
        return;
    }

    for (let d of dust) {
        d.update();
        d.display();
    }

    hoveredNode = null;

    blendMode(ADD);
    strokeWeight(1); // 线条变细
    for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
            let distNodes = dist(nodes[i].pos.x, nodes[i].pos.y, nodes[j].pos.x, nodes[j].pos.y);
            if (distNodes < 150) {
                // 大幅降低连线的透明度 (150 -> 60)，让它更含蓄
                let alpha = map(distNodes, 0, 150, 60, 0); 
                let lineColor = lerpColor(nodes[i].color, nodes[j].color, 0.5);
                lineColor.setAlpha(alpha);
                stroke(lineColor);
                line(nodes[i].pos.x, nodes[i].pos.y, nodes[j].pos.x, nodes[j].pos.y);
            }
        }
    }

    for (let node of nodes) {
        node.update();
        node.display();
        if (node.checkHover(mouseX, mouseY)) {
            hoveredNode = node;
        }
    }
    blendMode(BLEND);

    if (hoveredNode) {
        hoveredNode.displayHUD();
    }
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}

// === 背景星尘类 ===
class Stardust {
    constructor() {
        this.pos = createVector(random(width), random(height));
        this.vel = createVector(random(-0.2, 0.2), random(-0.2, 0.2));
        this.size = random(0.5, 2);
        this.alpha = random(20, 100);
    }
    update() {
        this.pos.add(this.vel);
        if (this.pos.x < 0) this.pos.x = width;
        if (this.pos.x > width) this.pos.x = 0;
        if (this.pos.y < 0) this.pos.y = height;
        if (this.pos.y > height) this.pos.y = 0;
    }
    display() {
        noStroke();
        fill(255, 255, 255, this.alpha);
        ellipse(this.pos.x, this.pos.y, this.size);
    }
}

// === 核心数据节点类 ===
class ThoughtNode {
    constructor(title, ups, author, maxUps, minUps) {
        this.title = title;
        this.ups = ups;
        this.author = author;
        
        // 大小映射稍微调小一点，显得更精致 (10 - 35)
        this.baseRadius = map(ups, minUps, maxUps, 10, 35);
        this.r = this.baseRadius;
        
        // === 核心审美修改：高级配色 ===
        let colorPercent = map(ups, minUps, maxUps, 0, 1);
        // 低赞：灰月银 (低饱和的冷灰蓝)
        let colorLow = color(160, 175, 190); 
        // 高赞：香槟金 (柔和温暖的淡金)
        let colorHigh = color(255, 225, 180); 
        this.color = lerpColor(colorLow, colorHigh, colorPercent);
        
        this.pos = createVector(random(100, width - 100), random(100, height - 100));
        this.vel = p5.Vector.random2D().mult(random(0.1, 0.5)); // 运动更缓慢优雅
        this.acc = createVector(0, 0);
        this.pulseOffset = random(1000);
    }

    // update() 保持不变...
    update() {
        this.vel.add(p5.Vector.random2D().mult(0.02)); 
        this.vel.limit(1.0); 

        let mouseDist = dist(this.pos.x, this.pos.y, mouseX, mouseY);
        if (mouseDist < 150) {
            let repelForce = createVector(this.pos.x - mouseX, this.pos.y - mouseY);
            let forceMag = map(mouseDist, 0, 150, 1.0, 0); // 降低排斥力，让互动更轻柔
            repelForce.setMag(forceMag);
            this.vel.add(repelForce);
        }

        this.vel.mult(0.97);
        this.pos.add(this.vel);

        if (this.pos.x < 50 || this.pos.x > width - 50) this.vel.x *= -1;
        if (this.pos.y < 50 || this.pos.y > height - 50) this.vel.y *= -1;
    }

    display() {
        push();
        translate(this.pos.x, this.pos.y);
        
        let pulse = sin(frameCount * 0.02 + this.pulseOffset) * 4; // 呼吸更平缓
        let currentRadius = this.r + pulse;

        // 降低光晕的刺眼感
        drawingContext.shadowBlur = 15; // 之前是 25，太糊了
        
        // 提取颜色的 RGB，手动赋予一个非常低的光晕透明度
        let r = red(this.color);
        let g = green(this.color);
        let b = blue(this.color);
        drawingContext.shadowColor = color(r, g, b, 100); 
        
        noStroke();
        // 外层柔和透明发光
        fill(r, g, b, 30);
        ellipse(0, 0, currentRadius * 1.5); 
        
        // 核心实心点
        fill(r, g, b, 230);
        ellipse(0, 0, currentRadius * 0.4);
        pop();
    }

    checkHover(mx, my) {
        return dist(mx, my, this.pos.x, this.pos.y) < this.baseRadius + 15;
    }

    // displayHUD() 保持之前的 UI 不变...
    displayHUD() {
        push();
        drawingContext.shadowBlur = 0; 
        
        let boxWidth = 320;
        let lineOffsetX = 40;
        let lineOffsetY = -40;
        
        // 指引线用低透明度
        let r = red(this.color), g = green(this.color), b = blue(this.color);
        stroke(r, g, b, 150);
        strokeWeight(1);
        line(this.pos.x, this.pos.y, this.pos.x + lineOffsetX, this.pos.y + lineOffsetY);
        line(this.pos.x + lineOffsetX, this.pos.y + lineOffsetY, this.pos.x + lineOffsetX + 20, this.pos.y + lineOffsetY);

        let tx = this.pos.x + lineOffsetX + 25;
        let ty = this.pos.y + lineOffsetY - 10;
        
        if (tx + boxWidth > width) tx = this.pos.x - boxWidth - lineOffsetX;
        if (ty < 0) ty = 20;

        // UI 框背景变得更通透干净
        noStroke();
        fill(15, 15, 18, 200); 
        rect(tx - 10, ty - 10, boxWidth + 20, 90, 2); // 边角变锐利
        
        // 左侧装饰条
        fill(r, g, b, 200);
        rect(tx - 10, ty - 10, 2, 90, 2, 0, 0, 2);

        fill(240); // 柔和的白色文字
        textAlign(LEFT, TOP);
        textSize(13);
        textLeading(18); 
        textStyle(NORMAL); // 去掉 BOLD，更显精致
        text(this.title, tx, ty, boxWidth);

        let metaY = ty + 60;
        textSize(10);
        fill(r, g, b, 220); 
        text(`UPVOTES: ${this.ups}`, tx, metaY);
        
        fill(120, 130, 140);
        text(`// DATA STREAM VIA r/Showerthoughts`, tx, metaY + 15);
        pop();
    }
}