export type DogBreed = {
  id: string;
  name: string;
  description: string;
  life: { min: number; max: number };
  hypoallergenic: boolean;
};

export type DogBreedsPage = {
  breeds: Array<DogBreed>;
  page: number;
  totalPages: number;
  totalRecords: number;
};

export type DogBreedDetail = DogBreed & {
  maleWeight: { min: number; max: number };
  femaleWeight: { min: number; max: number };
};

export const DOGS_PER_PAGE = 12;

export async function fetchDogBreeds(page: number): Promise<DogBreedsPage> {
  const url = `https://dogapi.dog/api/v2/breeds?page[number]=${page}&page[size]=${DOGS_PER_PAGE}`;
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) {
    throw new Error(`Failed to fetch dog breeds: ${res.status}`);
  }

  const json = (await res.json()) as {
    data: Array<{
      id: string;
      attributes: {
        name: string;
        description: string;
        life: { min: number; max: number };
        hypoallergenic: boolean;
      };
    }>;
    meta: { pagination: { current: number; last: number; records: number } };
  };

  return {
    breeds: json.data.map((d) => ({
      id: d.id,
      name: d.attributes.name,
      description: d.attributes.description,
      life: d.attributes.life,
      hypoallergenic: d.attributes.hypoallergenic,
    })),
    page: json.meta.pagination.current,
    totalPages: json.meta.pagination.last,
    totalRecords: json.meta.pagination.records,
  };
}

export async function fetchDogBreed(id: string): Promise<DogBreedDetail> {
  const res = await fetch(`https://dogapi.dog/api/v2/breeds/${id}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch dog breed ${id}: ${res.status}`);
  }

  const json = (await res.json()) as {
    data: {
      id: string;
      attributes: {
        name: string;
        description: string;
        life: { min: number; max: number };
        male_weight: { min: number; max: number };
        female_weight: { min: number; max: number };
        hypoallergenic: boolean;
      };
    };
  };

  const { id: breedId, attributes } = json.data;
  return {
    id: breedId,
    name: attributes.name,
    description: attributes.description,
    life: attributes.life,
    hypoallergenic: attributes.hypoallergenic,
    maleWeight: attributes.male_weight,
    femaleWeight: attributes.female_weight,
  };
}
