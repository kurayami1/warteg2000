import Image from "next/image";

type FoodCardProps = {
  name: string;
  image: string;
};

const FoodCard = ({ name, image }: FoodCardProps) => {
  return (
    <div className="w-72 overflow-hidden rounded-xl shadow-md">
      <Image
        src={image}
        alt={name}
        width={288}
        height={200}
        className="h-52 w-full object-cover"
      />

      <div className="p-4">
        <h4 className="text-xl font-semibold">
          {name}
        </h4>
      </div>
    </div>
  );
};

export default FoodCard;