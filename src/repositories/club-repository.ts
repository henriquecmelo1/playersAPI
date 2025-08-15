import { Club } from "../models/club-model";



const database = [
    {
        id: 1,
        name: "Manchester United",
        country: "England",
        founded: 1878,
        stadium: "Old Trafford"
    },
    {
        id: 2,
        name: "Real Madrid",
        country: "Spain",
        founded: 1902,
        stadium: "Santiago Bernabéu"
    },
    {
        id: 3,
        name: "Bayern Munich",
        country: "Germany",
        founded: 1900,
        stadium: "Allianz Arena"
    }
]

export const findAllClubs = async (): Promise<Club[]> => {
  return database;
};
