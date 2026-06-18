// === Crypto Trading Learning Hub ===

// Tab Navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
        const target = document.getElementById(link.dataset.tab);
        if (target) target.classList.add('active');
        if (link.dataset.tab === 'tradingview') initTV();
        if (link.dataset.tab === 'llm') renderLLMCharts();
    });
});

// === CHECKLIST ===
const phases = [
    {
        id: 'phase1', title: '第一阶段：基础知识与市场认知', icon: '📖',
        tasks: [
            { id:'t1', text:'了解比特币和白皮书核心概念', time:'3h' },
            { id:'t2', text:'理解区块链、哈希、挖矿基本原理', time:'4h' },
            { id:'t3', text:'学习加密货币交易所的运作机制', time:'2h' },
            { id:'t4', text:'了解现货、合约、期权等交易品种', time:'3h' },
            { id:'t5', text:'注册OKX并完成KYC认证', time:'1h' },
            { id:'t6', text:'掌握USDT充提流程', time:'1h' },
            { id:'t7', text:'了解加密市场周期（牛熊市特征）', time:'2h' },
        ]
    },
    {
        id: 'phase2', title: '第二阶段：技术分析基础', icon: '📈',
        tasks: [
            { id:'t8', text:'学习K线图基础知识（阴阳线、时间周期）', time:'3h' },
            { id:'t9', text:'掌握支撑与阻力的识别方法', time:'2h' },
            { id:'t10', text:'学习趋势线和通道的画法', time:'2h' },
            { id:'t11', text:'理解成交量分析和量价关系', time:'3h' },
            { id:'t12', text:'学习均线系统（MA、EMA、金叉死叉）', time:'3h' },
            { id:'t13', text:'掌握MACD指标的原理和应用', time:'2h' },
            { id:'t14', text:'学习RSI和随机指标', time:'2h' },
        ]
    },
    {
        id: 'phase3', title: '第三阶段：TradingView 实战', icon: '📊',
        tasks: [
            { id:'t15', text:'TradingView界面和基本操作熟悉', time:'2h' },
            { id:'t16', text:'添加和管理技术指标面板', time:'1h' },
            { id:'t17', text:'使用绘图工具标注关键位', time:'2h' },
            { id:'t18', text:'学习Pine Script编程基础', time:'5h' },
            { id:'t19', text:'编写第一个自定义指标脚本', time:'4h' },
            { id:'t20', text:'创建价格预警系统', time:'1h' },
            { id:'t21', text:'回测第一个策略（策略测试器）', time:'3h' },
        ]
    },
    {
        id: 'phase4', title: '第四阶段：AI/LLM 辅助交易', icon: '🤖',
        tasks: [
            { id:'t22', text:'了解主流LLM模型（GPT-4、Claude、Gemini等）', time:'3h' },
            { id:'t23', text:'学习如何用LLM分析市场新闻和情绪', time:'2h' },
            { id:'t24', text:'使用LLM解读技术指标组合', time:'2h' },
            { id:'t25', text:'LLM生成Pine Script策略代码', time:'3h' },
            { id:'t26', text:'搭建多模型投票决策系统概念', time:'4h' },
            { id:'t27', text:'AI回测结果的分析与解读', time:'3h' },
            { id:'t28', text:'了解AI交易的风险和局限性', time:'2h' },
        ]
    },
    {
        id: 'phase5', title: '第五阶段：OKX API 自动化', icon: '💻',
        tasks: [
            { id:'t29', text:'OKX API密钥创建和权限配置', time:'1h' },
            { id:'t30', text:'学习REST API基础（Python requests）', time:'3h' },
            { id:'t31', text:'获取实时行情数据（WebSocket）', time:'4h' },
            { id:'t32', text:'实现下单接口（市价/限价）', time:'3h' },
            { id:'t33', text:'仓位管理和风险控制代码', time:'4h' },
            { id:'t34', text:'回测框架搭建（Backtrader/Freqtrade）', time:'6h' },
            { id:'t35', text:'完整策略从回测到实盘的部署', time:'8h' },
        ]
    },
    {
        id: 'phase6', title: '第六阶段：综合实战与持续优化', icon: '🎯',
        tasks: [
            { id:'t36', text:'构建多策略组合管理系统', time:'5h' },
            { id:'t37', text:'实盘资金管理和风控规则建立', time:'3h' },
            { id:'t38', text:'建立交易日志和复盘系统', time:'2h' },
            { id:'t39', text:'持续监控和策略迭代优化', time:'持续' },
            { id:'t40', text:'多交易所分散部署策略', time:'4h' },
            { id:'t41', text:'构建个人交易仪表盘', time:'6h' },
            { id:'t42', text:'形成个人交易体系和纪律', time:'持续' },
        ]
    }
];

function renderChecklist() {
    const container = document.getElementById('checklistContainer');
    let html = '';
    phases.forEach(phase => {
        html += `<div class="phase open" data-phase="${phase.id}">
            <div class="phase-header" onclick="this.parentElement.classList.toggle('open')">
                <h3>${phase.icon} ${phase.title}</h3>
                <span class="phase-progress" id="prog-${phase.id}">0/${phase.tasks.length}</span>
            </div>
            <div class="phase-body">
                ${phase.tasks.map(t => `
                    <div class="task">
                        <input type="checkbox" id="${t.id}" onchange="updateProgress()">
                        <label for="${t.id}" class="task-label">${t.text}</label>
                        <span class="task-time">${t.time}</span>
                    </div>
                `).join('')}
            </div>
        </div>`;
    });
    container.innerHTML = html;
    loadChecklistState();
    updateProgress();
}

function updateProgress() {
    let total = 0, done = 0;
    phases.forEach(phase => {
        let pDone = 0;
        phase.tasks.forEach(t => {
            total++;
            const el = document.getElementById(t.id);
            if (el && el.checked) {
                done++;
                pDone++;
                el.nextElementSibling.classList.add('done');
            } else if (el) {
                el.nextElementSibling.classList.remove('done');
            }
        });
        const progEl = document.getElementById('prog-' + phase.id);
        if (progEl) progEl.textContent = `${pDone}/${phase.tasks.length}`;
    });
    document.getElementById('checklistProgress').textContent = `进度: ${done}/${total} (${Math.round(done/total*100)}%)`;
    document.getElementById('progressBar').style.width = (done/total*100) + '%';
    saveChecklistState();
}

function saveChecklistState() {
    const state = {};
    document.querySelectorAll('.task input[type="checkbox"]').forEach(cb => {
        state[cb.id] = cb.checked;
    });
    localStorage.setItem('crypto-learning-checklist', JSON.stringify(state));
}

function loadChecklistState() {
    const state = JSON.parse(localStorage.getItem('crypto-learning-checklist') || '{}');
    Object.entries(state).forEach(([id, checked]) => {
        const el = document.getElementById(id);
        if (el && checked) el.checked = true;
    });
}

// === BACKGROUND KNOWLEDGE ===
function renderKnowledgeTree() {
    const tree = [
        { title:'💡 加密货币基础', items:['比特币白皮书核心思想','区块链数据结构（区块+链）','共识机制：PoW、PoS等','哈希算法与挖矿原理','钱包类型：热钱包/冷钱包/硬件钱包','Layer1 vs Layer2 扩展方案','DeFi生态概述（DEX、借贷等）'] },
        { title:'📊 市场结构', items:['现货市场 vs 衍生品市场','永续合约资金费率机制','做市商与流动性','交易所订单簿深度','市场操纵类型（洗盘、对敲等）','监管环境与政策风险','加密市场与传统市场关联性'] },
        { title:'📈 技术分析理论', items:['道氏理论三大假设','艾略特波浪理论','江恩理论','市场轮廓（Market Profile）','成交量分布（Volume Profile）','订单流分析（Order Flow）','多重时间框架分析'] },
        { title:'🧮 量化基础', items:['统计学基础（均值/方差/分布）','时间序列分析（平稳性/相关性）','回测方法论和常见陷阱','过拟合与样本外测试','夏普比率/最大回撤/卡玛比率','蒙特卡洛模拟','仓位管理公式（凯利公式等）'] },
        { title:'💻 编程工具', items:['Python基础（pandas/numpy）','ccxt统一交易所API库','Backtrader回测框架','Freqtrade加密专用框架','WebSocket实时数据流','Docker容器化部署','Git版本控制'] },
        { title:'🧠 交易心理学', items:['损失厌恶与处置效应','过度自信与频繁交易','FOMO与恐慌性抛售','交易纪律的建立','资金管理的心理基础','回撤期的心理应对','复盘与成长心态'] },
    ];
    document.getElementById('knowledgeTree').innerHTML = tree.map(k => `
        <div class="kt-card">
            <div class="kt-header">${k.title}</div>
            <ul class="kt-items">${k.items.map(i => `<li>${i}</li>`).join('')}</ul>
        </div>
    `).join('');
}

// === TRADINGVIEW GUIDE ===
function renderTVGuide() {
    const guides = [
        { title:'🚀 快速上手', items:['注册免费账号','选择图表布局（建议双屏：1个裸K+1个指标）','熟悉工具栏：十字光标、测量工具、缩放','设置价格预警（突破关键位自动通知）','推荐快捷键：Alt+T(趋势线)、Alt+F(斐波那契)、Ctrl+I(指标)'] },
        { title:'📐 核心指标配置', items:['EMA组合：9/21/50 EMA（多周期趋势确认）','MACD：(12,26,9) 默认即可','RSI：14周期，超买70/超卖30','布林带：20周期，标准差2.0','成交量：叠加到主图下方'] },
        { title:'📝 Pine Script入门', items:[
            '//@version=6 声明版本',
            'indicator("My Strategy", overlay=true)',
            'ema21 = ta.ema(close, 21)',
            'ema50 = ta.ema(close, 50)',
            'plot(ema21, color=color.blue)',
            'plot(ema50, color=color.red)',
            'bullish = ta.crossover(ema21, ema50)',
            'bearish = ta.crossunder(ema21, ema50)',
            'plotshape(bullish, style=shape.triangleup, color=color.green, location=location.belowbar)',
            '策略条件生成 → alert()函数 → Webhook → OKX下单',
        ] },
        { title:'🔔 推荐预警设置', items:['BTC突破关键整数位（如突破100000）','RSI进入超买超卖区','MACD金叉死叉','成交量异常放大（>20日均量2倍）','布林带突破上轨/下轨'] },
    ];
    document.getElementById('tvGuide').innerHTML = guides.map(g => `
        <div class="tv-section">
            <h4>${g.title}</h4>
            ${g.items.map(i => i.includes('//') ? `<div class="tv-code">${i}</div>` : `<p>• ${i}</p>`).join('')}
        </div>
    `).join('');
}

let tvLoaded = false;
function initTV() {
    if (tvLoaded) return;
    tvLoaded = true;
    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/tv.js';
    script.onload = () => {
        new TradingView.widget({
            "container_id": "tv_chart",
            "autosize": true,
            "symbol": "OKX:BTCUSDT",
            "interval": "60",
            "timezone": "Asia/Shanghai",
            "theme": "light",
            "style": "1",
            "locale": "zh_CN",
            "toolbar_bg": "#f1f3f6",
            "enable_publishing": false,
            "hide_side_toolbar": false,
            "allow_symbol_change": true,
            "studies": ["MAExp@tv-basicstudies","RSI@tv-basicstudies","MACD@tv-basicstudies","BB@tv-basicstudies"],
            "details": true,
        });
    };
    document.getElementById('tv_chart').appendChild(script);
}

// === LLM COMPARISON ===
const llmModels = [
    { name:'GPT-4o', company:'OpenAI', reason:'综合最强', code:95, analysis:95, strategy:90, speed:85, cn:90, api:'REST / Assistants', cost:'$$$', recommend:'⭐⭐⭐⭐⭐' },
    { name:'Claude 4 Opus', company:'Anthropic', reason:'深度分析', code:92, analysis:96, strategy:93, speed:82, cn:88, api:'REST / Messages', cost:'$$$', recommend:'⭐⭐⭐⭐⭐' },
    { name:'Gemini 2.5 Pro', company:'Google', reason:'多模态强', code:90, analysis:90, strategy:85, speed:92, cn:85, api:'REST / Google AI', cost:'$$', recommend:'⭐⭐⭐⭐' },
    { name:'DeepSeek-V3', company:'深度求索', reason:'性价比之王', code:88, analysis:88, strategy:85, speed:90, cn:98, api:'REST / 国内友好', cost:'$', recommend:'⭐⭐⭐⭐⭐' },
    { name:'Qwen-Max', company:'阿里通义', reason:'中文最强', code:85, analysis:86, strategy:82, speed:88, cn:99, api:'DashScope / 百炼', cost:'$', recommend:'⭐⭐⭐⭐' },
    { name:'Grok-3', company:'xAI', reason:'实时数据', code:82, analysis:88, strategy:80, speed:86, cn:75, api:'REST (limited)', cost:'$$', recommend:'⭐⭐⭐' },
    { name:'Llama 4', company:'Meta', reason:'开源可部署', code:80, analysis:80, strategy:78, speed:78, cn:70, api:'自部署/Replicate', cost:'$', recommend:'⭐⭐⭐' },
    { name:'GLM-4', company:'智谱AI', reason:'国内合规', code:82, analysis:82, strategy:78, speed:85, cn:97, api:'智谱AI开放平台', cost:'$', recommend:'⭐⭐⭐⭐' },
];

function renderLLMComparison() {
    const headers = ['模型','公司','优势','代码能力','分析能力','策略生成','速度','中文','API方式','成本','推荐'];
    const keys = ['name','company','reason','code','analysis','strategy','speed','cn','api','cost','recommend'];
    const html = `<table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${
        llmModels.map(m => `<tr>${keys.map(k => {
            const v = m[k];
            if (['code','analysis','strategy','speed','cn'].includes(k))
                return `<td><span class="stars">${'★'.repeat(Math.round(v/16))}${'☆'.repeat(5-Math.round(v/16))}</span> ${v}</td>`;
            return `<td>${v}</td>`;
        }).join('')}</tr>`).join('')
    }</tbody></table>`;
    document.getElementById('llmComparison').innerHTML = html;
}

function renderLLMCharts() {
    const ctx = document.getElementById('llmRadar');
    if (!ctx || ctx._rendered) return;
    ctx._rendered = true;
    new Chart(ctx.getContext('2d'), {
        type: 'radar',
        data: {
            labels: ['代码能力','分析能力','策略生成','响应速度','中文能力'],
            datasets: llmModels.slice(0,5).map((m,i) => ({
                label: m.name,
                data: [m.code, m.analysis, m.strategy, m.speed, m.cn],
                borderColor: ['#7c3aed','#06b6d4','#10b981','#f59e0b','#ef4444'][i],
                backgroundColor: ['rgba(124,58,237,0.1)','rgba(6,182,212,0.1)','rgba(16,185,129,0.1)','rgba(245,158,11,0.1)','rgba(239,68,68,0.1)'][i],
                borderWidth: 2,
            }))
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } },
            scales: { r: { beginAtZero: true, max: 100, ticks: { stepSize: 20 } } }
        }
    });
}

// === OKX GUIDE ===
function renderOKXGuide() {
    const steps = [
        { num:'1', title:'创建API密钥', desc:'OKX官网 → 账户 → API → 创建V5 API Key。权限选择：交易(读写)、读取。务必绑定IP白名单（生产环境强制）。', code:null },
        { num:'2', title:'安装Python环境', desc:'Python 3.10+ 推荐使用虚拟环境', code:'pip install python-okx ccxt websocket-client pandas numpy' },
        { num:'3', title:'连接OKX获取行情', desc:'使用WebSocket实时获取BTC/USDT行情', code:`import asyncio, websockets, json
async def subscribe():
    async with websockets.connect('wss://ws.okx.com:8443/ws/v5/public') as ws:
        await ws.send(json.dumps({"op":"subscribe","args":[{"channel":"tickers","instId":"BTC-USDT"}]}))
        while True:
            data = json.loads(await ws.recv())
            if 'data' in data:
                last = data['data'][0]['last']
                print(f"BTC Price: {last}")
asyncio.run(subscribe())` },
        { num:'4', title:'下单 — 市价单', desc:'最简单快速的下单方式', code:`from okx import Market, Trade, Account
import okx.Account as Account
api_key = "YOUR_API_KEY"
secret_key = "YOUR_SECRET_KEY"
passphrase = "YOUR_PASSPHRASE"

# 市价买入 0.01 BTC
tradeAPI = Trade.TradeAPI(api_key, secret_key, passphrase, False, '0')
result = tradeAPI.place_order(
    instId="BTC-USDT",
    tdMode="cash",      # 现货= cash, 合约= cross/isolated
    side="buy",          # buy/sell
    ordType="market",    # market/limit
    sz="0.01"            # 数量
)
print(result)` },
        { num:'5', title:'限价单 + 止盈止损', desc:'专业交易的核心', code:`# 限价买入
result = tradeAPI.place_order(
    instId="BTC-USDT", tdMode="cash",
    side="buy", ordType="limit",
    sz="0.01", px="95000"  # 限价
)

# 止盈止损单
result = tradeAPI.place_algo_order(
    instId="BTC-USDT", tdMode="cash",
    side="sell", ordType="conditional",
    sz="0.01",
    tpTriggerPx="105000", tpOrdPx="105000",  # 止盈
    slTriggerPx="90000", slOrdPx="90000"     # 止损
)` },
        { num:'6', title:'仓位查询与风控', desc:'实时监控持仓和风险', code:`accountAPI = Account.AccountAPI(api_key, secret_key, passphrase, False, '0')
# 查看余额
balance = accountAPI.get_account_balance()
# 查看持仓
positions = accountAPI.get_positions()

# 风控检查
max_loss_pct = 0.02  # 最大亏损 2%
current_pnl = float(positions['data'][0]['upl'])
if abs(current_pnl) / equity > max_loss_pct:
    tradeAPI.close_positions("BTC-USDT", mgnMode="cross")` },
        { num:'7', title:'TradingView → OKX 自动下单', desc:'Pine Script alert → Webhook → Python → OKX', code:`# Flask webhook接收TradingView alert
from flask import Flask, request
app = Flask(__name__)
@app.route('/webhook', methods=['POST'])
def webhook():
    data = request.json
    side = data['side']  # 'buy' or 'sell'
    # 执行OKX下单逻辑
    execute_okx_order(side)
    return 'OK'
app.run(host='0.0.0.0', port=5000)
# 使用ngrok/cpolar将localhost暴露到公网` },
    ];
    document.getElementById('okxGuide').innerHTML = steps.map(s => `
        <div class="okx-step" data-num="${s.num}">
            <h4>${s.title}</h4>
            <p>${s.desc}${s.code ? '' : ''}</p>
            ${s.code ? `<div class="okx-code">${s.code.replace(/</g,'&lt;').replace(/>/g,'&gt;')}</div>` : ''}
        </div>
    `).join('');
}

// === BOOKS ===
function renderBooks() {
    const books = [
        { level:'beginner', levelText:'入门', title:'《区块链：从数字货币到信用社会》', author:'长铗 / 韩锋', desc:'国内最系统的区块链科普读物，从比特币原理到智能合约全面覆盖。适合零基础入门。' },
        { level:'beginner', levelText:'入门', title:'《Cryptoassets》', author:'Chris Burniske & Jack Tatar', desc:'加密资产投资的经典入门书，涵盖估值框架、资产配置和风险管理。英文阅读首选。' },
        { level:'beginner', levelText:'入门', title:'《日本蜡烛图技术》', author:'史蒂夫·尼森', desc:'K线图分析的圣经。从单根K线到组合形态，交易者必读。' },
        { level:'intermediate', levelText:'进阶', title:'《技术分析实战指南》', author:'约翰·墨菲', desc:'技术分析领域最权威的教科书，全面覆盖图表、指标、周期理论。' },
        { level:'intermediate', levelText:'进阶', title:'《海龟交易法则》', author:'柯蒂斯·费思', desc:'揭秘传奇的海龟交易系统。核心是趋势跟踪+资金管理+纪律执行。强烈推荐！' },
        { level:'intermediate', levelText:'进阶', title:'《量化交易：如何建立自己的算法交易事业》', author:'欧内斯特·陈', desc:'从理论到实践的量化交易入门手册，涵盖回测、执行、风险管理。' },
        { level:'intermediate', levelText:'进阶', title:'《Python金融大数据分析》', author:'伊夫·希尔皮斯科', desc:'用Python处理金融数据的实战指南，pandas/numpy/可视化全覆盖。' },
        { level:'intermediate', levelText:'进阶', title:'《Algorithmic Trading & DMA》', author:'Barry Johnson', desc:'算法交易的全景式教科书，涵盖市场微观结构、订单执行算法。' },
        { level:'advanced', levelText:'高级', title:'《Advances in Financial Machine Learning》', author:'Marcos Lopez de Prado', desc:'金融机器学习的权威著作。标签方法、特征重要性、回测过拟合检测。量化进阶必读。' },
        { level:'advanced', levelText:'高级', title:'《Machine Learning for Asset Managers》', author:'Marcos Lopez de Prado', desc:'资产管理的ML应用，投资组合构建、风险因子分析。学术+实践结合。' },
        { level:'advanced', levelText:'高级', title:'《Option Volatility & Pricing》', author:'Sheldon Natenberg', desc:'期权波动率定价的经典。深入理解期权希腊字母和波动率交易。' },
        { level:'advanced', levelText:'高级', title:'《黑天鹅》', author:'纳西姆·塔勒布', desc:'理解极端事件和尾部风险。交易员的世界观重塑之书。' },
        { level:'advanced', levelText:'高级', title:'《反脆弱》', author:'纳西姆·塔勒布', desc:'从不确定性中获益的哲学。构建抗脆弱交易系统的方法论。' },
        { level:'beginner', levelText:'入门', title:'《股票大作手回忆录》', author:'埃德温·勒菲弗', desc:'Jesse Livermore的传奇交易生涯。不是技术手册，而是交易心态与市场理解的经典。' },
        { level:'intermediate', levelText:'进阶', title:'《通向财务自由之路》', author:'范·K·撒普', desc:'交易系统设计的圣经。重点在资金管理、头寸规模和心理建设。' },
    ];
    document.getElementById('booksGrid').innerHTML = books.map(b => `
        <div class="book-card">
            <span class="book-level ${b.level}">${b.levelText}</span>
            <div class="book-title">${b.title}</div>
            <div class="book-author">${b.author}</div>
            <div class="book-desc">${b.desc}</div>
        </div>
    `).join('');
}

// === ROADMAP ===
function renderRoadmap() {
    const phases = [
        { title:'🌱 萌芽期（第1-2周）', items:['注册OKX/KYC','阅读比特币白皮书','学习区块链基础','安装TradingView','阅读《日本蜡烛图技术》','了解现货/合约区别'] },
        { title:'📗 成长期（第3-6周）', items:['K线形态识别','技术指标学习','TradingView熟练使用','Pine Script基础','模拟交易练习','阅读《海龟交易法则》'] },
        { title:'📊 探索期（第7-12周）', items:['Pine Script编写策略','回测10+策略','了解不同策略类型','LLM辅助分析','记录交易日志','阅读《量化交易》'] },
        { title:'💻 编码期（第13-18周）', items:['Python环境搭建','OKX API接入','WebSocket行情','实现基础下单','部署模拟策略','阅读《Python金融大数据分析》'] },
        { title:'🤖 AI期（第19-24周）', items:['多LLM模型对比','AI辅助策略生成','搭建TradingView→Bot管道','自动化预警系统','实盘小资金测试','阅读ML金融书籍'] },
        { title:'🚀 实战期（第25周+）', items:['多策略组合管理','风控体系建立','实盘资金管理','持续监控优化','多交易所分散','持续学习迭代'] },
    ];
    document.getElementById('roadmapContent').innerHTML = phases.map((p,i) => `
        <div class="rm-phase">
            <h3>${p.title}</h3>
            <div class="rm-items">
                ${p.items.map(item => `<div class="rm-item"><span class="rm-check">☐</span> ${item}</div>`).join('')}
            </div>
        </div>
    `).join('');
}

// === INIT ===
document.addEventListener('DOMContentLoaded', () => {
    renderChecklist();
    renderKnowledgeTree();
    renderTVGuide();
    renderLLMComparison();
    renderOKXGuide();
    renderBooks();
    renderRoadmap();
});
