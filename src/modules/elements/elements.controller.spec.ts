import { Test, TestingModule } from '@nestjs/testing';
import { ElementsController } from './elements.controller';
import { ElementsService } from './elements.service';
import { GetElementsResponseDto } from './dtos/element.dto';

describe('ElementsController', () => {
  let controller: ElementsController;
  let service: ElementsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ElementsController],
      providers: [ElementsService],
    }).compile();

    controller = module.get<ElementsController>(ElementsController);
    service = module.get<ElementsService>(ElementsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getAllElements', () => {
    it('should return all elements', () => {
      const result: GetElementsResponseDto = controller.getAllElements();

      expect(result).toBeDefined();
      expect(result.success).toBe(true);
      expect(result.count).toBe(9);
      expect(result.data.length).toBe(9);
    });

    it('should call service.getAllElements', () => {
      const spy = jest.spyOn(service, 'getAllElements');
      controller.getAllElements();

      expect(spy).toHaveBeenCalled();
      expect(spy).toHaveBeenCalledTimes(1);
    });

    it('should return response with success property', () => {
      const result = controller.getAllElements();

      expect(result).toHaveProperty('success');
      expect(typeof result.success).toBe('boolean');
    });

    it('should return response with data array', () => {
      const result = controller.getAllElements();

      expect(result).toHaveProperty('data');
      expect(Array.isArray(result.data)).toBe(true);
    });

    it('should return response with count', () => {
      const result = controller.getAllElements();

      expect(result).toHaveProperty('count');
      expect(typeof result.count).toBe('number');
    });

    it('should return correct number of elements', () => {
      const result = controller.getAllElements();

      expect(result.count).toBe(result.data.length);
      expect(result.count).toBeGreaterThan(0);
    });

    it('should return elements with id property', () => {
      const result = controller.getAllElements();

      result.data.forEach((element) => {
        expect(element).toHaveProperty('id');
        expect(typeof element.id).toBe('number');
      });
    });

    it('should return elements with name property', () => {
      const result = controller.getAllElements();

      result.data.forEach((element) => {
        expect(element).toHaveProperty('name');
        expect(typeof element.name).toBe('string');
        expect(element.name.length).toBeGreaterThan(0);
      });
    });

    it('should return consistent data', () => {
      const result1 = controller.getAllElements();
      const result2 = controller.getAllElements();

      expect(result1).toEqual(result2);
    });
  });
});
