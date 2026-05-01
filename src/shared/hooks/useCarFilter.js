import { useState } from "react"

export default function useCarFilter(cars) {

  // Live Search
  const [search, setSearch] = useState("");

  // CheckBox (temporary)
  const [selectedTypes, setSelectedTypes] = useState([]);

  // Applied checkbox filter
  const [appliedType, setAppliedType] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const carsPerPage = 6;

  const handleCheckbox = (type) => {
    setSelectedTypes((prev) => 
      prev.includes(type) 
        ? prev.filter((t) => t !== type)
        : [...prev, type]
    );
  };

  // Apply checkbox filter only on button click
  const handleSearch = () => {
    setAppliedType(selectedTypes);
    setCurrentPage(1);
  }

  // filter logic
  const filteredCars = cars.filter((car) => {

    // Live Search
    const matchesSearch = car.name
     .toLowerCase()
     .includes(search.toLowerCase());

    //  Checkbox (only after search click)
    const matchesType = 
      appliedType.length === 0 ||
      appliedType.includes(car.category);

    return matchesSearch && matchesType;
  });


  // Pagination
  const indexOfLast = currentPage + carsPerPage
  const indexOfFirst = indexOfLast - carsPerPage;

  const currentCars = filteredCars.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredCars.length / carsPerPage);

  return  {
    search,
    setSearch,
    selectedTypes,
    handleCheckbox,
    handleSearch,
    currentCars,
    totalPages,
    currentCars,
    setCurrentPage,
  }
}
