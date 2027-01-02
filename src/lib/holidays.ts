/**
 * Public holidays in Việt Nam, for class timetables (Vu, 2 Jan 2027). No code runs here besides the list, so pages
 * and the browser can both use it. Dates are Vietnam dates, both ends included.
 * 2027: the days off announced for state offices. 2028: worked out from the lunar calendar, not announced yet.
 * `usual: false` = a day many evening classes still teach, or not confirmed yet: offered, but not ticked.
 * Every autumn, when next year's days off are announced, correct that year here and add the one after.
 */
export type Holiday = { id: string; from: string; to: string; name: string; vi: string; usual: boolean };

export const HOLIDAYS: Holiday[] = [
  { id: "ny27", from: "2027-01-01", to: "2027-01-03", name: "New Year", vi: "Tết Dương lịch", usual: true },
  { id: "tet27", from: "2027-02-04", to: "2027-02-10", name: "Tết holiday", vi: "Tết Nguyên đán", usual: true },
  { id: "hk27", from: "2027-04-16", to: "2027-04-16", name: "Hùng Kings' Day", vi: "Giỗ Tổ Hùng Vương", usual: true },
  { id: "rd27", from: "2027-04-30", to: "2027-05-03", name: "Reunification Day and Labour Day", vi: "Nghỉ lễ 30/4 và 1/5", usual: true },
  { id: "nd27", from: "2027-09-02", to: "2027-09-03", name: "National Day", vi: "Quốc khánh", usual: true },
  { id: "cd27", from: "2027-11-24", to: "2027-11-24", name: "Vietnamese Culture Day", vi: "Ngày Văn hóa Việt Nam", usual: false },
  { id: "ny28", from: "2028-01-01", to: "2028-01-01", name: "New Year", vi: "Tết Dương lịch", usual: true },
  { id: "tet28", from: "2028-01-24", to: "2028-01-30", name: "Tết holiday (expected dates)", vi: "Tết Nguyên đán (dự kiến)", usual: true },
  { id: "hk28", from: "2028-04-04", to: "2028-04-04", name: "Hùng Kings' Day", vi: "Giỗ Tổ Hùng Vương", usual: true },
  { id: "rd28", from: "2028-04-30", to: "2028-05-01", name: "Reunification Day and Labour Day", vi: "Nghỉ lễ 30/4 và 1/5", usual: true },
  { id: "nd28", from: "2028-09-01", to: "2028-09-02", name: "National Day (expected dates)", vi: "Quốc khánh (dự kiến)", usual: true },
];

/** The holidays that touch the days from `from` to `to`. */
export const holidaysBetween = (from: string, to: string) => HOLIDAYS.filter((h) => h.to >= from && h.from <= to);
