const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

const styles = `
    * { box-sizing: border-box; }
    body {
        font-family: 'Segoe UI', Roboto, Arial, sans-serif;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
        margin: 0;
        padding: 16px;
    }
    .card {
        background: #fff;
        padding: 36px;
        border-radius: 20px;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
        width: 100%;
        max-width: 400px;
        animation: fadeIn 0.4s ease-out;
    }
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(12px); }
        to { opacity: 1; transform: translateY(0); }
    }
    .icon {
        width: 64px;
        height: 64px;
        margin: 0 auto 14px;
        border-radius: 50%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 30px;
        box-shadow: 0 6px 16px rgba(102, 126, 234, 0.4);
    }
    h1 { font-size: 1.6rem; margin: 0 0 6px; color: #2d3748; text-align: center; }
    .subtitle { margin: 0 0 24px; color: #718096; text-align: center; font-size: 0.95rem; }
    label { display: block; margin-bottom: 18px; color: #4a5568; font-weight: 600; font-size: 0.95rem; }
    .field { position: relative; margin-top: 8px; }
    input {
        display: block;
        width: 100%;
        padding: 12px 48px 12px 14px;
        border: 2px solid #e2e8f0;
        border-radius: 10px;
        font-size: 1rem;
        transition: border-color 0.2s, box-shadow 0.2s;
    }
    input:focus {
        outline: none;
        border-color: #667eea;
        box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.25);
    }
    .unit {
        position: absolute;
        right: 14px;
        top: 50%;
        transform: translateY(-50%);
        color: #a0aec0;
        font-weight: 600;
        pointer-events: none;
    }
    .button {
        display: block;
        width: 100%;
        padding: 14px;
        margin-top: 8px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: #fff;
        border: none;
        border-radius: 10px;
        font-size: 1rem;
        font-weight: 600;
        text-align: center;
        text-decoration: none;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        transition: transform 0.15s, box-shadow 0.15s;
    }
    .button:hover { transform: translateY(-1px); box-shadow: 0 6px 16px rgba(102, 126, 234, 0.5); }
    .button:active { transform: translateY(0); }
    .result { padding: 24px; border-radius: 14px; margin-bottom: 20px; text-align: center; border: 2px solid; }
    .result .label { margin: 0; font-size: 0.95rem; opacity: 0.8; }
    .result .value { margin: 6px 0 12px; font-size: 3rem; font-weight: 700; line-height: 1; }
    .badge { display: inline-block; padding: 6px 16px; border-radius: 999px; font-weight: 600; font-size: 0.95rem; color: #fff; }
    .blue { background: #ebf8ff; border-color: #3182ce; color: #2c5282; }
    .blue .badge { background: #3182ce; }
    .green { background: #f0fff4; border-color: #38a169; color: #276749; }
    .green .badge { background: #38a169; }
    .yellow { background: #fffff0; border-color: #d69e2e; color: #744210; }
    .yellow .badge { background: #d69e2e; }
    .red { background: #fff5f5; border-color: #e53e3e; color: #9b2c2c; }
    .red .badge { background: #e53e3e; }
    .scale { position: relative; margin-top: 22px; }
    .bar { display: flex; height: 10px; border-radius: 999px; overflow: hidden; }
    .seg { display: block; }
    .seg.blue { background: #3182ce; }
    .seg.green { background: #38a169; }
    .seg.yellow { background: #d69e2e; }
    .seg.red { background: #e53e3e; }
    .marker {
        position: absolute;
        top: -5px;
        width: 20px;
        height: 20px;
        margin-left: -10px;
        border-radius: 50%;
        background: #fff;
        border: 4px solid #2d3748;
        box-sizing: border-box;
    }
    .error { padding: 14px 16px; border-radius: 10px; background: #fff5f5; border-left: 4px solid #e53e3e; color: #9b2c2c; margin-bottom: 20px; line-height: 1.4; }
    @media (max-width: 480px) {
        .card { padding: 24px; }
        .result .value { font-size: 2.5rem; }
    }
`;

function renderPage(title, content) {
    return `<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${title}</title>
    <style>${styles}</style>
</head>
<body>
    <div class="card">
        ${content}
    </div>
</body>
</html>`;
}

app.get('/', (req, res) => {
    res.send(renderPage('BMI Calculator', `
        <div class="icon">⚖️</div>
        <h1>Калькулятор BMI</h1>
        <p class="subtitle">Узнайте индекс массы тела</p>
        <form method="POST" action="/calculate-bmi">
            <label>Вес
                <div class="field">
                    <input type="number" name="weight" step="any" min="0" placeholder="70" required>
                    <span class="unit">кг</span>
                </div>
            </label>
            <label>Рост, например 1.75
                <div class="field">
                    <input type="text" name="height" inputmode="decimal" placeholder="1.75"
                           pattern="[0-9]+\\.[0-9]+"
                           title="Рост в метрах с точкой, например 1.75"
                           required>
                    <span class="unit">м</span>
                </div>
            </label>
            <button class="button" type="submit">Рассчитать BMI</button>
        </form>
    `));
});

app.post('/calculate-bmi', (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);
    const heightIsDecimal = /^[0-9]+\.[0-9]+$/.test(req.body.height);

    if (!Number.isFinite(weight) || weight <= 0 || !heightIsDecimal || !Number.isFinite(height) || height <= 0) {
        return res.status(400).send(renderPage('Ошибка', `
            <div class="error">Введите вес больше 0 и рост больше 0 в метрах с точкой, например 1.75</div>
            <a class="button" href="/">Вернуться к форме</a>
        `));
    }

    const bmi = weight / (height * height);
    const position = Math.min(Math.max((bmi - 10) / 30 * 100, 0), 100).toFixed(1);
    let category;
    let color;

    if (bmi < 18.5) {
        category = 'Недовес';
        color = 'blue';
    } else if (bmi < 25) {
        category = 'Норма';
        color = 'green';
    } else if (bmi < 30) {
        category = 'Избыточный вес';
        color = 'yellow';
    } else {
        category = 'Ожирение';
        color = 'red';
    }

    res.send(renderPage('Результат BMI', `
        <div class="icon">⚖️</div>
        <h1>Результат</h1>
        <p class="subtitle">Ваш индекс массы тела</p>
        <div class="result ${color}">
            <p class="label">BMI</p>
            <p class="value">${bmi.toFixed(1)}</p>
            <span class="badge">${category}</span>
        </div>
        <div class="scale">
            <div class="bar">
                <span class="seg blue" style="flex: 8.5"></span>
                <span class="seg green" style="flex: 6.5"></span>
                <span class="seg yellow" style="flex: 5"></span>
                <span class="seg red" style="flex: 10"></span>
            </div>
            <span class="marker" style="left: ${position}%"></span>
        </div>
        <a class="button" href="/">Рассчитать ещё раз</a>
    `));
});

app.listen(PORT, () => {
    console.log(`Сервер готов на http://localhost:${PORT}`);
});
