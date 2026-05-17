const indexData = [
  {
    name: "纳斯达克 100",
    region: "美国科技成长",
    pe: 31.8,
    pb: 7.6,
    percentile: 72,
    drawdown: "-18%",
    signal: "watch",
    signalText: "估值偏高 · 观察",
    allocation: 25,
    risk: "科技股集中度高，受美元利率、AI 资本开支和汇率波动影响明显。",
  },
  {
    name: "上证 50",
    region: "中国大盘蓝筹",
    pe: 10.4,
    pb: 1.2,
    percentile: 28,
    drawdown: "-31%",
    signal: "buy",
    signalText: "估值较低 · 可加投",
    allocation: 45,
    risk: "金融与消费权重较高，需关注国内经济复苏、分红稳定性和政策预期。",
  },
  {
    name: "亚太成长基金",
    region: "亚太多市场成长",
    pe: 22.6,
    pb: 3.4,
    percentile: 46,
    drawdown: "-24%",
    signal: "hold",
    signalText: "估值中性 · 维持",
    allocation: 30,
    risk: "跨市场配置会受到日本、印度、东南亚市场估值与多币种汇率共同影响。",
  },
];

function formatCurrency(value) {
  return new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    maximumFractionDigits: 0,
  }).format(value);
}

function renderIndexCards() {
  const grid = document.querySelector("#indexGrid");
  grid.innerHTML = indexData
    .map(
      (item) => `
        <article class="index-card">
          <header>
            <div>
              <h3>${item.name}</h3>
              <p>${item.region}</p>
            </div>
            <span class="tag ${item.signal}">${item.signalText}</span>
          </header>
          <div class="metrics" aria-label="${item.name} 指标">
            <div class="metric-row"><span>市盈率 PE</span><strong>${item.pe}x</strong></div>
            <div class="metric-row"><span>市净率 PB</span><strong>${item.pb}x</strong></div>
            <div class="metric-row"><span>历史估值分位</span><strong>${item.percentile}%</strong></div>
            <div class="percentile" aria-hidden="true"><span style="width: ${item.percentile}%"></span></div>
            <div class="metric-row"><span>近三年最大回撤</span><strong>${item.drawdown}</strong></div>
          </div>
          <p class="risk"><strong>风险关注：</strong>${item.risk}</p>
        </article>
      `,
    )
    .join("");
}

function renderAllocation(amount = 3000) {
  const allocation = document.querySelector("#allocation");
  allocation.innerHTML = indexData
    .map((item) => {
      const money = (amount * item.allocation) / 100;
      return `
        <div class="allocation-row">
          <strong><span class="dot ${item.signal}"></span>${item.name}</strong>
          <div class="allocation-bar" aria-label="${item.name} 分配 ${item.allocation}%">
            <span style="width: ${item.allocation}%"></span>
          </div>
          <span>${item.allocation}% · ${formatCurrency(money)}</span>
        </div>
      `;
    })
    .join("");

  allocation.insertAdjacentHTML(
    "beforeend",
    `<p>建议解读：上证 50 估值分位较低，权重略高；纳斯达克 100 仍保留仓位但避免一次性重仓；亚太成长作为区域分散配置维持中性。</p>`,
  );
}

function bindPlanner() {
  const form = document.querySelector("#plannerForm");
  const input = document.querySelector("#monthlyAmount");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const amount = Math.max(Number(input.value) || 0, 300);
    input.value = amount;
    renderAllocation(amount);
  });
}

renderIndexCards();
renderAllocation();
bindPlanner();
