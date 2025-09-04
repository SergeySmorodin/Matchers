import { sortHeroesByHealth } from '../sortHeroes';

describe('sortHeroesByHealth', () => {
  test('сортирует героев по убыванию здоровья', () => {
    const heroes = [
      { name: 'мечник', health: 10 },
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
    ];
    const expected = [
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
      { name: 'мечник', health: 10 },
    ];
    expect(sortHeroesByHealth(heroes)).toEqual(expected);
  });

    describe('обработка ошибок', () => {
      test.each([
        [null, 'Необходимо передать массив героев'],
        [['string'], 'Герой с индексом 0 должен быть объектом'],
        [[{ name: 'герой', health: '100' }], 'Поле health у героя с индексом 0 должно быть числом'],
      ])('input: %p throws: %s', (input, expectedError) => {
        expect(() => sortHeroesByHealth(input)).toThrow(expectedError);
      });
    });
});
