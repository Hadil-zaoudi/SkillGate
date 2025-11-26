import CategorieCard from "./ui/CategorieCard";
import categories from "./lib/categorie";


export default function Categories() {
  return (
    <div className="flex flex-col py-20 px-4 md:px-12 gap-14 ">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-semibold  md:text-5xl">
          Most <span className="text-[#00977D]">Popular Categories</span>
        </h1>
        <p className="text-[#696984]">
          Various versions have evolved over the years, sometimes by accident,
        </p>
      </div>
      <div className="flex justify-center items-center">
        <div className="grid grid-cols-1 sm:grid-cols-2   lg:[80%] xl:grid-cols-3 gap-4 lg:gap-8  items-center justify-center xl:w-[68%]">
          {
            categories.map((category) => (
              <CategorieCard key={category.id} {...category} />
            ))
          }
        </div>
      </div>
    </div>
  );
}