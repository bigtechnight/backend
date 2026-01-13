const fs = require('fs');

// Читаем файл
const content = fs.readFileSync('src/game.data.ts', 'utf8');

console.log('🧮 Точный расчет нормального statCash\n');

let totalCost = 0;
let totalBadEventsCash = 0;

// Парсим структуру более точно
const lines = content.split('\n');
let inFirstRound = false;
let inSecondRound = false;
let roundStartLine = 0;

// Находим границы раундов
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes("id: 'round_web_app'") && !inFirstRound) {
    inFirstRound = true;
    roundStartLine = i;
    console.log(`🎯 Первый раунд (Web) начинается на строке ${i + 1}`);
  } else if (lines[i].includes("id: 'round_mobile_app'")) {
    inFirstRound = false;
    inSecondRound = true;
    console.log(`📱 Второй раунд (Mobile) начинается на строке ${i + 1}`);
    break;
  }
}

// Считаем затраты только из первого раунда (чтобы избежать дубликатов)
console.log(
  '\n💰 Анализ затрат (только первый раунд для избежания дубликатов):',
);

// Извлекаем первый раунд
const firstRoundEnd = content.indexOf("id: 'round_mobile_app'");
const firstRoundContent = content.substring(0, firstRoundEnd);

// Units в первом раунде
const unitCosts = [];
const unitMatches = firstRoundContent.match(/cost:\s*(\d+),/g);
if (unitMatches) {
  unitMatches.forEach((match) => {
    const cost = parseInt(match.match(/cost:\s*(\d+),/)[1]);
    unitCosts.push(cost);
    totalCost += cost;
  });
  console.log(`📊 Units в первом раунде: ${unitCosts.length}`);
  console.log(
    `💸 Стоимость units: ${unitCosts.reduce((a, b) => a + b, 0).toLocaleString()}`,
  );
}

// TechDebt projects в первом раунде
const techDebtCosts = [];
const techDebtMatches = firstRoundContent.match(
  /type:\s*'techDebt',[\s\S]*?cost:\s*(\d+),/g,
);
if (techDebtMatches) {
  techDebtMatches.forEach((match) => {
    const cost = parseInt(match.match(/cost:\s*(\d+),/)[1]);
    techDebtCosts.push(cost);
    totalCost += cost;
  });
  console.log(`🏗️ TechDebt projects в первом раунде: ${techDebtCosts.length}`);
  console.log(
    `💸 Стоимость techDebt projects: ${techDebtCosts.reduce((a, b) => a + b, 0).toLocaleString()}`,
  );
}

// Actions в первом раунде
const actionCosts = [];
const actionSection = firstRoundContent.match(/actions:\s*\[[\s\S]*?\]/);
if (actionSection) {
  const actionMatches = actionSection[0].match(/cost:\s*(\d+),/g);
  if (actionMatches) {
    actionMatches.forEach((match) => {
      const cost = parseInt(match.match(/cost:\s*(\d+),/)[1]);
      actionCosts.push(cost);
      totalCost += cost;
    });
    console.log(`🎯 Actions в первом раунде: ${actionCosts.length}`);
    console.log(
      `💸 Стоимость actions: ${actionCosts.reduce((a, b) => a + b, 0).toLocaleString()}`,
    );
  }
}

// Анализ худших событий из ВСЕГО файла (так как события уникальны)
console.log(
  '\n💥 Анализ худших событий (все BAD events с отрицательным cash):',
);

const badEvents = [];
const badEventMatches = content.match(
  /type:\s*EventType\.BAD,[\s\S]*?profits:\s*\{[^}]*cash:\s*(-\d+)[^}]*\}/g,
);

if (badEventMatches) {
  const eventCashValues = new Set(); // Используем Set для уникальных значений

  badEventMatches.forEach((match) => {
    const cashMatch = match.match(/cash:\s*(-\d+)/);
    if (cashMatch) {
      const cash = parseInt(cashMatch[1]);
      eventCashValues.add(cash);
    }
  });

  const uniqueBadCashValues = Array.from(eventCashValues).sort((a, b) => a - b);

  console.log(`Найдено ${badEventMatches.length} плохих событий`);
  console.log(`Уникальных значений потерь: ${uniqueBadCashValues.length}`);

  // Показываем худшие события
  console.log('Топ-10 худших событий по потерям:');
  uniqueBadCashValues.slice(0, 10).forEach((cash, index) => {
    console.log(`  ${index + 1}. ${cash.toLocaleString()}`);
  });

  // Берем одно худшее событие каждого типа (по одному уникальному значению)
  totalBadEventsCash = uniqueBadCashValues.reduce((sum, cash) => sum + cash, 0);
  console.log(
    `💸 Суммарные потери от всех типов худших событий: ${totalBadEventsCash.toLocaleString()}`,
  );
}

// Итоговый расчет
console.log('\n📋 ИТОГОВЫЙ РАСЧЕТ:');
console.log(`💰 Общие затраты: ${totalCost.toLocaleString()}`);
console.log(
  `  - Units: ${unitCosts.reduce((a, b) => a + b, 0).toLocaleString()}`,
);
console.log(
  `  - TechDebt Projects: ${techDebtCosts.reduce((a, b) => a + b, 0).toLocaleString()}`,
);
console.log(
  `  - Actions: ${actionCosts.reduce((a, b) => a + b, 0).toLocaleString()}`,
);
console.log(`💥 Потенциальные потери: ${totalBadEventsCash.toLocaleString()}`);

const minRequiredCash = totalCost + Math.abs(totalBadEventsCash);
const recommendedCash = Math.round(minRequiredCash * 1.2); // +20% запас

console.log(`\n🎯 РЕКОМЕНДАЦИИ:`);
console.log(`💡 Минимальный statCash: ${minRequiredCash.toLocaleString()}`);
console.log(
  `✅ Рекомендуемый statCash (с 20% запасом): ${recommendedCash.toLocaleString()}`,
);

// Текущий statCash
const currentStatCashMatch = content.match(/statCash:\s*(\d+)/);
if (currentStatCashMatch) {
  const currentStatCash = parseInt(currentStatCashMatch[1]);
  console.log(`📊 Текущий statCash: ${currentStatCash.toLocaleString()}`);

  if (currentStatCash >= recommendedCash) {
    console.log('🎉 Текущий statCash более чем достаточен!');
  } else if (currentStatCash >= minRequiredCash) {
    console.log(
      '⚠️  Текущий statCash минимально достаточен, но рекомендуется увеличить',
    );
  } else {
    console.log(
      `❌ Недостаточно! Нужно увеличить на ${(recommendedCash - currentStatCash).toLocaleString()}`,
    );
  }
}
