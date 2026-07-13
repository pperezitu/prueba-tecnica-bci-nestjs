export class CrewDto {
  id: number;
  name: string;
  description: string | null;
  status: string;
  number: string;
  roman_name: string;
  total_prime: string;
  is_yonko: boolean;
}

export class FruitDto {
  id: number;
  name: string;
  description: string;
  type: string;
  roman_name: string;
  filename?: string;
}

export class ElementDto {
  id: number;
  name: string;
  size: string;
  age: string;
  bounty: string;
  crew: CrewDto;
  fruit?: FruitDto;
  job: string;
  status: string;
}

export class GetElementsResponseDto {
  success: boolean;
  data: ElementDto[];
  count: number;
}
