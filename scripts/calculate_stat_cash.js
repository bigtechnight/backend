const fs = require('fs');

// Читаем файл
const content = fs.readFileSync('src/game.data.ts', 'utf8');

// Парсим данные из файла (упрощенный парсинг)
let totalCost = 0;
let totalBadEventsCash = 0;

console.log('🧮 Расчет нормального statCash\n');

// Ищем все cost в units
const unitCostMatches = content.match(/cost:\s*(\d+),/g);
if (unitCostMatches) {
  console.log('💰 Затраты на units:');
  unitCostMatches.forEach((match, index) => {
    const cost = parseInt(match.match(/cost:\s*(\d+),/)[1]);
    totalCost += cost;
    if (index < 10) {
      // показываем первые 10 для примера
      console.log(`  Unit ${index + 1}: ${cost.toLocaleString()}`);
    }
  });
  if (unitCostMatches.length > 10) {
    console.log(`  ... и еще ${unitCostMatches.length - 10} units`);
  }
  console.log(`📊 Всего units найдено: ${unitCostMatches.length}`);
  console.log(`💸 Общая стоимость units: ${totalCost.toLocaleString()}\n`);
}

// Ищем затраты в projects (некоторые projects имеют cost)
const projectCostMatches = content.match(
  /type:\s*'techDebt',[\s\S]*?cost:\s*(\d+),/g,
);
if (projectCostMatches) {
  console.log('🏗️ Затраты на techDebt projects:');
  let projectCosts = 0;
  projectCostMatches.forEach((match, index) => {
    const cost = parseInt(match.match(/cost:\s*(\d+),/)[1]);
    projectCosts += cost;
    console.log(`  TechDebt Project ${index + 1}: ${cost.toLocaleString()}`);
  });
  totalCost += projectCosts;
  console.log(
    `💸 Общая стоимость techDebt projects: ${projectCosts.toLocaleString()}\n`,
  );
}

// Ищем затраты в actions
const actionCostMatches = content.match(/actions:\s*\[[\s\S]*?\]/)[0];
if (actionCostMatches) {
  const actionCosts = actionCostMatches.match(/cost:\s*(\d+),/g);
  if (actionCosts) {
    console.log('🎯 Затраты на actions:');
    let actionTotalCost = 0;
    actionCosts.forEach((match, index) => {
      const cost = parseInt(match.match(/cost:\s*(\d+),/)[1]);
      actionTotalCost += cost;
      console.log(`  Action ${index + 1}: ${cost.toLocaleString()}`);
    });
    totalCost += actionTotalCost;
    console.log(
      `💸 Общая стоимость actions: ${actionTotalCost.toLocaleString()}\n`,
    );
  }
}

// Ищем худшие события (с отрицательным cash)
console.log('💥 Анализ худших событий (BAD events с отрицательным cash):');
const badEventMatches = content.match(
  /type:\s*EventType\.BAD,[\s\S]*?profits:\s*\{[\s\S]*?cash:\s*(-?\d+)[\s\S]*?\}/g,
);

if (badEventMatches) {
  const badCashEvents = [];

  badEventMatches.forEach((match, index) => {
    const cashMatch = match.match(/cash:\s*(-?\d+)/);
    if (cashMatch) {
      const cash = parseInt(cashMatch[1]);
      if (cash < 0) {
        badCashEvents.push(cash);
      }
    }
  });

  // Сортируем по убыванию (самые плохие первыми)
  badCashEvents.sort((a, b) => a - b);

  console.log(
    `Найдено ${badCashEvents.length} плохих событий с отрицательным cash:`,
  );
  badCashEvents.slice(0, 10).forEach((cash, index) => {
    console.log(`  Bad Event ${index + 1}: ${cash.toLocaleString()}`);
  });

  if (badCashEvents.length > 10) {
    console.log(`  ... и еще ${badCashEvents.length - 10} плохих событий`);
  }

  // Берем самое худшее событие из каждой категории (упрощенно - берем все уникальные значения)
  const uniqueBadEvents = [...new Set(badCashEvents)];
  totalBadEventsCash = uniqueBadEvents.reduce((sum, cash) => sum + cash, 0);

  console.log(
    `💸 Потенциальные потери от худших событий: ${totalBadEventsCash.toLocaleString()}\n`,
  );
}

// Итоговый расчет
console.log('📋 ИТОГОВЫЙ РАСЧЕТ:');
console.log(
  `💰 Общие затраты (units + projects + actions): ${totalCost.toLocaleString()}`,
);
console.log(
  `💥 Потенциальные потери от худших событий: ${totalBadEventsCash.toLocaleString()}`,
);

const recommendedStatCash =
  totalCost + Math.abs(totalBadEventsCash) + totalCost * 0.2; // +20% запас
console.log(
  `🎯 Рекомендуемый statCash (с 20% запасом): ${Math.round(recommendedStatCash).toLocaleString()}`,
);

// Текущий statCash
const currentStatCashMatch = content.match(/statCash:\s*(\d+)/);
if (currentStatCashMatch) {
  const currentStatCash = parseInt(currentStatCashMatch[1]);
  console.log(`📊 Текущий statCash: ${currentStatCash.toLocaleString()}`);

  if (currentStatCash >= recommendedStatCash) {
    console.log('✅ Текущий statCash достаточен!');
  } else {
    console.log(
      `⚠️  Рекомендуется увеличить statCash на ${Math.round(recommendedStatCash - currentStatCash).toLocaleString()}`,
    );
  }
}
