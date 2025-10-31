import dayjs from "dayjs";

export const getTodayDates = () => {
  const englishDate = dayjs().format("YYYY-MM-DD");
  // Simple Nepali date mock (replace with API later)
  const nepaliDate = "2082-07-13"; 
  return { englishDate, nepaliDate };
};
