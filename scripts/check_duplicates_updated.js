const fs = require('fs');

const content = fs.readFileSync('src/game.data.ts', 'utf8');

// Извлекаем все ID из файла
const idMatches = content.match(/id:\s*['"]([^'"]+)['"]/g);
const ids = idMatches
  ? idMatches.map((match) => match.match(/id:\s*['"]([^'"]+)['"]/)[1])
  : [];

console.log('Всего найдено ID:', ids.length);

// Ищем дубликаты
const idCounts = {};
const duplicates = [];

ids.forEach((id) => {
  idCounts[id] = (idCounts[id] || 0) + 1;
  if (idCounts[id] === 2) {
    duplicates.push(id);
  }
});

if (duplicates.length > 0) {
  console.log('\n🚨 НАЙДЕНЫ ДУБЛИКАТЫ ID:');
  duplicates.forEach((id) => {
    console.log(`- ${id} (встречается ${idCounts[id]} раз)`);
  });

  console.log('\n📍 Позиции дубликатов в файле:');
  const lines = content.split('\n');
  duplicates.forEach((dupId) => {
    lines.forEach((line, index) => {
      if (line.includes(`id: '${dupId}'`) || line.includes(`id: "${dupId}"`)) {
        console.log(`  ${dupId} на строке ${index + 1}: ${line.trim()}`);
      }
    });
  });
} else {
  console.log('\n✅ Дубликатов ID не найдено!');
}

console.log('\n📊 Статистика по типам ID:');
const typeStats = {};
ids.forEach((id) => {
  const type = id.split('_')[0];
  typeStats[type] = (typeStats[type] || 0) + 1;
});

Object.entries(typeStats)
  .sort((a, b) => b[1] - a[1])
  .forEach(([type, count]) => {
    console.log(`- ${type}: ${count}`);
  });

// Проверяем разделение на web и mobile
console.log('\n🔍 Анализ web vs mobile:');
const webIds = ids.filter((id) => id.includes('_web_'));
const mobileIds = ids.filter((id) => id.includes('_mobile_'));

console.log(`- ID с 'web': ${webIds.length}`);
console.log(`- ID с 'mobile': ${mobileIds.length}`);

if (webIds.length > 0) {
  console.log('\n📋 Примеры web ID:');
  webIds.slice(0, 5).forEach((id) => console.log(`  - ${id}`));
}

if (mobileIds.length > 0) {
  console.log('\n📋 Примеры mobile ID:');
  mobileIds.slice(0, 5).forEach((id) => console.log(`  - ${id}`));
}
