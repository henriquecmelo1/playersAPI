import { PlayerModel } from "../models/player-model"
import { StatisticsModel } from "../models/statistics-model"
import fs from "fs/promises"


const readDatabase = async (): Promise<PlayerModel[]> => {
    const database = await fs.readFile("./src/database/players.json", "utf-8")
    return JSON.parse(database)
}

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
    return await readDatabase()
}

export const findPlayerById = async (id:number): Promise<PlayerModel | undefined> => {
    const database = await readDatabase()
    return database.find(player => player.id === id)
}

export const insertPlayer = async (player: PlayerModel) => {
    const database = await readDatabase()
    database.push(player)
    await fs.writeFile("./src/database/players.json", JSON.stringify(database))
    return player
}

export const removePlayer = async (id: number) => {
    let database = await readDatabase()
    const index = database.findIndex(player => player.id === id)
    console.log(index)
    if (index != -1) {
        database.splice(index, 1)
        await fs.writeFile("./src/database/players.json", JSON.stringify(database))
        return true
    }
    return false
}

export const editPlayer = async (id:number, editedStatistics: StatisticsModel): Promise<PlayerModel | undefined> => {
    const database = await readDatabase()
    const index = database.findIndex(player => player.id === id)
    if (index !== -1){
        database[index].statistics = editedStatistics
        await fs.writeFile("./src/database/players.json", JSON.stringify(database))
        return database[index]
    }
}