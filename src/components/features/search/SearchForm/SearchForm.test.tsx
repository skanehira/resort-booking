import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { SearchForm } from "./SearchForm";
import { SearchProvider } from "../../../../contexts/SearchContext";
import type { CalendarProps } from "../../../ui/Calendar";

// Calendarコンポーネントをモックして、propsを検証
const mockCalendarProps: CalendarProps[] = [];
vi.mock("../../../ui/Calendar", () => ({
  Calendar: (props: CalendarProps) => {
    mockCalendarProps.push(props);
    return (
      <div data-testid="mock-calendar">
        {props.availability && props.availability.length > 0 && (
          <span data-testid="has-availability">空室情報あり</span>
        )}
      </div>
    );
  },
}));

// i18nextのモック
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => {
      const translations: Record<string, string> = {
        "search.hotel": "施設",
        "search.allHotels": "全施設",
        "search.checkIn": "チェックイン",
        "search.checkOut": "チェックアウト",
        "search.selectDate": "日付を選択",
        "search.guests": "人数",
        "search.adults": "大人",
        "search.children": "子供",
        "search.infants": "乳児",
        "search.searchButton": "検索",
        "filter.apply": "適用",
      };
      return translations[key] || key;
    },
    i18n: {
      language: "ja",
    },
  }),
}));

// useAvailabilityByDateのモック
vi.mock("../../../../hooks/useAvailabilityByDate", () => ({
  useAvailabilityByDate: () => [
    { date: "2026-01-28", isAvailable: true, remainingRooms: 3, price: 50000 },
  ],
}));

function renderSearchForm() {
  return render(
    <MemoryRouter>
      <SearchProvider>
        <SearchForm />
      </SearchProvider>
    </MemoryRouter>,
  );
}

describe("SearchForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockCalendarProps.length = 0;
  });

  describe("Calendar availability display", () => {
    it("does not pass availability to Calendar when no hotel is selected", async () => {
      const user = userEvent.setup();
      renderSearchForm();

      // 日付選択ボタンをクリック
      const dateButton = screen.getByRole("button", { name: /チェックイン/ });
      await user.click(dateButton);

      // カレンダーが表示されるのを待つ
      await waitFor(() => {
        expect(screen.getByTestId("mock-calendar")).toBeInTheDocument();
      });

      // 最後に渡されたpropsを確認
      const lastProps = mockCalendarProps[mockCalendarProps.length - 1];
      expect(lastProps.availability).toBeUndefined();
    });

    it("passes availability to Calendar when a hotel is selected", async () => {
      const user = userEvent.setup();
      renderSearchForm();

      // 施設選択ボタンをクリック
      const hotelButton = screen.getByRole("button", { name: /施設.*全施設/s });
      await user.click(hotelButton);

      // 施設を選択
      await waitFor(() => {
        expect(screen.getByRole("button", { name: "ふふ 河口湖" })).toBeInTheDocument();
      });
      await user.click(screen.getByRole("button", { name: "ふふ 河口湖" }));

      // 日付選択ボタンをクリック
      const dateButton = screen.getByRole("button", { name: /チェックイン/ });
      await user.click(dateButton);

      // カレンダーが表示されるのを待つ
      await waitFor(() => {
        expect(screen.getByTestId("mock-calendar")).toBeInTheDocument();
      });

      // 最後に渡されたpropsを確認
      const lastProps = mockCalendarProps[mockCalendarProps.length - 1];
      expect(lastProps.availability).toBeDefined();
      expect(lastProps.availability?.length).toBeGreaterThan(0);
    });
  });
});
