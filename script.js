// 全局变量
let excuseCount = 0;
let meditationInterval = null;
let codeRainAnimation = null;

// 吐槽数据库
const tucaoDatabase = {
    legacy: [
        "这段代码的年龄可能比我的编程生涯还长，充满了历史的厚重感...",
        "看这个变量命名，仿佛回到了上古时代，那时候变量名还不需要有意义...",
        "这注释写得真好，完美地解释了代码为什么不工作...",
        "祖传代码，每一行都是一个故事，每个bug都是传统...",
        "这代码结构就像我前女友的心思，永远猜不透...",
        "看这个魔法数字，它一定有着神秘的含义，只是我们凡人无法理解...",
        "这函数的复杂度堪比量子物理，调用一次需要莫大的勇气...",
        "代码中的TODO注释写于2010年，看来时间在这停滞了..."
    ],
    colleague: [
        "同事的代码总是充满了'惊喜'，每次阅读都是一次冒险...",
        "看这个函数名，我猜他取名时一定在思考人生...",
        "这段代码的逻辑如此独特，一定是出自天才之手...",
        "同事说这段代码'能跑就行'，我看是'能跑就谢天谢地了'...",
        "这变量命名风格很个人化，就像他的签名一样独特...",
        "看这注释，写了等于没写，但又好像写了点什么...",
        "这段代码的缩进风格告诉我，他一定有自己独特的编程哲学...",
        "同事说这是他'最满意的作品'，我开始担心其他代码了..."
    ],
    own: [
        "回头看自己三个月前的代码，仿佛在看陌生人写的东西...",
        "我当时到底在想什么？哦对，我根本没想...",
        "这个函数名'doSomething()'真的很形象，因为我也不知道它在做什么...",
        "看这个注释'这里可能有bug'，真是预言家啊...",
        "年轻真好，可以写出这么'有创意'的代码...",
        "这段代码证明了一个真理：过去的自己总是比现在的自己更蠢...",
        "我当时一定觉得这段代码'暂时用一下'，结果成了永久解决方案...",
        "看这个变量名'temp'，它从2019年到现在都是'temp'..."
    ],
    openSource: [
        "开源项目的代码质量让我明白，原来大家的代码都一样烂...",
        "看这个star数，原来有这么多人喜欢'独特'的代码风格...",
        "这个开源项目的文档写得真好，如果它存在的话...",
        "看issue列表，原来不止我一个人看不懂这段代码...",
        "这个开源项目的代码让我明白，自由是有代价的...",
        "看这个项目的发展历史，从'小而美'到'大而全'再到'大而乱'...",
        "这个开源项目的代码注释比例完美地诠释了'代码即文档'...",
        "看这个commit信息'fix some stuff'，真是信息量满满..."
    ]
};

// 需求变更数据库
const requirementDatabase = {
    newbie: [
        "用户说这个按钮不够明显，能把它做成会发光的吗？",
        "能不能加个功能，让用户可以自定义主题颜色？",
        "这个页面加载有点慢，能不能优化一下？",
        "用户反馈说这个功能不够直观，能加个引导教程吗？",
        "能不能让这个表单支持语音输入？",
        "用户说这个界面太简单了，能加点动画效果吗？"
    ],
    experienced: [
        "基于用户行为数据分析，我们需要重构整个用户交互流程...",
        "从商业角度考虑，这个功能需要支持多语言国际化...",
        "考虑到未来的可扩展性，这个模块需要用微服务架构重写...",
        "根据A/B测试结果，我们需要调整这个算法的推荐策略...",
        "从用户体验的角度出发，这个流程需要加入人工智能推荐...",
        "考虑到合规要求，这个数据处理流程需要符合GDPR标准..."
    ],
    boss: [
        "这个功能很重要，今天能上线吗？",
        "客户说这个功能必须做，预算不是问题（但预算是0）...",
        "这个需求很简单，怎么实现我不管，明天给我结果...",
        "竞争对手已经做了这个功能，我们必须比他们做得更好！",
        "这个bug影响销售，必须立即修复！",
        "用户增长放缓，我们需要一个'杀手级'功能来刺激增长！"
    ],
    client: [
        "我觉得这个界面不够大气，能再大气一点吗？",
        "这个颜色不够鲜艳，能再鲜艳一点但又不要太鲜艳...",
        "能不能让这个网站像淘宝一样，但又要简洁像苹果？",
        "我觉得这个字体不够专业，能用那种看起来很专业的字体吗？",
        "这个按钮点击后能不能弹出一个很酷的动画？",
        "我觉得这个设计不够创新，能再创新一点但又不要太创新..."
    ]
};

// Bug借口数据库
const excuseDatabase = {
    crash: [
        "这不是崩溃，是程序在自动重启以优化内存使用...",
        "用户操作太频繁了，程序需要冷静一下...",
        "这是'快速失败'原则的体现，早发现早处理...",
        "程序在模拟量子力学的不确定性原理...",
        "这是AI在主动学习用户的异常行为模式...",
        "我们采用了'fail-fast'架构，这是预期行为..."
    ],
    logic: [
        "这不是逻辑错误，是AI在展示发散性思维...",
        "程序在用非欧几里得逻辑处理这个问题...",
        "这是量子计算中的叠加态，同时正确和错误...",
        "我们采用了模糊逻辑，结果在可接受范围内...",
        "这是混沌理论在实践中的应用...",
        "程序在模拟人类的直觉决策过程..."
    ],
    performance: [
        "这不是性能问题，是程序在深度思考...",
        "我们在进行'慢计算'，追求质量而非速度...",
        "这是为了让用户有足够的时间欣赏加载动画...",
        "程序在模拟冰川移动，缓慢但稳定...",
        "我们采用了'延迟满足'的用户体验设计...",
        "这是在培养用户的耐心和毅力..."
    ],
    ui: [
        "这不是界面问题，是抽象艺术风格的UI设计...",
        "我们采用了'解构主义'设计哲学...",
        "这是为了让用户发挥想象力，增强参与感...",
        "界面元素的重叠是后现代主义设计手法...",
        "我们故意打破传统的设计规范，追求创新...",
        "这是'极简主义'的极致体现，几乎什么都没有..."
    ],
    compatibility: [
        "这不是兼容性问题，是程序对过时技术的自然选择...",
        "我们采用了'渐进式增强'策略，老版本浏览器享受基础功能...",
        "这是技术进化的必然结果，旧系统需要升级了...",
        "我们在推动互联网技术的更新换代...",
        "这是对用户硬件配置的艺术性要求...",
        "程序在模拟达尔文的自然选择理论..."
    ]
};

// 冥想文本
const meditationTexts = [
    "深呼吸...让bug随着呼出的空气消散...",
    "想象你的代码像平静的湖水，没有error的涟漪...",
    "感受键盘的节奏，让stress随着每一次敲击释放...",
    "你的思维如git分支，可以自由切换，找到最优解...",
    "让递归的思想带走你的焦虑，一层层深入平静...",
    "想象你的代码通过了所有测试，世界一片美好...",
    "感受debug的快乐，每个bug都是成长的机会...",
    "让算法优化你的心情，时间复杂度降到最低..."
];

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initTabSwitching();
    initTucaoGenerator();
    initRequirementSimulator();
    initBugExcuseGenerator();
    initMeditation();
});

// 标签切换功能
function initTabSwitching() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.dataset.tab;
            
            // 移除所有活动状态
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // 添加活动状态
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// 代码吐槽生成器
function initTucaoGenerator() {
    const generateBtn = document.getElementById('generateTucao');
    const copyBtn = document.getElementById('copyTucao');
    const resultBox = document.getElementById('tucaoResult');
    const codeTypeSelect = document.getElementById('codeType');

    generateBtn.addEventListener('click', function() {
        const codeType = codeTypeSelect.value;
        const tucaos = tucaoDatabase[codeType];
        const randomTucao = tucaos[Math.floor(Math.random() * tucaos.length)];
        
        resultBox.textContent = randomTucao;
        resultBox.classList.add('has-content');
        copyBtn.style.display = 'inline-block';
        
        // 添加动画效果
        resultBox.style.animation = 'none';
        setTimeout(() => {
            resultBox.style.animation = 'fadeIn 0.5s ease-in';
        }, 10);
    });

    copyBtn.addEventListener('click', function() {
        const text = resultBox.textContent;
        navigator.clipboard.writeText(text).then(() => {
            copyBtn.textContent = '已复制！';
            setTimeout(() => {
                copyBtn.textContent = '复制吐槽';
            }, 2000);
        });
    });
}

// 需求变更模拟器
function initRequirementSimulator() {
    const generateBtn = document.getElementById('generateRequirement');
    const resultBox = document.getElementById('requirementResult');
    const pmTypeSelect = document.getElementById('pmType');
    const reactionBtns = document.querySelectorAll('.reaction-btn');

    generateBtn.addEventListener('click', function() {
        const pmType = pmTypeSelect.value;
        const requirements = requirementDatabase[pmType];
        const randomRequirement = requirements[Math.floor(Math.random() * requirements.length)];
        
        resultBox.textContent = randomRequirement;
        resultBox.classList.add('has-content');
        
        // 添加动画效果
        resultBox.style.animation = 'none';
        setTimeout(() => {
            resultBox.style.animation = 'fadeIn 0.5s ease-in';
        }, 10);
    });

    reactionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const reaction = this.dataset.reaction;
            let response = '';
            
            switch(reaction) {
                case 'calm':
                    response = "好的，我评估一下工作量和排期...";
                    break;
                case 'angry':
                    response = "这需求变更也太过分了吧！考虑过开发成本吗？";
                    break;
                case 'sarcastic':
                    response = "哇，这个需求真是太棒了，一定能在5分钟内完成！";
                    break;
            }
            
            resultBox.textContent += "\n\n你的反应：" + response;
        });
    });
}

// Bug借口生成器
function initBugExcuseGenerator() {
    const generateBtn = document.getElementById('generateExcuse');
    const resultBox = document.getElementById('excuseResult');
    const bugTypeSelect = document.getElementById('bugType');
    const excuseCountSpan = document.getElementById('excuseCount');

    generateBtn.addEventListener('click', function() {
        const bugType = bugTypeSelect.value;
        const excuses = excuseDatabase[bugType];
        const randomExcuse = excuses[Math.floor(Math.random() * excuses.length)];
        
        resultBox.textContent = randomExcuse;
        resultBox.classList.add('has-content');
        
        // 更新计数
        excuseCount++;
        excuseCountSpan.textContent = excuseCount;
        
        // 添加动画效果
        resultBox.style.animation = 'none';
        setTimeout(() => {
            resultBox.style.animation = 'fadeIn 0.5s ease-in';
        }, 10);
    });
}

// 程序员冥想功能
function initMeditation() {
    const startBtn = document.getElementById('startMeditation');
    const stopBtn = document.getElementById('stopMeditation');
    const canvas = document.getElementById('codeRain');
    const meditationText = document.getElementById('meditationText');
    const enableRainCheck = document.getElementById('enableRain');
    const enableMusicCheck = document.getElementById('enableMusic');

    startBtn.addEventListener('click', startMeditation);
    stopBtn.addEventListener('click', stopMeditation);

    function startMeditation() {
        startBtn.style.display = 'none';
        stopBtn.style.display = 'inline-block';
        canvas.classList.add('active');
        
        // 开始代码雨动画
        startCodeRain();
        
        // 开始冥想文本轮播
        let textIndex = 0;
        meditationInterval = setInterval(() => {
            meditationText.textContent = meditationTexts[textIndex];
            textIndex = (textIndex + 1) % meditationTexts.length;
        }, 4000);
        
        // 播放音效（模拟）
        if (enableRainCheck.checked) {
            playCodeRainSound();
        }
        if (enableMusicCheck.checked) {
            playRelaxingMusic();
        }
    }

    function stopMeditation() {
        startBtn.style.display = 'inline-block';
        stopBtn.style.display = 'none';
        canvas.classList.remove('active');
        
        // 停止代码雨动画
        stopCodeRain();
        
        // 停止冥想文本
        if (meditationInterval) {
            clearInterval(meditationInterval);
            meditationInterval = null;
        }
        
        meditationText.textContent = "冥想结束，感觉好多了吧？回去继续写代码吧！";
        
        // 停止音效（模拟）
        stopSounds();
    }

    function startCodeRain() {
        const ctx = canvas.getContext('2d');
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        
        const codeChars = '01';
        const fontSize = 14;
        const columns = Math.floor(canvas.width / fontSize);
        const drops = [];
        
        for (let i = 0; i < columns; i++) {
            drops[i] = Math.random() * -100;
        }
        
        function draw() {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            ctx.fillStyle = '#0F0';
            ctx.font = fontSize + 'px monospace';
            
            for (let i = 0; i < drops.length; i++) {
                const char = codeChars[Math.floor(Math.random() * codeChars.length)];
                const x = i * fontSize;
                const y = drops[i] * fontSize;
                
                ctx.fillText(char, x, y);
                
                if (y > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }
        
        codeRainAnimation = setInterval(draw, 50);
    }

    function stopCodeRain() {
        if (codeRainAnimation) {
            clearInterval(codeRainAnimation);
            codeRainAnimation = null;
        }
    }

    // 模拟音效播放
    function playCodeRainSound() {
        console.log('播放代码雨音效...');
    }

    function playRelaxingMusic() {
        console.log('播放轻音乐...');
    }

    function stopSounds() {
        console.log('停止音效...');
    }
}