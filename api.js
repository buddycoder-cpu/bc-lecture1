const DOG_API = "https://dog.ceo/api/breeds/image/random";

export const fetchRandomDog = async () => {
  const res = await fetch(DOG_API);
  if (!res.ok) throw new Error("Failed to fetch dog image");
  const data = await res.json();
  return data.message;
};
