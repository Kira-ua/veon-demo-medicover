// Facts for the homepage. Source: veon/client.json (company.contacts, facts C-101…C-114). Nothing invented.

export const PHONE = { display: "0 800 305 911", href: "tel:0800305911", note: "безкоштовно по Україні" } as const;
export const EMAIL = { display: "reception@medicover.ua", href: "mailto:reception@medicover.ua" } as const;
export const PARTNERS_MAIL = "mailto:reception@medicover.ua?subject=%D0%A1%D1%82%D1%80%D0%B0%D1%85%D0%BE%D0%B2%D0%B8%D0%BC%20%D0%BA%D0%BE%D0%BC%D0%BF%D0%B0%D0%BD%D1%96%D1%8F%D0%BC%20%D1%96%20%D1%80%D0%BE%D0%B1%D0%BE%D1%82%D0%BE%D0%B4%D0%B0%D0%B2%D1%86%D1%8F%D0%BC";
export const SOCIALS = [
  { name: "Instagram", href: "https://www.instagram.com/medicover.ua/", icon: "instagram" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UCaYz9JAxeBQuexOMvIWoKlQ", icon: "youtube" },
] as const;

export const NAV = [
  { href: "#routes", label: "Напрями" },
  { href: "#free", label: "Безоплатно (НСЗУ)" },
  { href: "#fertility", label: "Лікування безпліддя" },
  { href: "#packages", label: "Пакети і ціни" },
  { href: "#centers", label: "Центри" },
  { href: "#patients", label: "Пацієнтам" },
] as const;

export const SOON = "Розділ у розробці";

/** Weekly hours, Monday first. null = closed. */
export type Hours = [string, string] | null;
export const DAYS = ["Понеділок", "Вівторок", "Середа", "Четвер", "П'ятниця", "Субота", "Неділя"] as const;

export interface Center {
  id: string;
  city: "lviv" | "uzhhorod" | "dnipro";
  cityName: string;
  street: string;
  hours: Hours[];
  features: string[];
  geo: string; // query for the map link
}

const h = (a: string, b: string): Hours => [a, b];

export const CENTERS: Center[] = [
  {
    id: "lviv-antonovycha", city: "lviv", cityName: "Львів",
    street: "вул. Антоновича, 102 / Героїв УПА, 73",
    hours: [h("08:00", "20:00"), h("08:00", "20:00"), h("07:00", "20:00"), h("08:00", "20:00"), h("08:00", "20:00"), h("08:00", "18:00"), h("09:00", "15:00")],
    features: ["Репродуктивне відділення з медичним координатором", "Власна діагностична лабораторія", "Операційний блок для малоінвазивних втручань"],
    geo: "Львів, вулиця Антоновича, 102",
  },
  {
    id: "lviv-mazepy", city: "lviv", cityName: "Львів",
    street: "вул. Гетьмана Мазепи, 25Б",
    hours: [h("08:00", "20:00"), h("08:00", "20:00"), h("07:00", "20:00"), h("08:00", "20:00"), h("08:00", "20:00"), h("09:00", "18:00"), null],
    features: [],
    geo: "Львів, вулиця Гетьмана Мазепи, 25Б",
  },
  {
    id: "lviv-stryiska", city: "lviv", cityName: "Львів",
    street: "вул. Стрийська, 204",
    hours: [h("08:00", "20:00"), h("08:00", "20:00"), h("07:00", "20:00"), h("08:00", "20:00"), h("08:00", "20:00"), h("09:00", "18:00"), null],
    features: ["Поліклініка для всієї сім'ї: сімейні лікарі, педіатри, вузькі спеціалісти", "УЗД і забір аналізів", "Координатор для вагітних"],
    geo: "Львів, вулиця Стрийська, 204",
  },
  {
    id: "uzhhorod", city: "uzhhorod", cityName: "Ужгород",
    street: "вул. Вільмоша Ковача, 17",
    hours: [h("08:00", "19:00"), h("08:00", "19:00"), h("07:00", "19:00"), h("08:00", "19:00"), h("08:00", "19:00"), h("09:00", "16:00"), null],
    features: ["Повний спектр послуг допоміжних репродуктивних технологій", "Педіатричні спеціалісти і вакцинація", "УЗД 2D/3D/4D", "Власна лабораторія"],
    geo: "Ужгород, вулиця Вільмоша Ковача, 17",
  },
  {
    id: "dnipro", city: "dnipro", cityName: "Дніпро",
    street: "вул. Князя Володимира Великого, 9",
    hours: [h("09:00", "18:00"), h("09:00", "18:00"), h("07:00", "19:00"), h("09:00", "18:00"), h("09:00", "18:00"), h("09:00", "15:00"), null],
    features: ["Пріоритетний напрям — репродуктологія та лікування безпліддя (Medicover Fertility)", "Донація і сурогатне материнство"],
    geo: "Дніпро, вулиця Князя Володимира Великого, 9",
  },
];

export const CITIES = [
  { id: "uzhhorod", name: "Ужгород", count: 1 },
  { id: "lviv", name: "Львів", count: 3 },
  { id: "dnipro", name: "Дніпро", count: 1 },
] as const;

export const mapHref = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Medicover " + q)}`;
