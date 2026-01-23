import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../ui/Button";
import { HotelSelector } from "../HotelSelector";
import { DateRangePicker } from "../DateRangePicker";
import { GuestCounter } from "../GuestCounter";
import { ExperienceFilter } from "../ExperienceFilter";
import { useSearch } from "../../../../contexts/SearchContext";
import { mockHotels } from "../../../../data/mock";

export function SearchForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { filters, setHotelId, setCheckInDate, setCheckOutDate, setGuests, toggleExperience } =
    useSearch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/rooms");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <HotelSelector hotels={mockHotels} selectedHotelId={filters.hotelId} onChange={setHotelId} />

      <DateRangePicker
        checkInDate={filters.checkInDate}
        checkOutDate={filters.checkOutDate}
        onCheckInChange={setCheckInDate}
        onCheckOutChange={setCheckOutDate}
      />

      <GuestCounter guests={filters.guests} onChange={setGuests} />

      <ExperienceFilter selectedExperiences={filters.experiences} onToggle={toggleExperience} />

      <Button type="submit" size="lg" fullWidth>
        {t("search.searchButton")}
      </Button>
    </form>
  );
}
