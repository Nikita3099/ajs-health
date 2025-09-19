import getHealthStatus from '../src/index';

describe('getHealthStatus', () => {
  test('healthy if health > 50', () => {
    expect(getHealthStatus({ name: 'Маг', health: 90 })).toBe('healthy');
  });
  test('wounded if 15 <= health <= 50', () => {
    expect(getHealthStatus({ name: 'Воин', health: 30 })).toBe('wounded');
  });
  test('critical if health < 15', () => {
    expect(getHealthStatus({ name: 'Лучник', health: 10 })).toBe('critical');
  });
});
