import { Injectable } from '@nestjs/common';
import { GameEventDto } from '../dto/game-event.dto';
import { EventType } from '../types/event-type.enum';

@Injectable()
export class EventService {
  /**
   * Получает случайное событие на основе уровня Tech Debt и списка событий
   * При 0% Tech debt: 80% хороших, 20% негативных событий
   * На каждые 15% Tech debt: +10% к вероятности негативных событий
   *
   * @param techDebtPercentage - текущий уровень tech debt в процентах
   * @param events - список доступных событий
   * @returns случайное событие или null если список пуст
   */
  getRandomEventByTechDebt(
    techDebtPercentage: number,
    events: GameEventDto[],
  ): GameEventDto | null {
    if (events.length === 0) {
      return null;
    }

    // Разделяем события по типам
    const goodEvents = events.filter((event) => event.type === EventType.GOOD);
    const badEvents = events.filter(
      (event) =>
        event.type === EventType.BAD || event.type === EventType.SUPERBAD,
    );

    if (goodEvents.length === 0 && badEvents.length === 0) {
      return null;
    }

    // Вычисляем вероятность негативных событий
    const badEventProbability =
      this.calculateBadEventProbability(techDebtPercentage);

    // Генерируем случайное число от 0 до 100
    const randomValue = Math.random() * 100;

    // Определяем тип события на основе вероятности
    const shouldSelectBadEvent = randomValue < badEventProbability;

    if (shouldSelectBadEvent && badEvents.length > 0) {
      // Выбираем случайное негативное событие
      return this.getRandomEventFromArray(badEvents);
    } else if (goodEvents.length > 0) {
      // Выбираем случайное хорошее событие
      return this.getRandomEventFromArray(goodEvents);
    }

    // Если нет событий нужного типа, выбираем из любых доступных
    return this.getRandomEventFromArray(events);
  }

  /**
   * Вычисляет вероятность негативных событий на основе Tech Debt
   * Базовая вероятность: 20% при 0% Tech Debt
   * +10% за каждые 15% Tech Debt
   */
  private calculateBadEventProbability(techDebtPercentage: number): number {
    const baseBadProbability = 20; // 20% базовая вероятность негативных событий
    const techDebtGroups = Math.floor(techDebtPercentage / 15); // Количество групп по 15%
    const additionalProbability = techDebtGroups * 10; // +10% за каждую группу

    // Ограничиваем максимальную вероятность до 100%
    return Math.min(baseBadProbability + additionalProbability, 100);
  }

  /**
   * Возвращает случайное событие из массива
   */
  private getRandomEventFromArray(events: GameEventDto[]): GameEventDto {
    const randomIndex = Math.floor(Math.random() * events.length);
    return events[randomIndex];
  }
}
