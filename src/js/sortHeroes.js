// Сортирует героев по уровню здоровья в порядке убывания
export function sortHeroesByHealth(heroes) {
  if (!Array.isArray(heroes)) {
    throw new Error('Необходимо передать массив героев');
  }

  heroes.forEach((hero, index) => {
    if (!hero || typeof hero !== 'object') {
      throw new Error(`Герой с индексом ${index} должен быть объектом`);
    }
    if (typeof hero.health !== 'number') {
      throw new Error(`Поле health у героя с индексом ${index} должно быть числом`);
    }
  });

  return [...heroes].sort((a, b) => b.health - a.health);
}
