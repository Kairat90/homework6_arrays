const queue = ['Арман', 'Динара', 'Ерлан'];
queue.push('Серик');
queue.unshift('Айгуль');
const currentClient = queue.shift();
console.log(`К окну номер 1 приглашается: ${currentClient}`);
console.log(`Остаток очереди: ${queue.join(', ')}`);