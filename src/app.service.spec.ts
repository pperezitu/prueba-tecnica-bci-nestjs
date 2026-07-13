import { Test, TestingModule } from '@nestjs/testing';
import { AppService } from './app.service';

describe('AppService', () => {
  let service: AppService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AppService],
    }).compile();

    service = module.get<AppService>(AppService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getWelcomePage', () => {
    it('should return HTML string', () => {
      const result = service.getWelcomePage();

      expect(typeof result).toBe('string');
      expect(result.length).toBeGreaterThan(0);
    });

    it('should return HTML with DOCTYPE', () => {
      const result = service.getWelcomePage();

      expect(result).toContain('<!DOCTYPE html>');
    });

    it('should return HTML with proper structure', () => {
      const result = service.getWelcomePage();

      expect(result).toContain('<html');
      expect(result).toContain('<head>');
      expect(result).toContain('<body>');
      expect(result).toContain('</body>');
      expect(result).toContain('</html>');
    });

    it('should include title tag', () => {
      const result = service.getWelcomePage();

      expect(result).toContain('<title>');
      expect(result).toContain('Servidor NestJS BFF - Iniciado');
    });

    it('should include meta tags', () => {
      const result = service.getWelcomePage();

      expect(result).toContain('charset');
      expect(result).toContain('viewport');
    });

    it('should include style tag', () => {
      const result = service.getWelcomePage();

      expect(result).toContain('<style>');
      expect(result).toContain('</style>');
    });

    it('should include status indicator', () => {
      const result = service.getWelcomePage();

      expect(result).toContain('Servidor en línea');
    });

    it('should include server info', () => {
      const result = service.getWelcomePage();

      expect(result).toContain('localhost:3000');
      expect(result).toContain('NestJS');
      expect(result).toContain('development');
    });

    it('should include endpoints section', () => {
      const result = service.getWelcomePage();

      expect(result).toContain('Endpoints Disponibles');
      expect(result).toContain('/api/v1/elements');
    });

    it('should include buttons', () => {
      const result = service.getWelcomePage();

      expect(result).toContain('Ver API de Elementos');
      expect(result).toContain('Documentación');
    });

    it('should include footer with project info', () => {
      const result = service.getWelcomePage();

      expect(result).toContain('Prueba Técnica BCI');
      expect(result).toContain('Migración Express');
    });

    it('should be consistent on multiple calls', () => {
      const result1 = service.getWelcomePage();
      const result2 = service.getWelcomePage();

      expect(result1).toEqual(result2);
    });

    it('should have valid HTML lang attribute', () => {
      const result = service.getWelcomePage();

      expect(result).toContain('lang="es"');
    });

    it('should include CSS animation keyframes', () => {
      const result = service.getWelcomePage();

      expect(result).toContain('@keyframes');
      expect(result).toContain('pulse');
    });

    it('should include media query for responsive design', () => {
      const result = service.getWelcomePage();

      expect(result).toContain('@media');
      expect(result).toContain('max-width: 600px');
    });
  });
});
