import DogList from "@/app/components/DogList";
import { fetchDogBreeds } from "@/app/lib/dogs";
import { parseDogSearch } from "./search-params";

export default async function DogsPage(props: PageProps<"/dogs">) {
  const { hypoallergenic, sort, page } = parseDogSearch(await props.searchParams);
  const data = await fetchDogBreeds(page);

  return (
    <DogList
      data={data}
      hypoallergenic={hypoallergenic}
      sort={sort}
      page={page}
    />
  );
}
