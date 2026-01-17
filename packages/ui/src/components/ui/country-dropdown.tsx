import { useEffect, useState, type ChangeEvent, type ReactNode } from "react";
import { Check, ChevronsUpDown, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { InputGroup, InputGroupAddon, InputGroupInput } from "./input-group";
import { Typography } from "./typography";
import { cn } from "@/lib/utils";

interface CountryAPIResponseType {
  name: {
    common: string;
  };
  flag: ReactNode;
}

export interface CountryType {
  label: string;
  value: string;
  flag: ReactNode;
}

interface CountryDropdownPropTypes {
  id: string;
  className?: string;
  onCountrySelection: (country: string) => void;
}

const initCountry = {
  label: "India",
  value: "India",
  flag: "🇮🇳",
};

interface CountryItemProps {
  selected?: boolean;
  country: CountryType;
  onChange: (country: CountryType) => void;
}

const CountryItem = (props: CountryItemProps) => {
  const { country, selected = false, onChange } = props;
  return (
    <Button
      variant="ghost"
      className={cn("flex gap-2 items-center justify-start px-4", {
        "bg-accent": selected,
      })}
      onClick={() => onChange(country)}
    >
      {country.flag}
      <Typography.p>{country.label}</Typography.p>
      {selected && <Check className="ml-auto" />}
    </Button>
  );
};

export const CountryDropdown = (props: CountryDropdownPropTypes) => {
  const { id, className = "", onCountrySelection } = props;

  const [countries, setCountries] = useState<CountryType[] | null>([
    initCountry,
  ]);
  const [filteredCountries, setFilteredCountries] = useState<
    CountryType[] | null
  >([initCountry]);

  const [open, setOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] =
    useState<CountryType>(initCountry);
  const [search, setSearch] = useState<string>("");

  const fetchCountries = async () => {
    try {
      const countriesPromise = await fetch(
        "https://restcountries.com/v3.1/all?fields=name,flag"
      );
      const countries: CountryAPIResponseType[] = await countriesPromise.json();

      const formattedCountries: CountryType[] = countries.map((country) => ({
        label: country.name.common,
        value: country.name.common,
        flag: country.flag,
      }));

      setCountries(formattedCountries);
    } catch (err) {
      console.error(
        "Failed to fetch countries list",
        err instanceof Error ? err.message : String(err)
      );
    }
  };

  const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
  };

  const onCountryChange = (country: CountryType) => {
    setSelectedCountry(country);
    onCountrySelection(country.value);
    setOpen(false);
  };

  useEffect(() => {
    fetchCountries();
  }, []);

  useEffect(() => {
    if (!open) {
      setSearch("");
    }
  }, [open]);

  useEffect(() => {
    if (!search) {
      setFilteredCountries(countries);
    } else {
      const filteredCountries =
        countries?.filter((country) =>
          country.value.toLowerCase().includes(search.toLowerCase())
        ) ?? [];
      setFilteredCountries(filteredCountries);
    }
  }, [search, countries]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn("w-[300px] justify-between", className)}
        >
          {selectedCountry?.value
            ? countries?.find(
                (country) => country.value === selectedCountry?.value
              )?.label
            : "Select country..."}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className={cn("w-[300px] p-2", className)}>
        <InputGroup>
          <InputGroupInput
            type="text"
            placeholder=""
            id={id}
            value={search}
            onChange={handleSearch}
            className="pl-1! border-none shadow-none focus-visible:border-none focus-visible:shadow-none focus-visible:ring-0"
          />
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
        </InputGroup>
        <div className="flex flex-col gap-1 max-h-60 overflow-y-auto mt-2">
          {!search && (
            <CountryItem
              onChange={onCountryChange}
              country={selectedCountry}
              selected
            />
          )}

          {filteredCountries?.map((country, index) => {
            if (country.value === selectedCountry.value) return <></>;
            return (
              <CountryItem
                onChange={onCountryChange}
                country={country}
                key={index}
              />
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
};
