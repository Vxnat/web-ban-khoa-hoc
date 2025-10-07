import { Lecture } from "./lecture";

type Section = {
  id: number;
  title: string;
  order: number;
  created_at: boolean;
  lectures: Lecture[];
};

export type { Section };
