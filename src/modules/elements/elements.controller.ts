import { Controller, Get } from '@nestjs/common';
import { ElementsService } from './elements.service';
import { GetElementsResponseDto } from './dtos/element.dto';

@Controller('api/v1')
export class ElementsController {
  constructor(private readonly elementsService: ElementsService) {}

  /**
   * GET /api/v1/elements
   * Obtiene todos los elementos disponibles
   *
   * @returns GetElementsResponseDto - Array de elementos con conteo
   */
  @Get('elements')
  getAllElements(): GetElementsResponseDto {
    return this.elementsService.getAllElements();
  }
}
