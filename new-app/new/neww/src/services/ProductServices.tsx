import { BASE_URL, API, PER_PAGE } from "../const/consts";

export const fetchProducts = async (
  page: number = 1,
  search: string = "",
  sortBy: string = "",
  order: string = ""
): Promise<any> => {
  const skip = (page - 1) * PER_PAGE;

let url = search
  ? `${BASE_URL}${API.GET.PRODUCTS}/search?q=${search}&limit=${PER_PAGE}&skip=${skip}`
  : `${BASE_URL}${API.GET.PRODUCTS}?limit=${PER_PAGE}&skip=${skip}`;

if (sortBy && order) {
  url += `&sortBy=${sortBy}&order=${order}`;
}

const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
};

