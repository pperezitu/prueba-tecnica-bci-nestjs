import { Test, TestingModule } from '@nestjs/testing';
import { ElementsService } from './elements.service';
import { GetElementsResponseDto } from './dtos/element.dto';

describe('ElementsService', () => {
  let service: ElementsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ElementsService],
    }).compile();

    service = module.get<ElementsService>(ElementsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getAllElements', () => {
    it('should return all elements', () => {
      const result: GetElementsResponseDto = service.getAllElements();

      expect(result).toBeDefined();
      expect(result.success).toBe(true);
      expect(Array.isArray(result.data)).toBe(true);
      expect(result.count).toBe(9);
      expect(result.data.length).toBe(9);
    });

    it('should return elements with correct structure', () => {
      const result = service.getAllElements();
      const firstElement = result.data[0];

      expect(firstElement).toHaveProperty('id');
      expect(firstElement).toHaveProperty('name');
      expect(firstElement).toHaveProperty('size');
      expect(firstElement).toHaveProperty('age');
      expect(firstElement).toHaveProperty('bounty');
      expect(firstElement).toHaveProperty('crew');
      expect(firstElement).toHaveProperty('job');
      expect(firstElement).toHaveProperty('status');
    });

    it('should return elements with valid crew structure', () => {
      const result = service.getAllElements();
      const firstElement = result.data[0];

      expect(firstElement.crew).toHaveProperty('id');
      expect(firstElement.crew).toHaveProperty('name');
      expect(firstElement.crew).toHaveProperty('status');
      expect(firstElement.crew).toHaveProperty('is_yonko');
      expect(typeof firstElement.crew.is_yonko).toBe('boolean');
    });

    it('should return Monkey D Luffy as first element', () => {
      const result = service.getAllElements();
      const firstElement = result.data[0];

      expect(firstElement.id).toBe(1);
      expect(firstElement.name).toBe('Monkey D Luffy');
      expect(firstElement.job).toBe('Captain');
    });

    it('should return Brook as last element', () => {
      const result = service.getAllElements();
      const lastElement = result.data[8];

      expect(lastElement.id).toBe(9);
      expect(lastElement.name).toBe('Brook');
      expect(lastElement.job).toBe('Musician');
    });

    it('should return elements with optional fruit property', () => {
      const result = service.getAllElements();

      // Luffy tiene fruta
      expect(result.data[0].fruit).toBeDefined();
      expect(result.data[0].fruit).toHaveProperty('id');
      expect(result.data[0].fruit).toHaveProperty('name');
      expect(result.data[0].fruit).toHaveProperty('type');

      // Zoro no tiene fruta
      expect(result.data[1].fruit).toBeUndefined();
    });

    it('should return count matching data length', () => {
      const result = service.getAllElements();

      expect(result.count).toBe(result.data.length);
    });

    it('should always return success as true', () => {
      const result = service.getAllElements();

      expect(result.success).toBe(true);
    });

    it('should return consistent data on multiple calls', () => {
      const result1 = service.getAllElements();
      const result2 = service.getAllElements();

      expect(result1.data).toEqual(result2.data);
      expect(result1.count).toEqual(result2.count);
      expect(result1.success).toEqual(result2.success);
    });
  });
});
